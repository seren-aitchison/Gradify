# Gradify roadmap: the strategy minutes against the code

This file is a ledger of `STRATEGY-SESSION-MINUTES.md` against the repository as of 2026-12-08. It lists every idea, feature, fix, spec and decision in the minutes, one table per minutes section (§1 to §35), and says whether the repo already has it. It then groups what is missing or partial into work packets (P01, P02, ...) in a build order, and lists every decision and design rule that constrains the code.

How to read it:

- **Status**: `done` (built and in the code), `partial` (some of it is built, or built differently from the minutes), `missing` (nothing found), `decision-only` (a decision to respect, no code needed), `external` (work Gradify cannot do in code: PR, Wikidata, Search Console, App Store, partnerships).
- **Size**: S is under a day, M is a few days, L is a week or more.
- **Where** gives file paths for done and partial items. "-" means nothing was found.
- A "done" or "partial" status was confirmed against code, not just against docs. Where the repo contradicts a minutes decision (for example streaks, leaderboards), the Notes say so and the item is `partial` or `missing` with a conflict flag, "CONFLICT".
- The minutes' own statistics were never checked (the minutes say so); nothing here verifies them.
- Do not use this file to claim features externally. Status words describe code, not whether a feature is switched on in production (accounts, AI and payments were still waiting on owner actions in `docs/GRADIFY_MASTER_PROGRESS.md`).

Key facts that shape many rows:

- The repo already has a large "dots" system (`kit/game/dots*.js`, `habits.js`, `kind.js`, `rhythm.js`, `stream.js`, `rivals.js`, `tactile.js`, `story-more.js`, `lifeos.js`) that covers much of the habit, share-card, social-stream and Year-in-review ideas, but it was built before the minutes and in places conflicts with them (streaks, weekly leaderboards, kudos counts, duels).
- Analytics uses a consent-gated gtag.js for GA4 (`kit/core/consent.js`), not GTM or `@next/third-parties`. The site is static HTML plus `kit/` modules, not Next.js (the Next.js notes in the minutes do not apply).
- Sign-in is an email link or Google (`kit/data/store.js`), not email plus password.
- There is no wallet, credential, card registry, institution portal, forum, swipe feed, vision board or hardware code.

---

## Section ledger

### §1 Where Gradify stands today

| Item | Status | Where | Size | Notes |
|---|---|---|---|---|
| Opening incident: audit tool could not find the live site | external | - | - | Tooling issue, not a repo item. Search Console indexing check is the real follow-up (see §6). |
| Upload PDFs or paste notes, get checked flashcards matched line by line, unsupported flagged | done | `kit/notes/engine.js`, `kit/notes/studio.js`, `kit/notes/pdf-text.js`, `docs/FLASHCARD-ENGINE.md` | - | Core wedge. `about.html` explains the check. |
| Five mind maps per lesson | done | `kit/notes/mindmap/`, `kit/maps/spider.js`, `docs/MINDMAPS.md`, `tests/mindmaps.test.mjs` | - | Counts come from `kit/api/v1/stats.json`. |
| Spaced repetition scheduled around an exam date | done | `kit/learning/srs.js`, `docs/FSRS.md`, `kit/intel/schedule.js`, `kit/intel/planner.js` | - | |
| Content totals (34 courses, 9,979 lessons, 49,895 maps, 43,690 cards, 41,670 questions) | done | `scripts/build-api.mjs`, `kit/api/v1/stats.json`, `docs/PROOF.md` | - | Numbers are generated, so the minutes' figures will drift. Homepage reads the API. |
| No sign-up needed for Notes Studio | done | `index.html`, `kit/notes/studio.js` | - | |
| Free tools: degree and grade calculators, countdowns, plans, quizzes, key-term games, printable sheets, exam traps | done | `tools/`, `assets/study-tools.js`, `scripts/seo/tools.mjs`, `scripts/seo/tools2.mjs`, `exam-traps/`, `study-plan/` | - | |
| Qualification labels Aligned vs Verified | partial | `kit/curriculum/coverage.js`, `quality.html` | S | Labels defined and shown on `quality.html`. Not on course pages or schema descriptions. No course is Verified. |
| Nine-dimension lesson quality audit | done | `quality.html`, `scripts/quality-audit.mjs`, `docs/quality/AUDIT.md`, `kit/quality/constitution.js` | - | Minutes say it is on `/about.html`; it is on `/quality.html`, and `about.html` links to it. |
| About page: founder and UK team, contact email | done | `about.html`, `scripts/seo/pages.mjs` | - | Founder bio and LinkedIn still empty (`FOUNDER` in `pages.mjs`). |
| Pricing: Free, Pro £10/month, Ultra, one account across web and App Store | partial | `pricing.html`, `kit/data/billing.js`, `docs/BILLING.md`, `docs/APP-STORE.md` | M | Stripe code built; "Ultra" described as adding Gradify AI. App Store listing is not live (`APP_STORE` empty in `gradify.config.js`). |
| Shipped: effort-weighted Dots | partial | `kit/game/dots.js`, `kit/game/dots-view.js` | S | Dots exist; no effort weighting found by search. |
| Shipped: Week in Review | done | `kit/game/dots.js` (Lock-In Receipt, Sunday reset in `kit/game/rhythm.js`), `kit/game/share-card.js` | - | Not named "Week in Review" in code. |
| Shipped: missed question becomes a 10-second card | missing | - | S | `kit/intel/cardgen.js` writes cards from the learner's own cards, but nothing makes a missed question into a 10-second card. |
| Shipped: mind-map blind-spot drilling | partial | `kit/learning/targets.js`, `kit/learning/mastery-map.js`, `kit/ui/mastery-map-view.js` | S | Weak-spot drilling exists (`#/review/weak`); a mind-map-specific blind-spot drill was not found. |

### §2 Audit scores

| Item | Status | Where | Size | Notes |
|---|---|---|---|---|
| Overall 78/100 and six criterion scores | decision-only | - | - | A baseline, not code. Re-score after P01 to P08. |
| Differentiator ("checked line by line") on the homepage, not buried | partial | `index.html` (title, meta, hero) | S | Title and meta say "Checked". Compare with the homepage's equal-weight feature mix (see §3 uncomfortable question). |
| Trust signals on homepage footer and pricing page | missing | - | S | Trust signals are on `about.html` and `quality.html` only. See P02. |
| Pro benefits made concrete | partial | `pricing.html` | S | See P06. |
| Priority action 1: structured data now | done | `scripts/seo/shell.mjs`, `index.html`, `scripts/seo/coursepages.mjs` | - | Detail in §4. |
| Priority action 2: homepage trust line ("Built in the UK by a small team...") | missing | - | S | P02. |
| Priority action 3: "What's missing without Pro" comparison | missing | - | S | P06. |
| Priority action 4: public Verified roadmap or status page | missing | - | S | `status.html` is a system health page (noindex), not a Verified roadmap. P03. |
| Onboarding scored about 45/100 (feature tour) | decision-only | - | - | Fix is §16. |
| Gap diagnosis: entity clarity and search defensibility, not product | decision-only | - | - | Drives P01 to P05. |

### §3 Brand, entity and trust

| Item | Status | Where | Size | Notes |
|---|---|---|---|---|
| Brand-name collision with Gradify Labs, Gradify.io, other Gradifys | external | - | - | Nothing to build; handled by entity work below. |
| "Gradify Tech" fraud post risk | external | - | - | Monitor; answer with entity consistency, not a rebuttal page. |
| Organization + WebSite + SoftwareApplication JSON-LD with `@id` | partial | `scripts/seo/shell.mjs` (`ORG`, `@id` `/#org`), `index.html` (EducationalOrganization, WebSite, WebApplication, FAQPage) | S | Uses EducationalOrganization and WebApplication, not Organization and SoftwareApplication. |
| `alternateName: "GetGradify"` | done | `scripts/seo/shell.mjs`, `index.html` | - | |
| `founder` linked to a Person schema | partial | `index.html`, `about.html`, `scripts/seo/pages.mjs` | S | Person has name only; `sameAs` empty until `FOUNDER.linkedin` is filled. |
| `areaServed: GB` (and global) | missing | - | S | P01. |
| `sameAs` for every profile (App Store, socials, GitHub, press), 6+ consistent | partial | `scripts/seo/shell.mjs` (TikTok only) | S | One profile today. P01. External profiles must exist first. |
| Compound brand plus intent in titles and anchors | partial | `index.html` title, `scripts/seo/registry.mjs` | S | Homepage title is "Gradify: Free Flashcard Maker From Your Notes, Checked". "Gradify UK Revision & Study Planner" not used. |
| UK identity and trust line in footer, pricing page, app pages | missing | - | S | P02. |
| Wikidata item (after 2-3 independent citations) | external | - | - | Needs press first. |
| Claim or seed the Knowledge Panel; keep name/description/sameAs consistent | external | - | - | |
| Target: Knowledge Panel + Wikidata + 6+ sameAs | external | - | - | |
| Public Verified pipeline status page with dates and countdown | missing | - | S | P03. `kit/curriculum/coverage.js` is the data source. |
| Alternative: Verified waitlist per subject | partial | `kit/data/waitlist.js`, `assets/pro.js` | S | Waitlist table and form exist (list "Gradify Pro"); no per-subject Verified list. P03. |
| "Source-checked" badge on shared packs | missing | - | S | `pack.html` says the opposite for shared packs: "Gradify hasn't checked these cards". P11. |
| Public "Check a flashcard" utility, no sign-up | missing | - | M | Engine exists in `kit/notes/engine.js`; no public page. P11. |
| Teacher-facing "Audit a lesson" tool (nine dimensions, shareable report, own-criteria option) | missing | - | M | Audit logic exists in `scripts/quality-audit.mjs` but is a build script, not a tool. P12. |
| Rubric options (Danielson, Lemov, UDL), EDI audit template | missing | - | M | Part of P12 follow-up. |
| One brand promise "Checked, not generated" worded the same everywhere | partial | `index.html`, `about.html` | S | Wording varies. Never "Checked, not generated" as such. P02. |
| One-page brand voice guide ("we say X, never say Y") | missing | - | S | P15. |
| Pick one sentence and have every page echo it ("uncomfortable question") | decision-only | - | - | Applied in P02 and P13. |
| Off-site PR: UK education journalists, teacher newsletters, edtech blogs | external | `docs/growth/outreach.md` (six revision-site roundup emails drafted) | - | Outreach is drafted for revision sites only, not press. |
| Founder op-ed "why we don't let our AI guess" | external | - | - | Pitch angle not written. |

### §4 Structured data and schema

| Item | Status | Where | Size | Notes |
|---|---|---|---|---|
| Flashcard Quiz markup (`eduQuestionType` exactly "Flashcard", on leaf pages only) | partial | `scripts/seo/shell.mjs` (`flashcardQuiz`), `scripts/seo/ws6.mjs`, `scripts/seo/ws7.mjs`, `tests/serp-features.test.mjs` | M | About 500 pages carry it (formulae, equations, quotes, poems, some topic pages). `scripts/seo/programmatic.mjs` topic pages use Quiz with "Multiple choice". Not on every flashcard leaf page. P04. |
| `educationalAlignment` mapping to GCSE / A level specs | missing | - | S | P04. Only claim where `coverage.js` says so. |
| Sample JSON-LD (Cell Transport) | done | `scripts/seo/shell.mjs` | - | |
| Native script tag with `<` escaped (Next.js note) | decision-only | `scripts/seo/shell.mjs` | - | Site is static; check `<` is escaped in JSON-LD output (P04 test). |
| Target: all flashcard leaf pages marked up and validated in Search Console | partial | - | M | Validation is external (Search Console). |
| Course schema on the 34 course landing pages (name, provider, description) | done | `scripts/seo/coursepages.mjs` | - | Has `hasCourseInstance`, offers, syllabus. |
| Course content rules audit (explicit outcome, no promotional titles) | missing | - | S | P04. |
| Aligned/Verified status in the course description | missing | - | S | P04. |
| Exam-trap landing pages: one per board and paper, 5-10 traps, Quiz markup | partial | `exam-traps/` (35 subject pages, BreadcrumbList only) | M | Per-subject, not per board and paper; no Quiz schema. P05. |
| Exam-trap pages link into free courses (funnel) | done | `scripts/seo/programmatic.mjs`, `exam-traps/` | - | |

### §5 SEO, AEO and content signals

| Item | Status | Where | Size | Notes |
|---|---|---|---|---|
| Answer-first 40-60 word opening on each section | partial | `scripts/seo/shell.mjs` (`class="answer"`), `docs/SEO.md` | S | Generated pages have a two-sentence answer under the H1; length rule not tested. P13. |
| Question-based H2s in student language | partial | `scripts/seo/guides.mjs`, `index.html` FAQ | S | Mixed. P13. |
| Statistical density (a named stat every 200-300 words) | partial | `docs/PROOF.md`, `assets/proof.js`, `scripts/seo/programmatic.mjs` | S | Stats exist on homepage and a data page. Not enforced. |
| FAQ section 4-6 questions, 40-60 word answers | partial | `index.html` FAQPage (8 Q&As), `scripts/seo/shell.mjs` `faq()` | S | Homepage has 8; length not checked. |
| Monthly LLM citation log (ChatGPT, Gemini, Perplexity) | missing | - | S | P13. `docs/ANALYTICS.md` tracks AI referrals, not citations. |
| AI-referral tracking | done | `kit/core/analytics.js`, `kit/core/attribution.js`, `docs/SEO.md` | - | Extra beyond the minutes. |
| Core Web Vitals targets (LCP, INP, CLS) | partial | `kit/core/vitals.js`, `supabase/migrations/20261123140000_page_events_vitals.sql`, `scripts/perf-check.cjs` | S | Collected and checked; no per-page report against targets. |
| Compress images, WebP, explicit width/height, defer JS | partial | `assets/`, `scripts/perf-check.cjs` | M | Not audited per page in this ledger. |
| Hub-and-spoke linking | done | `scripts/seo/guides.mjs`, `scripts/seo/hubs.mjs`, `kit/core/hubnav.js`, `docs/seo/KEYWORD-MAP.md` | - | Pillar guide plus four spokes. |
| POV phrase reinforcement across exam-trap, flashcard and course pages; audit 10 pages | missing | - | S | P02/P13. |
| Signal checklist: Technical | partial | see Core Web Vitals | S | |
| Signal checklist: Off-site proof (UK press) | external | `docs/growth/outreach.md` | - | |
| Signal checklist: POV consistency | missing | - | S | P13. |
| Signal checklist: Brand voice guide | missing | - | S | P15. |
| Signal checklist: Calendar incentives (exam-season offer) | missing | `scripts/growth/seasons.mjs` (seasonal demand data only) | S | P06. |
| Signal checklist: Referral loop | partial | `kit/data/referrals.js`, `docs/REFERRALS.md` | M | Invite links built, rewards off (`REWARDS_ON = false`). P10. |

### §6 Clicks, sign-ups and analytics

| Item | Status | Where | Size | Notes |
|---|---|---|---|---|
| Search Console audit: page 1 queries with CTR under 2% | external | `docs/growth/PLAYBOOK.md`, `scripts/growth/gsc-fetch.mjs`, `scripts/growth/opportunities.mjs` | - | Tooling built; data import is the owner's (no GSC data imported yet per `docs/growth/OPPORTUNITIES.md`). |
| Titles: query first, differentiator, under 55-60 chars | done | `scripts/seo/registry.mjs`, `scripts/seo/serp-changes.mjs`, `scripts/seo-audit.mjs` | - | Change log in `data/growth/serp-changes.json`. |
| Meta descriptions state the payoff | done | `index.html`, `scripts/seo/registry.mjs` | - | |
| Rich results to lift CTR | partial | see §4 | M | |
| Lower CTR on informational queries is expected | decision-only | - | - | Judge each query on its own SERP. |
| Visitor-to-sign-up benchmarks (2-5%) | decision-only | `docs/growth/PLAYBOOK.md` | - | Gate is "10% of save prompts become accounts" instead (`docs/ANALYTICS.md`). |
| Sign-up form: email + password only | partial | `kit/data/store.js` (email link, Google), `kit/app/welcome-view.js` | M | No password sign-in found. Email-link needs only an email, which meets the spirit. P09. |
| Collect name, school, exam board later | done | `kit/app/welcome.js`, `kit/app/academic-views.js` | - | |
| North star = activation (sign-up to first pack) | partial | `kit/core/consent.js` (`first_learning_action`), `docs/growth/PLAYBOOK.md` (north star is WALS) | S | Activation event exists; "first pack completed" is not the named event. P07. |
| Contextual paywall after a pack, showing what Pro adds to that pack | partial | `kit/app/main.js` (`deck-upgrade` card, "Turn these N cards into a revision schedule") | M | Card exists with `upgrade_prompt_click`. Does not show an exam date or blurred readiness. P07. |
| Reverse trial of 7 days | partial | `kit/data/billing.js` (`trialFor`, `GRADIFY_TRIAL_DAYS`), `docs/BILLING.md` | M | A card-up-front first-subscription trial, off until a secret is set. Not gated by engagement. P08. |
| GTM via `@next/third-parties` | decision-only | `docs/ANALYTICS.md` | - | Repo deliberately uses gtag.js after consent and says "No GTM container". Respect the repo's choice. |
| GA4 standard events `sign_up`, `login`, `purchase` | done | `kit/data/store.js`, `pricing.html`, `docs/ANALYTICS.md` | - | |
| Custom events `notes_pack_completed`, `pro_trial_started`, `subscription_upgraded` | partial | `kit/core/consent.js`, `kit/app/main.js` | S | Related events exist (`pack_study_done`, `begin_checkout`, `purchase`). Named events absent. P07. |
| Mark `sign_up` and `subscription_upgraded` as key events | external | `docs/ANALYTICS.md` | - | GA4 admin step; doc already lists `sign_up`, `first_learning_action`, `begin_checkout`, `purchase`. |
| Consent Mode v2: defaults denied before the tag fires | done | `kit/core/consent.js`, `scripts/check-consent.cjs` | - | Tag only loads after consent; `ad_personalization` always denied. |
| CMP such as c15t | decision-only | `kit/core/consent.js` | - | Own banner built instead. |
| "This week" 1: GSC CTR audit | external | - | - | |
| "This week" 2: cut sign-up form | partial | see above | S | |
| "This week" 3: `notes_pack_completed` key event | missing | - | S | P07. |
| "This week" 4: contextual Pro prompt (highest leverage) | partial | see above | M | P07. |
| "This week" 5: consent defaults before GTM | done | `kit/core/consent.js` | - | |

### §7 Conversion and monetisation

| Item | Status | Where | Size | Notes |
|---|---|---|---|---|
| "What's missing without Pro" comparison on pricing page | missing | `pricing.html` | S | P06. |
| Contextual post-tool upsell (Smart Plan dates, readiness, timed exam variant) | partial | `kit/app/main.js` | M | P07. |
| Reverse trial gated by engagement | partial | `kit/data/billing.js` | M | P08. |
| Conversion benchmarks (freemium 8%, trial-to-paid 18%) | decision-only | - | - | Unverified figures. |
| Exam-season Pro upgrade tied to exam date | missing | - | S | P06. Profile has exam date (`profiles.learner`). |
| Progress-gated referral (both complete 3 checked packs, free month) | partial | `kit/data/referrals.js`, `supabase/migrations/20261203120000_referrals.sql` | M | Referral reward is "first payment settles" not "3 packs"; off. P10. |
| No blanket discounts | partial | `kit/data/billing.js` (`PLUS_ON_SALE`, promotion codes), `pricing.html` ("first month of Pro for £5") | S | CONFLICT: pricing page shows a £5 first-month offer. Decide. |
| No fake urgency | decision-only | - | - | See Rules. |
| Honest Verified roadmap as the urgency | missing | - | S | P03. |
| Studio rule: all app icon styles and themes free | done | `kit/game/app-icons.js` (unlocked by milestones), themes in `kit/styles/base.css` | - | Icons are earned by dots milestones, not paid. Check no paywall (none found). |
| Hardware as subscription (DaaS) | decision-only | - | - | Deferred; see §30. |

### §8 Founder decisions and how the vision evolved

| Item | Status | Where | Size | Notes |
|---|---|---|---|---|
| 1. Vision: lifemax place (studies, career, fitness, mental health, qualifications), shareable | partial | `kit/lifeos/`, `docs/LIFEOS-PLAN.md`, `kit/sport/` | L | Study and fitness exist; others do not. |
| 2. Card selector: circular bottom-right button, Gradify Wallet look | missing | - | M | P16 spine, P31. |
| 3. DECISION: first card first, do not overwhelm; break the super-app curse | decision-only | - | - | See Rules. |
| 4. DECISION: Revolut-style staged path | decision-only | - | - | |
| 5. DECISION: modular, features selectable in the app | missing | - | M | P16. |
| 6. DECISION: money and socials last priority | decision-only | - | - | Note: a social stream already exists (`kit/app/stream.js`). |
| 7. DECISION: add Life Admin card | missing | - | M | P34. |
| 8. DECISION: open to office, professionals, blue-collar, parents | missing | - | L | See §11. |
| 9. DECISION: credible Wallet, #1 place employers look; order wallet, habit tracker, fitness/mental health, life admin | missing | - | L | P21-P26. |
| 10. DECISION: global, any country/job/age | decision-only | - | - | See §31. |
| 11. DECISION: primarily a daily-open app; lesson or skill auto-added to wallet | partial | `kit/app/`, `kit/game/` | M | Daily surfaces exist; wallet auto-add missing. |
| 12. Daily flow: push, routine, accomplishments, people see it; "give props"; log on module cards, exportable | partial | `kit/core/push.js`, `kit/intel/nudges.js`, `kit/app/stream.js` (props) | M | Pieces exist; see §17, §20. |
| 13. DECISION: no pressure, solo-friendly, opt-in, anonymous option | partial | `kit/game/dots-social.js` (sharing is opt-in) | M | Anonymous mode missing. See §18. |
| 14. Groundbreaking, seamless, opened without thinking | decision-only | - | - | |
| 15. DECISION: Instagram-like (photos, forums, communities), Pinterest-type vision board, motivation, meditation sounds | partial | `kit/app/community.js`, `kit/game/tactile.js` | L | Chats, groups, clubs exist; photos, forums, vision boards missing. |
| 16. DECISION: TikTok-type swipe feature | partial | `kit/lifeos/study.js` (flashcard swipe feed in the tour) | M | P45. |
| 17. DECISION: ScrollEd/Stuzy short video in GradifyLearn | missing | - | L | P45. |
| 18. DECISION: intelligent, adapts to pace; compare to self first | partial | `kit/intel/`, `kit/learning/pace.js` | L | See §19, §29. |
| 19. Productive-morning photo dump feature without pressure | missing | - | M | P48 (Proof of Day). |
| 20. Fun customisation: dashboard, icon style, colour scheme, widgets | partial | `kit/app/widgets.js`, `kit/game/app-icons.js`, `kit/styles/base.css` | M | See §24. |
| 21. DECISION: Notion-like layer; Apple-Wallet primary card as home; swipe up; haptics | partial | `kit/app/widgets.js` (Today widget board), `kit/ui/feel.js` | L | Home-screen stack missing. P31. |
| 22. DECISION: "Share your Gradify ID" (secure, fun) | missing | - | M | P44. Friend code exists in community. |
| 23. DECISION: Spotify Wrapped equivalent with its own name | partial | `kit/game/dots.js` ("Year in Dots"), `kit/game/share-card.js` | M | P55. |
| 24. DECISION: big sense of humour; made your bed gets XP; skip habit invention | missing | `kit/game/habits.js` (custom habits, learning habits) | M | P36, P59. |
| 25. DECISION: intelligence so good you don't think; institutions add dates; LifeOS calendar tenfold better than Motion | partial | `kit/intel/`, `kit/app/calendar-view.js`, `docs/PLANNER.md` | L | See §27. |
| 26. Positioning: combine many apps, better and seamless | decision-only | - | - | |
| 27. DECISION: every demographic wants every layer; practical trades own framework; local classes; credentials as shared currency | missing | - | L | See §14, §15. |
| 28. DECISION (aspiration): physical products (tablet, planner) | decision-only | - | - | See §30. |
| 29. Founder: tablet only if brilliant, cheap, via schools | decision-only | - | - | |
| 30. DECISION: task auto-fill from title; context-aware reminders | partial | `kit/intel/nlp.js` | M | See §28. |

### §9 Strategy: the super-app question

| Item | Status | Where | Size | Notes |
|---|---|---|---|---|
| Super-app warning; GDPR consent per purpose | decision-only | `kit/core/consent.js`, `docs/ANALYTICS.md` | - | Respect per-purpose consent. |
| Revolut model: one wedge, add snacks one at a time; wedge = checked flashcards | decision-only | - | - | |
| Zero Trust architecture (MFA, continuous authorisation, micro-segmentation, encryption) | partial | `supabase/migrations/` (RLS on every learner table), `docs/BACKEND-STATUS.md` | L | RLS exists; MFA not found. |
| Viral hook = the artifact; shared pack with Source-checked badge | partial | `pack.html`, `kit/app/main.js` (`pack_share`) | S | Sharing works; badge missing (P11). |
| Kill "all the best apps combined" line | partial | `index.html` | S | Check copy in P02. |
| Modular backend, sequential frontend; earn cards one at a time | missing | - | L | P16. |
| Capability Bus / event broker; modules deploy independently | missing | `kit/intel/ledger.js` (learning events ledger) | M | Ledger is a start. P16. |
| "Can you ship fitness without touching study code?" test | partial | `kit/sport/` is separate | M | Sport is a separate module but shares app shell. |
| Card selector as thin UI over a module registry; manifest (`id`, `name`, `status`, `trigger`, `requires`, `artifact`, `shareable`) | missing | - | M | P16. |
| Don't say "modular" to users | decision-only | - | - | |
| Modularity helps retention and trust, not acquisition | decision-only | - | - | |
| Build order: spine first (auth, registry, wallet UI, event bus, design system), Learn first, Career after 100+ WAU, Fitness after 2nd-card pattern | partial | `kit/data/store.js` (auth), `docs/DESIGN-SYSTEM.md` | L | Auth and design system built; rest missing. |
| Drop money and socials (no PCI/FCA scope, no moderation obligation) | decision-only | - | - | CONFLICT: stream, chats and tutors exist (`kit/app/community.js`). Moderation obligations already apply. |
| Shared data model: goals, deadlines, progress artifacts, `progress_evidence` | partial | `supabase/migrations/20261112120000_goals.sql` | M | Goals table exists; artifacts do not. |
| Life-stage vs life-category product framing | decision-only | - | - | |

### §10 The cards (life domains)

| Item | Status | Where | Size | Notes |
|---|---|---|---|---|
| Learn / Study card (wedge; artifact = checked pack with accuracy) | partial | `kit/app/main.js`, `kit/notes/`, `kit/learning/` | M | Learn exists as the whole app; not a "card" with an artifact record. P16, P21. |
| Qualifications card (UCAS points, certificate tracking, expiry, deadlines) | partial | `kit/app/academic-views.js`, `kit/app/my-views.js`, `kit/curriculum/` | L | MyGradify academic set-up and curriculum mapping exist; UCAS points and certificates do not. P37. |
| Career card (personal statements, interview prep, apprenticeship deadlines) | missing | `kit/courses/` (InternshipGradify careers course only) | L | P40. |
| AI Interview Mirror | missing | `supabase/functions/course-tutor` (tutor modes) | M | P40. |
| Fitness card tied to study load and exam proximity | partial | `kit/sport/`, `docs/BODY-INTELLIGENCE.md`, `docs/SPORT-PLATFORM-PLAN.md` | M | Workout, recovery and fitness tests exist; not linked to study load. P33. |
| Wellbeing / mental health card | partial | `kit/game/dots.js` (Rate my day, private trackers), `kit/game/kind.js` | M | P32. |
| Financial Literacy card | missing | `kit/courses/` (FinanceGradify, InvestorGradify courses only) | M | Later phase. |
| Life Admin card | missing | `checklists/` (printable study checklists only) | M | P34. |
| Compliance card (institution) | missing | - | L | P38, P39. |
| Qualifications vs Career: merge if users cannot tell them apart in one sentence | decision-only | - | - | Open item (§35). |
| Fitness must connect to the study goal | missing | - | M | P33. |
| Fitness vs Wellbeing distinction | decision-only | - | - | |
| Wellbeing evidence (stress, sleep predict outcomes) | decision-only | - | - | Unverified figures. |
| Habits as a cross-card capability, generated not configured | partial | `kit/game/habits.js`, `kit/game/kind.js` | M | Learning habits fill in automatically; no generation of suggestions. P36. |
| Load and Recovery layer (overload 4+ hours with falling accuracy; underload) | partial | `kit/game/kind.js` (Burnout guard), `kit/intel/schedule.js` (rest days, breaks) | M | P54. |
| Independence Launch / Outduction | decision-only | - | - | Founder rejected. |
| Belonging & Connection | decision-only | - | - | Founder rejected. |
| Civic / community participation (only if tied to a deadline) | decision-only | - | - | Weakest; skip. |
| Rejected categories (socials, banking, media, shopping, religion, productivity suites, journaling card, reading) | decision-only | - | - | |
| Feature: Study Duels / Co-op Challenges (1v1 on the same pack, after 3 packs) | partial | `kit/game/rivals.js` (duels on a habit), `kit/game/challenges.js` | M | Duels are on habits, not packs. P42 review. |
| Feature: Micro-credential evidence wallet | missing | - | L | P21, P22. |
| Feature: Pre-exam recovery micro-interventions (10-minute walk, sleep protection) | missing | - | M | P33. |
| Feature: Evidence-based articulation practice (interview story drafts) | missing | - | M | P40. |
| Don't build study rooms / virtual study spaces | decision-only | - | - | Note: `kit/game/tactile.js` has a shared study-train clock and `kit/game/live.js` "studying now"; keep these lightweight (no AV). |
| Test for any new card: uses existing data, natural trigger, shareable artifact | decision-only | - | - | See Rules. |

### §11 Audiences beyond students

| Item | Status | Where | Size | Notes |
|---|---|---|---|---|
| Common thread: card needs deadline, artifact, who sees it | decision-only | - | - | |
| Office/corporate mandatory cards pushed by employer | missing | - | L | P38, P39. |
| Professionals (NHS recurring statutory training) | missing | `kit/courses/` (NurseGradify, MedGradify courses; `docs/NMC_STANDARDS_MAPPING.md`) | L | Courses are for study, not recurring compliance. |
| Blue-collar (CSCS renewal, site access) | missing | - | M | |
| Parents / stay-at-home parents (shared life admin) | missing | - | M | P34, P35. |
| Risk: scope creep; one card, one deadline, one artifact, earned in sequence | decision-only | - | - | |
| Each user type enters through a wedge they already need | decision-only | - | - | |
| Every demographic should want every layer | decision-only | - | - | |

### §12 Institutions (B2B2C)

| Item | Status | Where | Size | Notes |
|---|---|---|---|---|
| Separate web-only Gradify Admin portal | missing | `docs/COMMERCIAL-PLATFORM-PLAN.md` (plan only) | L | P38. |
| Card Template (name, deadline rule, required artifact, audience) | missing | - | M | P38. |
| Assign to group; invitation; employee accepts; card tagged "Work" | missing | - | M | P39. |
| Completion artifact goes to admin dashboard automatically | missing | - | M | P39. |
| Admin sees only name, card, status, timestamp | missing | - | S | P38 rule, enforce in RLS. |
| Card-level data isolation (per-card ACL) | missing | `supabase/migrations/` (RLS per learner) | M | P38. |
| Portable credential stays after leaving employer | missing | - | M | Depends on P24. |
| "Institution is a guest in the user's wallet" | decision-only | - | - | |
| Employee controls what the institution sees, permanently | decision-only | - | - | |
| Institutional deadline ingestion (zero user input) | partial | `kit/intel/ical.js`, `kit/intel/calsync.js` | M | .ics import of timetables exists; no institution push. P52. |
| Permission matrix (institution vs partner vs self) | missing | - | S | Spec offered, not produced. Part of P38. |

### §13 Life Admin

| Item | Status | Where | Size | Notes |
|---|---|---|---|---|
| Life-event checklists (moving, changing jobs, baby, insurance) with deadlines and how-to links | missing | `checklists/` is study checklists | M | P34. |
| Split the load: share checklists with partner or flatmates | missing | - | M | P35. |
| Anti-procrastination without streaks: deadline countdown plus time estimate | missing | - | S | P34. |
| Private view: next 90 days only, no backlog, estimated time, cost of missing, one-tap link | missing | - | M | P34. |
| Overload signal at the top | missing | - | S | P34. |
| Shared view: only shareable tasks, assignee, status, partner can claim | missing | - | M | P35. |
| Completed tasks disappear (reward is absence) | missing | - | S | P34. |
| Household admin snapshot (image, link, QR) | missing | `kit/core/qr.js` (QR encoder exists) | S | P35. |
| Habits as a Life Admin sub-section | decision-only | - | - | Undecided (§35). |
| Positioning test sentence | decision-only | - | - | |

### §14 The Gradify Wallet and credentials

| Item | Status | Where | Size | Notes |
|---|---|---|---|---|
| Cryptographically verifiable credentials, not PDFs | missing | - | L | P24. |
| Open Badges 3.0 / W3C VC | missing | - | M | P24. |
| UK DVS Trust Framework orchestrator role | external | - | - | Partnership and certification. |
| "Verifiable proof vault, not a resume folder" | decision-only | - | - | |
| Market gap: skills verification void | decision-only | - | - | |
| Market gap: plug into government wallets (eIDAS 2.0, IT-Wallet, etc.) | external | - | - | |
| Market gap: format-agnostic, interoperable from day one | missing | - | M | P26. |
| Market gap: show trajectory, not a static credential | missing | - | M | P22, P27. |
| Don't localise away the core | decision-only | - | - | See Rules. |
| Living Competency Profile (self-updating, private, exportable) | missing | - | M | P22. |
| Invisible Portfolio (ESCO-aligned competency records from learning behaviour) | missing | `kit/intel/ledger.js`, `kit/learning/evidence-class.js` (raw evidence exists) | M | P21, P22. ESCO not referenced in code. |
| Seamless automatic evidence pipeline (no "save to wallet" button, no pop-up) | missing | `kit/intel/ledger.js` | M | P21. |
| One-click Proof export: link, QR, one-page capability snapshot | missing | `kit/core/qr.js` | M | P23. |
| Proof of Growth snapshot | missing | `kit/game/share-card.js` (mastery card, no before-after) | S | P27. |
| Cognitive Baseline (longitudinal learning trajectory) | missing | `kit/intel/memory.js` (certainty, retention history) | M | P27. |
| Evidence Grade (Assessment, Project, Industry Partner, Self-reported) | partial | `kit/learning/evidence-class.js` (exploration vs assessment) | M | Internal evidence classes exist; no credential-facing grade. P22. |
| Verify page shows "backed by 94% across 12 assessed packs" | missing | - | M | P23. |
| Verifier Trust Signal (verify the verifier, FIDO) | missing | - | M | P25. |
| Portability Bridge (ingest VCs, OB 3.0, EUDI, CLR) | missing | `kit/data/importer.js` (flashcard import only) | M | P26. |
| Reverse Verification (employer competency profiles) | missing | - | L | After P25. |
| Equity Bridge (mobile-first, offline, QR, issuer-agnostic) | partial | `sw.js` (offline after first visit), `kit/core/qr.js` | M | P23 test offline verify. |
| AI Interview Mirror | missing | - | M | P40. |
| Skills Bootcamp Bridge (UK) | external | - | - | Provider partnerships. |
| One-click employer verification page, plain English | missing | - | M | P23. |
| Credential currency: open standards, no proprietary format; blockchain avoided | decision-only | - | - | See Rules. |
| UK first, prove with employers, then widen formats | decision-only | - | - | |

### §15 Practical trades and the Local Skills Exchange

| Item | Status | Where | Size | Notes |
|---|---|---|---|---|
| Practical jobs need competence-based credential logic | missing | - | L | |
| Founder idea: find classes near you, user-organised meet-ups | missing | - | L | Deferred (P60). |
| Liability warning (only 1% criminal checks, 25% identity checks) | decision-only | - | - | |
| Safe version: Gradify verifies the skill, not the person or event; meet-ups user-liability | decision-only | - | - | See Rules. |
| Video/project/peer-checklist practical assessment | missing | `kit/tools/projects.js` (project tool, not assessment) | L | P60. |
| Generosity Intelligence suggests teaching a mastered skill | missing | `kit/app/community.js` (tutors tab, peer tutoring) | S | Tutors tab exists; no suggestion. |

### §16 Onboarding

| Item | Status | Where | Size | Notes |
|---|---|---|---|---|
| First onboarding scored 45/100 (super-app tour) | decision-only | - | - | |
| One screen, one decision; earn the second card | partial | `kit/app/welcome-view.js` (6 screens, every one skippable) | M | Welcome has several questions (style, level, subjects, aim, easier). P16. |
| Circular button is a destination, not a tutorial; 2-3 screen micro-onboarding per card | missing | - | M | P31. |
| Drop "all the best apps combined" | partial | `index.html` | S | Check copy. |
| Flow 1: no-sign-up Notes Studio landing | done | `index.html`, `kit/notes/studio.js` | - | |
| Flow 2: aha "Want Gradify to schedule it around your exam?" | partial | `kit/app/main.js` (`deck-upgrade`), `kit/app/welcome-view.js` | S | P07. |
| Flow 3: sign up with email + password only | partial | `kit/data/store.js` | S | P09. |
| Flow 4: one question, exam date (date picker) | partial | `kit/app/welcome.js` (aim screen has a date) | S | P16. |
| Flow 5: first card shown, no other cards | missing | - | M | P16. |
| Flow 6: "Today's 10-second win" (one card, one mind-map node, one missed question), no streak, no tour | missing | `kit/app/widgets.js` | S | P16. |
| Flow 7: card selector after session 3 | missing | - | M | P31. |
| Flow 8: second card earned after 5 sessions with contextual prompt | missing | - | M | P31. |
| Onboarding question: "What's the one thing you want to make progress on this week?" | missing | - | S | P16. |
| The Seed: one card, 10-minute daily action, progress bar; rest hidden for 7 days | missing | - | M | P16. |
| LifeOS first screen: one question, one card, one action; "Here's what matters this week" | partial | `kit/app/main.js` (Today) | M | P16. |
| Calibration session after week 1 | missing | `kit/intel/calibrate.js` (calibrates from outcomes, not a session) | M | P51. |
| Solo-mode onboarding spec | missing | - | S | P43. |

### §17 The daily loop and engagement philosophy

| Item | Status | Where | Size | Notes |
|---|---|---|---|---|
| Transition Engine ("life study") | decision-only | - | - | Overruled by the founder; do not build. |
| No backlog, ever; one thing at a time | partial | `kit/intel/priority.js`, `kit/app/widgets.js` | M | Priority engine picks one next step; Today board shows many widgets. |
| Three tiers: daily (Learn), weekly (support), event-driven (obligations) | decision-only | - | - | |
| "Daily loop is the trust engine; wallet is the output" | decision-only | - | - | |
| Core flow: push, open, Learn card, one tap, evidence logged, optional share, close | partial | `kit/core/push.js`, `kit/app/session-views.js`, `kit/intel/ledger.js` | M | Evidence logged to a ledger, not a wallet. |
| Wallet is the archive, not the destination | decision-only | - | - | |
| Push: one per day max | partial | `kit/intel/nudges.js` (`cap: 2`) | S | Cap is 2. P17. |
| Push is the routine, not a nag | partial | `kit/intel/nudges.js` | S | Digest nudge is close; others are reminders. P17. |
| Push fires just before usual open time | partial | `kit/intel/nudges.js` (`digestHour: 8` fixed), `kit/intel/calibrate.js` | S | P17. |
| Never loss-framed ("Keep your N-day streak"), never social obligation, never comparison | missing | `kit/intel/nudges.js` line 55, `kit/intel/inbox.js` line 66 | S | CONFLICT: "Streak at risk" nudge and inbox item exist. P17, P18. |
| Ignoring costs nothing: no red badge, no "missed a day" | partial | `kit/ui/inbox.js` (unread count, amber when important) | S | Bell shows a count. P17. |
| The Morning Door adaptive copy (consistent, away, near deadline, stable) | missing | - | S | P17. |
| App sometimes tells you to rest | partial | `kit/intel/schedule.js` (rest days), `kit/game/kind.js` | S | Rest dot exists; no rest-day message. P17. |
| Retracted: streaks; replace with mastery-centred progress | missing | `kit/game/engine.js`, `kit/app/widgets.js`, `kit/app/notify-views.js`, `kit/game/dots-view.js` | M | CONFLICT: streaks are widely used (`docs/GAMIFICATION.md`, "streaks with rest days"). P18. |
| "Today's 10-second win" on the dashboard | missing | - | S | P16. |
| Architecture table (push, Learn card, props feed, wallet preview, export) | decision-only | - | - | |
| Ethical addiction = compounding; earned variable rewards, never random | decision-only | - | - | |
| Refuse to optimise for engagement at the expense of wellbeing | decision-only | - | - | See Rules. |

### §18 No pressure: privacy, visibility and solo mode

| Item | Status | Where | Size | Notes |
|---|---|---|---|---|
| Private by default; share per post or by rule | done | `kit/game/dots-social.js`, `supabase/migrations/20261206120000_dots_social.sql` | - | Habits shared only when chosen. |
| No comparative metrics ever (no leaderboards, streaks, "top 20%") | missing | `kit/app/community.js` (weekly and school leaderboards), `kit/lifeos/community.js`, `kit/game/rivals.js` | M | CONFLICT: leaderboards exist ("always optional"). P42. |
| No social obligation notifications; props arrive silently | partial | `kit/game/stream.js` | S | No push for props found. |
| Solo mode is the default; social behind a settings toggle | partial | `kit/game/dots-social.js` | M | Social is opt-in per habit; no global toggle. P43. |
| Visibility spectrum: Anonymous (default), Private Profile, Selective Sharing, Fully Public | missing | - | M | P43. |
| Anonymous mode framed as premium | missing | - | S | P43 copy. |
| Exciting progress updates: own trajectory, effort over outcome, Sunday evening, visual cards | partial | `kit/game/rhythm.js` (Sunday reset), `kit/game/share-card.js` | S | P49. |
| Surprise: insights, unexpected props, hidden milestones, seasonal events | missing | - | M | P49. |
| Principle: works perfectly alone | decision-only | - | - | |

### §19 Self-esteem: compare to yourself

| Item | Status | Where | Size | Notes |
|---|---|---|---|---|
| Past Self Engine (30/90/365 days ago) | missing | `kit/intel/memory.js` | M | P27. |
| Momentum (a trend, not a chain; a miss adjusts the line) | partial | `kit/game/collect.js` (restState: dust, not broken streak), `kit/game/kind.js` | M | Streak counts remain. P18, P27. |
| Personal Best board (no ranks) | partial | `kit/game/dots.js` (milestones) | S | Milestones exist; PB with prior best not found. P27. |
| Opt-in "Compare with Circle" collective momentum | missing | - | M | P42. |
| Individual leaderboards permanently disabled, even on request | missing | `kit/app/community.js` | S | CONFLICT. P42. |
| Surprise Reward: specific, earned insights | missing | - | M | P49. |
| Direction question (weekly open-ended) | missing | - | M | P28. |
| Season Story (end-of-Season narrative, shareable) | partial | `kit/game/dots.js` (month's story), `kit/game/story-more.js` | M | P50. |
| Self-improvement loop: Do, Capture, Compare, Reflect, Return | decision-only | - | - | |

### §20 Social and community surfaces

| Item | Status | Where | Size | Notes |
|---|---|---|---|---|
| General rule: optional, anchored to cards, never the price of admission | decision-only | - | - | |
| Props: effort-weighted, tags (showed up, kept going, breakthrough, reset) | partial | `kit/game/stream.js`, `kit/app/stream.js` (kudos "Give props") | M | One tap, no tags. P41. |
| Props visible 48 hours then fade; no accumulation; giver does not appear | missing | `supabase/migrations/20261206120000_dots_social.sql` (`dot_kudos`) | M | CONFLICT: counts show ("N props"). P41. |
| Post types from card artifacts | partial | `kit/game/stream.js` | S | Check-ins only. |
| "Feed of verified effort" | partial | `kit/app/stream.js` | S | |
| Photo feed: connections only, tied to a card, feed tab after first connection | missing | - | M | P48. |
| Forums by card, read-only for new users, visible moderation, no likes/karma, private "helpful" tag | missing | `kit/app/community.js` (subject chats) | M | P46. |
| Common Room (cross-card forum at 3+ cards) | missing | - | S | P46. |
| Circles: 5-10 anonymous members, collective bar, dissolve at goal | partial | `kit/app/community.js` (study groups with join code), `kit/game/stream.js` (hobby clubs) | M | Groups have a weekly leaderboard. P42. |
| Masks (visual signature) | missing | - | M | P43. |
| Vision boards (private, per card, import, share as static collage; no Pinterest embed) | missing | - | M | P47. |
| Meditation sounds in Wellbeing card (pre-exam, post-session, sleep) | partial | `kit/game/tactile.js` (focus curtain ambient sound) | M | P32. |
| Verified Contributor badge (peer save rate, accuracy) | partial | `docs/LIBRARY.md`, `kit/app/library-views.js` (moderated public library) | M | Moderation exists, no badge. P46. |
| Shield (one-tap hide plus silent moderation flag) | partial | `docs/LIBRARY.md` ("Report this set" on library pages) | S | Reports exist on library; no one-tap shield on posts. P46. |
| Give a Habit | missing | - | S | P43 or later. Must not share streak data (§35). |
| Gift a Season | missing | - | S | P50. |
| Share Setup / Remix | missing | - | M | P56. |

### §21 Swipe feeds (TikTok-style)

| Item | Status | Where | Size | Notes |
|---|---|---|---|---|
| Motivation feed: micro-progress moments, before-and-after, user tips | missing | - | L | P45. |
| Swipe up; mandatory micro-action under 5s; no public like counts, only saves | missing | - | M | P45. |
| Anti-addiction endpoint (stop after N items, default 10) | missing | - | S | P45. |
| Simple algorithm: same card, similar level, save-weighted; no watch-time | missing | - | M | P45. |
| Tech: `swipefeed` / `short-form-view` components, rule engine first | missing | `kit/lifeos/study.js` (vertical flashcard feed, tour data) | M | P45. |
| GradifyLearn short-video: vertical = new point, horizontal = go deeper | missing | - | L | P45. |
| Interaction chain: video, recall question, deeper explanations, mastery question, then wallet | missing | - | L | P45. |
| Stop points (10 items or 5 minutes) | missing | - | S | P45. |
| Wallet capture fields for the feed | missing | - | S | P21. |
| Cheaper: cut existing verified lessons into short cards | missing | `kit/course/`, lesson notes | M | P45. |
| Swipe review mode for the user's own checked packs | partial | `kit/lifeos/study.js` (tour only, example cards) | M | P45 first item. |

### §22 Sharing: Gradify ID, The Chapter, Proof of Day

| Item | Status | Where | Size | Notes |
|---|---|---|---|---|
| Gradify ID: connection key (display name, mask, status), never real name, photo, email, accuracy | partial | `kit/app/community.js` (friend code), `supabase/migrations/20261119120000_community_and_more_tools.sql` | M | Friend code follows exist. P44. |
| Fun full-screen ID card with unique pattern | missing | `kit/ui/motifs.js` | S | P44. |
| QR and link modes; link opens preview card | partial | `kit/core/qr.js` | S | QR encoder exists; not used for an ID. P44. |
| Rotating or one-time tokens expiring in 24 hours | missing | - | M | P44. |
| Mutual consent; rate limit (10 pending); not searchable | partial | `supabase/migrations/20261119120000_community_and_more_tools.sql` | S | Follow by code, no directory. Mutual consent not checked. |
| Encrypted, federated connection metadata | missing | - | M | P44. |
| Share as image with embedded QR | missing | `kit/game/share-card.js` | S | P44. |
| Year in review named "The Chapter" (not "Wrapped") | partial | `kit/game/dots.js` (Year in Dots), `kit/game/share-card.js` (`drawLife` "My 2026 in Gradify") | M | P55. |
| Chapter contents: headline sentence, PBs, Proof of Growth, Season Story, Compass insight | partial | `kit/game/dots.js` | M | P55. |
| Never: rankings, "top X%", leaderboards in the Chapter | partial | `kit/game/dots.js` | S | P55 check; "longest streak" wording must become Momentum (§35). |
| Chapter Card (minimal share image, mask, one stat, optional ID QR) | partial | `kit/game/share-card.js` | S | P55. |
| Chapters built on Seasons | missing | - | M | P50. |
| Proof of Day: optional messy photo plus required wallet artifact plus auto caption | missing | - | M | P48. |
| Proof of Day constraints (no routine framing, no filters, close network, props not likes, post fades) | decision-only | - | - | See Rules. |

### §23 Home screen, navigation and haptics

| Item | Status | Where | Size | Notes |
|---|---|---|---|---|
| Primary Card Stack: full-screen primary card with today's one action, Start, wallet preview | missing | `kit/app/app-nav.js` (sidebar nav), `kit/app/widgets.js` | L | P31. |
| Swipe up to reveal stack; no tab bar, no hamburger | missing | - | M | P31. CONFLICT: app uses a sidebar and rail (`kit/app/app-nav.js`). |
| Default order: primary, deadlines, recent, untouched (greyed) | missing | - | S | P31. |
| Name: Gradify / GradifyLife / Gradify OS | decision-only | - | - | Open (§35). |
| Card-selector states 1-5 (hidden, one card, second card dot, deck, deadline-only badges) | missing | - | M | P31. |
| "One screen, one card, one action" | decision-only | - | - | |
| Haptic language table (card swipe, open, drill start, correct, incorrect, complete, saved, props, milestone, restart, wind down, puzzle) | partial | `kit/ui/feel.js` (select, correct, wrong, complete, levelup, achievement), `kit/core/haptics.js` | S | Seven moments mapped; no restart, props, wind-down, or distinct three-beat. P20. |
| Session-complete three-beat signature | partial | `kit/core/haptics.js` (`complete: [14, 70, 28]`) | S | Two beats now. P20. |
| Haptic profiles: Soft / Crisp / Warm / Silent (intensity, not patterns) | partial | `kit/core/haptics.js` (on/off), `kit/core/access-panel.js` | S | On/off only. P20. |

### §24 Customisation: the Studio

| Item | Status | Where | Size | Notes |
|---|---|---|---|---|
| Principle: customisation is private, a playground with undo and remix | decision-only | - | - | |
| Primary card changes with the Season | missing | - | S | P31, P50. |
| Widget slots (Notion-style, 1-3 per card, drag and drop) | partial | `kit/app/widgets.js`, `kit/app/widgets-more.js` | M | Today board widgets with sizes, learner chooses (`learner.intel.widgets`). Not per card; no drag grid. P56. |
| Card visuals (colour, pattern, icon, texture) | missing | - | M | P56. |
| Stack order: drag, pin, archive | missing | `kit/app/collections-view.js` (folders only) | S | P31. |
| Haptic profile | partial | see §23 | S | P20. |
| App icon style (all free) | partial | `kit/game/app-icons.js` | S | Icons exist but unlocked by dots milestones, which is a gate. Decision says all free. P56. |
| Colour scheme: palette from one base colour; dark, light, soft modes | partial | `kit/styles/base.css`, `kit/core/theme-boot.js`, `docs/THEMES.md`, `kit/game/dots-view.js` (palette picker for dots) | S | Dark and light done; no soft low-stimulation mode. P56. |
| Notification sound choice | missing | - | S | P56. |
| Mask | missing | - | M | P43. |
| Soundscape presets | missing | `kit/game/tactile.js` | S | P32. |
| Curated, not blank; remix curated styles | decision-only | - | - | |
| Share Setup (static image, no name or wallet data, auto-caption) | missing | - | M | P56. |
| Remix (one tap loads shared setup; creator gets private count; no "most remixed") | missing | - | M | P56. |
| Seasonal Studio theme packs (free, time-limited) | missing | - | S | P56. |
| Widget Garden (home-screen widget: next step, momentum sparkline, Rest Day state; no streak count) | external | - | - | A true OS widget needs the native app (Capacitor, `docs/APP-STORE.md`). In-app version is P56. |

### §25 Delight, rituals and wellbeing features

| Item | Status | Where | Size | Notes |
|---|---|---|---|---|
| First Minute opening ritual (2-second breathing circle, daily line) | missing | - | S | P58. |
| Canvas (private progress visual that never dies) | partial | `kit/lifeos/tree.js`, `kit/lifeos/island3d.js`, `kit/lifeos/mine.js` | S | Tree/Forest from real activity exists. P29. |
| Session Sapling (pauses, never dies, planted in canvas) | missing | `kit/lifeos/tree.js` (Forest grows a tree per day studied) | S | P29. |
| Companion (tired when overloaded, never dies) | missing | - | M | P50 area; later. |
| Week in Review (Sunday, auto, shareable, no input) | partial | `kit/game/dots.js` (Lock-In Receipt), `kit/game/rhythm.js` (Sunday reset), `kit/game/share-card.js` | S | No Compass insight line. P49. |
| The Story (weekly 3-4 sentence narrative) | missing | `kit/game/dots.js` (month story, stats) | M | P49. |
| Seasons and Fallows (user focus blocks; daily loop pauses) | missing | - | M | P50. |
| Season Calendar (visual year timeline) | missing | - | S | P50. |
| Soundtrack per Season | missing | - | S | P50. |
| Study Soundscape mixer (rain, cafe, lo-fi, white noise, fire; per-card presets) | partial | `kit/game/tactile.js` (focus curtain ambient sound) | M | P32. |
| Voice Note (hold to speak 10 seconds, on-device transcript) | partial | `kit/game/voice.js` (10-second memo on a dot, local, not transcribed) | S | No transcription. P58. |
| Snapshot (one-tap photo to wallet timeline) | missing | - | S | P58. |
| Wildcard (one optional surprise per week) | missing | - | S | P58. |
| Daily Puzzle (unscored, tied to card, haptic pop) | missing | `kit/game/challenges.js` (daily challenge, scored) | S | P58. |
| Remix Puzzle (from user's own data) | missing | - | S | P58. |
| Alter Ego ("Tired Tina") | missing | - | S | P58. |
| Library of 2-5 minute checked reads per card | partial | `library/`, `docs/LIBRARY.md` (public flashcard sets), `guides/` | M | Different thing: student flashcard library. P58. |
| Pin / One-Thing intention | missing | `kit/app/collections-view.js` (pins of items only) | S | P58. |
| Micro-celebrations (2-3 seconds, never repeated) | partial | `kit/ui/feel.js`, `kit/game/achievements.js` | S | Level up and achievement cues exist. |
| Reset button (2 minutes, vent, do nothing) | missing | - | S | P32. |
| Restart button after any gap | partial | `kit/intel/autopilot.js` (catch-up machine), `kit/game/habits.js`, `kit/game/collect.js` | S | Catch-up exists; no "Welcome back" restart screen. P19. |
| Mirror (one-line reflection) | missing | - | S | P28. |
| Weather Report (one-word mood check-in) | partial | `kit/game/dots.js` ("Rate my day", private, scale-based) | S | Minutes want words, not scales. P28. |
| Doodle | missing | - | S | P58. |
| Wind Down (after ~9pm breathing and tomorrow's plan; no sleep tracking) | missing | - | S | P32. |
| Brain Dump (blank space, then note/tasks/delete) | partial | `kit/game/dots-view.js` (day pages, bullets), `kit/game/lifeos.js` | S | P58. |
| One Win (most meaningful thing, saved) | missing | - | S | P58. |
| Quiet Mode (Studio toggle, nothing expected) | missing | - | S | P58. |

### §26 Humour, voice and zero-thought habits

| Item | Status | Where | Size | Notes |
|---|---|---|---|---|
| Voice: the co-conspirator, self-irony, never guilt | missing | - | S | P15, P59. |
| Generic-company test for copy | missing | - | S | P15. |
| Humour as permission; never guilt, never pressure | decision-only | - | - | |
| App is intelligent but doesn't act intelligent ("I've got you", not "I'm watching you") | decision-only | - | - | |
| Self-care tone research (avoid inauthentic positivity, no work-hour notifications) | partial | `kit/intel/nudges.js` (quiet hours 21:30-08:00) | S | |
| Example lines (empty state, made bed, missed day, replan, finished early, rest, wrong inference, rain) | missing | - | S | P59. Copy exists in minutes only. |
| Starter Board: pre-loaded, pre-toggled habits with XP (bed, teeth, water, ...) | missing | `kit/game/habits.js` (learning habits auto; custom habits typed) | S | P36. |
| Starter Board header "The bare minimum. No judgement." | missing | - | S | P36. |
| Contextual habit suggestions after a week (anchor detection, one tap, "stop suggesting") | missing | `kit/game/kind.js` (anchor chains the learner sets) | M | P36. |
| Anti-Finch positioning (defaults need no setup) | decision-only | - | - | |
| Habits placement (Life Admin sub-section or own area) | decision-only | - | - | Undecided (§35). |

### §27 The LifeOS calendar and planning

| Item | Status | Where | Size | Notes |
|---|---|---|---|---|
| Benchmark vs Motion: no manual tasks or durations | partial | `kit/intel/schedule.js`, `kit/intel/planner.js`, `kit/intel/autopilot.js`, `docs/PLANNER.md` | M | Plan is auto-built from evidence; learner still sets availability. |
| "Noticed" vs "Told": told always wins; never state inferences as fact | partial | `kit/intel/autopilot.js` (modes), `kit/intel/calibrate.js`, `docs/INTELLIGENCE.md` ("every recommendation shows its reason") | S | CONFLICT: the app shows reasons for every pick, minutes want hidden-by-default. Rule applies to copy (P17, P59). |
| Three sources: told, noticed, pushed by institutions | partial | `kit/intel/nlp.js` (told), `kit/intel/calibrate.js` (noticed) | M | Institution push missing. P52. |
| The Day That Builds Itself (institution link, one-tap confirm, backward plan, weak spots first, synced calendar) | partial | `kit/intel/planner.js` (prepare for deadline), `kit/intel/ical.js` | M | .ics import/export, not live Google/Outlook sync. P52. |
| Each morning: "Today: 12 minutes on Cell Transport"; no calendar view by default | partial | `kit/app/session-views.js`, `kit/app/cockpit.js` | S | P16. |
| Non-student examples (tenancy, fire safety) | missing | - | S | Depends on §12-§13 cards. |
| No-Estimation Engine (personal calibration 1.3x new, 0.8x review) | partial | `kit/intel/calibrate.js` (session length and time of day), `kit/learning/pace.js` | M | P51. |
| Replan silent rules (redistribute missed, shift around events, shorten where accuracy high) | partial | `kit/intel/schedule.js` (`reschedule`), `kit/intel/autopilot.js` | M | |
| Replan prompted rules (load would rise, new deadline, accuracy drop) | partial | `kit/app/autopilot-views.js` (briefing with undo) | S | |
| Replan never rules (no moving time between cards, no raising load without asking, no changing a user-set exam date) | partial | `kit/intel/schedule.js` ("never moves anything the learner added") | S | Add test. P51. |
| Only controls: "Not today", "Change this", "Don't schedule before X" | partial | `kit/app/calendar-view.js` (drag, edit), `kit/intel/planner.js` | S | P51. |
| Cross-card intelligence (late night to shorter drill; bill to quick reminder; long session to reset) | missing | - | M | P54. |
| Creep boundary: only in-app data plus what the user connects; no location | decision-only | `kit/intel/calsync.js` (no calendar links, files only) | - | See Rules. |
| Invisible Planner layer table | decision-only | - | - | |
| No planner settings page | partial | `kit/app/intel-views.js` (Intelligence controls: autonomy, energy, free hours) | S | CONFLICT: a controls panel exists. |
| Tomorrow Preview | missing | `kit/app/calendar-view.js` (tomorrow's plan) | S | P32. |

### §28 Task auto-fill and context-aware reminders

| Item | Status | Where | Size | Notes |
|---|---|---|---|---|
| The title is the only required field | partial | `kit/app/calendar-view.js` (quick add by typing), `kit/intel/nlp.js` | S | |
| Semantic intent classification into a task ontology | missing | - | M | P53. |
| Temporal inference ("by Friday", defaults by type) | partial | `kit/intel/nlp.js` (dates, deadlines, away) | S | P53. |
| Duration from the user's history; default 30 minutes "estimated" | partial | `kit/intel/calibrate.js` | S | P53. |
| Automatic card routing | missing | - | M | Needs P16. |
| Suggested prep action | missing | - | S | P53. |
| UX: type, enter, filled in, one tap accepts all | partial | `kit/app/autopilot-views.js` ("Tell Gradify" confirm screen) | S | |
| Context reminders: travel, weather, transport | missing | - | M | P53. Needs a weather source (external API). |
| Copy examples ("Leave by 1:30", rain, 31C) | missing | - | S | P53. |
| Creep boundary: no live GPS; saved home and task location only | decision-only | - | - | See Rules. |
| Flow: Capture, Confirm, Schedule, Remind, Complete | partial | `kit/intel/nlp.js`, `kit/app/calendar-view.js` | S | |

### §29 Gradify Intelligence (full catalogue)

| Item | Status | Where | Size | Notes |
|---|---|---|---|---|
| Principles: observe silently, offer never impose, never say "I noticed", design is wrong not the user | decision-only | - | - | See Rules. |
| Adaptive Pace / Flow State Engine (accuracy bands, time-of-day, no difficulty setting) | partial | `kit/learning/pace.js`, `kit/intel/calibrate.js`, `kit/intel/session.js` | M | P51. |
| Calibration session (5 minutes of micro-tasks, learning profile) | missing | - | M | P51. |
| Fade System (app steps back as mastery grows) | missing | - | S | P50. |
| Minimum Effective Dose Engine | missing | `kit/intel/calibrate.js` | M | |
| Micro-Goal Generator (one-week experiments) | partial | `kit/intel/planner.js`, `supabase/migrations/20261112120000_goals.sql` | S | Goals table exists. |
| Invisible spaced repetition (no due dates shown) | partial | `kit/learning/srs.js`, `kit/intel/order.js` | S | Due counts are shown in the app. |
| Memory Palace framing ("did it stick?") | partial | `kit/intel/memory.js` (forgetting forecast), `kit/intel/nudges.js` ("About to forget") | S | |
| Knowledge Graph (private mastery map, never a chart) | partial | `kit/intel/graph.js`, `kit/learning/mastery-map.js`, `kit/ui/mastery-map-view.js` | S | It is shown as a chart. |
| Dependency Graph (prerequisites, critical path) | done | `kit/intel/debt.js`, `kit/intel/graph.js`, `kit/curriculum/graph.js`, `tests/intel3.test.mjs` | - | |
| Learning Fingerprint (decay per topic, transfer, careless vs conceptual, recovery) | partial | `kit/intel/memory.js`, `kit/learning/mastery.js` | M | Error history and certainty yes; careless vs conceptual not found. |
| Confidence Calibration ("How sure were you?") | done | `kit/learning/mastery.js`, `kit/app/intel3-views.js` | - | Confidence recorded; misconception = wrong while sure. |
| Friction Detector | missing | - | M | P54. |
| State Detection (rushed, flow, struggling, avoidance) | missing | - | M | P54. |
| Recovery Intelligence (lighter default after hard days) | partial | `kit/intel/autopilot.js` (recovery plan), `kit/game/quests.js` (gentler after 3 days) | S | |
| Recovery Loop (after a bad session) | missing | - | S | P54. |
| Re-entry Ramp (week 1 back: 5-minute drills) | missing | `kit/game/quests.js` (gentler quests only) | S | P19. |
| Recovery Curve (personal bounce-back time) | missing | - | S | P19. |
| Return Loop (30+ days away) | missing | - | S | P19. |
| Load Balance ("pause one card") | missing | - | S | P54. |
| Time Debt Tracker | missing | `kit/intel/debt.js` (that is knowledge debt, different) | S | P54. |
| One Thing Filter | partial | `kit/intel/priority.js`, `kit/app/widgets.js` | S | |
| Readiness Forecast (a window, not a score) | partial | `kit/intel/readiness.js`, `kit/intel/memory.js` (range with uncertainty) | S | Score not window. |
| Rhythm Map (sharp, flat, unavailable) | partial | `kit/game/rhythm.js` (peak windows from the dots) | S | Not feeding the planner. |
| Opportunity Window (reminder when likely to act) | missing | `kit/intel/order.js` (learning opportunity engine for free time) | S | P17. |
| Temporal Empathy Engine | missing | - | S | P59. |
| Tomorrow Preview | missing | - | S | P32. |
| Priority Whisper | partial | `kit/intel/priority.js` | S | |
| Impact Score (never shown) | partial | `kit/intel/priority.js` | S | |
| Why This Now (hidden unless tapped) | partial | `kit/app/intel-views.js` ("Recommended because...") | S | Shown by default. |
| Unblock Engine | missing | - | S | P54. |
| Opportunity Cost Engine | missing | - | S | |
| Confidence Mirror | missing | - | S | |
| Goal Gradient (distance left, not percent) | missing | - | S | |
| Context Memory ("pick up where you left off") | done | `kit/app/continue-view.js`, `kit/core/continue.js`, `tests/continue.test.mjs` | - | |
| Quiet Insight Engine (one weekly aha) | missing | `kit/intel/ask.js` (answers on demand only) | M | P49. Advisor's own first-ship pick. |
| Compass (Sunday one-sentence reframe) | missing | - | M | P28. |
| Compass Memory | missing | - | S | P28. |
| Pattern Mirror | missing | - | S | P49. |
| Surprise Insight / Connection | missing | - | M | P49. |
| Cross-Card Synthesis | missing | - | M | P54. |
| Counterfactual Engine | missing | - | S | |
| Effort Curve | missing | - | S | |
| Trajectory Predictor | partial | `kit/intel/memory.js` (predictions), `kit/intel/readiness.js` | S | |
| Serendipity Engine | missing | - | S | |
| Goal Drift Detector / Goal Health Check | missing | - | S | |
| Latent Goal Detector | missing | - | S | |
| Forgetting to Remember Engine | missing | - | S | |
| Recalibration Engine | partial | `kit/intel/autopilot.js` (new deadline or missed day replans), `kit/intel/calibrate.js` | S | |
| Generosity Engine | missing | - | S | P43 or later. |

### §30 Physical products and hardware

| Item | Status | Where | Size | Notes |
|---|---|---|---|---|
| Gradify tablet | decision-only | - | - | Deferred; last in the rollout. |
| Advisor assessment: e-paper rivals, education hardware graveyard (OLPC, Amplify, Kano) | decision-only | - | - | |
| UK school procurement realities | decision-only | - | - | |
| Device-as-a-Service route | external | - | - | |
| Partner, don't manufacture: "Gradify Certified" devices | external | - | - | |
| Device Layer deferred until Phase 1-3 retention proven and employer verification live | decision-only | - | - | See Rules. |
| Planner and binder (ship first among physical products) | missing | `kit/game/poster.js` (print posters), `templates/` (printable) | L | Print posters and printable templates exist; no planner product. External supplier. |
| Planner modular insert system matching Studio | external | - | - | |

### §31 Going global

| Item | Status | Where | Size | Notes |
|---|---|---|---|---|
| Every country, any job, career or age | partial | `kit/curriculum/world.js`, `kit/app/curriculum-views.js` | L | Curriculum database is worldwide; product is UK-led. |
| What never changes: verification first, "checked, not guessed", card-earning sequence | decision-only | - | - | |
| What localises: frameworks, data law, workflows, language | partial | `kit/curriculum/catalogue/` | L | |
| Equity Bridge | partial | see §14 | M | |
| Plug into government wallets as the capability layer | external | - | - | |
| Sequence: UK wallet first, prove with employers, widen formats, then expand cards | decision-only | - | - | |

### §32 Frameworks and build sequence

| Item | Status | Where | Size | Notes |
|---|---|---|---|---|
| Vision paragraph (zero-thought, high-delight life OS) | decision-only | - | - | |
| Five-layer loop (Do, Capture, Prove, Share, Return) | decision-only | - | - | Layer 1 must work alone. |
| Phase 1: one-thing onboarding, 10-minute drill, silent wallet capture, Morning Door, Restart, haptics | partial | see §16, §17, §23 | L | P16-P21. |
| Phase 2: Living Competency Profile, one-click export, canvas, Compass | missing | - | L | P22-P29. |
| Phase 3: Wellbeing, Fitness, Life Admin | partial | `kit/sport/` | L | P32-P36. |
| Phase 4: Qualifications, Compliance, Career | missing | - | L | P37-P40. |
| Phase 5: swipe feed, photo feed, forums, circles, masks, props, vision boards, Verified Contributor | partial | `kit/app/stream.js`, `kit/app/community.js` | L | P41-P48. |
| Phase 6: Quiet Insight, Week in Review, Widget, Sapling, Seasons, Fade, Return Loop, Calibration | partial | see §25, §29 | L | P49-P58. |
| Rule: Phase N+1 does not ship until Phase N retention holds | decision-only | - | - | See Rules. |
| Advisor pick: one-thing onboarding plus Quiet Insight first | decision-only | - | - | P16 and P49. |
| Nine-layer vision restatement | decision-only | - | - | |
| Ecosystem rollout: digital loop, verification layer, planner/binder, local exchange, hardware, device layer | decision-only | - | - | |
| Trust Stack (daily loop, Evidence Grade, Verifier Trust Signal, Format Bridge, Cognitive Baseline, Physical Anchor) | missing | - | L | P22-P27. |
| Compounding Life timescale table | decision-only | - | - | |
| "What You're Actually Building" (wedge, cards, trigger, artifact, wallet, institution layer) | missing | - | L | P16. |
| Ten "unprecedented" claims | decision-only | - | - | Do not make them externally until built. |
| Niche "Verified Life Progress" | decision-only | - | - | Revisit positioning after P02. |

### §33 Design principles and tests

| Item | Status | Where | Size | Notes |
|---|---|---|---|---|
| 1. No backlog; Life Admin only next 90 days | decision-only | - | - | |
| 2. No streaks or loss framing; restart after any gap | decision-only | - | - | CONFLICT with current code. See P17, P18. |
| 3. Effort-weighted, not outcome-weighted | decision-only | - | - | |
| 4. Optional by default (feed empty until connected, forums read-only, boards private) | decision-only | - | - | |
| 5. Card-level data isolation | decision-only | - | - | |
| 6. Wallet is the output, not the destination | decision-only | - | - | |
| 7. Compare to yourself first; never individual leaderboards | decision-only | - | - | CONFLICT. P42. |
| 8. App carries the cognitive load | decision-only | - | - | |
| 9. Small things count | decision-only | - | - | |
| 10. App can step back | decision-only | - | - | |
| 11. Capable, not indebted; seen, not measured; proud, not anxious | decision-only | - | - | |
| 12. Subtraction test: serve the loop or serve engagement? | decision-only | - | - | |
| 13. Take a mechanic that works elsewhere, strip engagement pressure | decision-only | - | - | |
| Feature test (existing data, natural trigger, artifact, reduces pressure) | decision-only | - | - | |
| Card test | decision-only | - | - | |
| Discipline against serving no one | decision-only | - | - | |

### §34 Positioning lines proposed

| Item | Status | Where | Size | Notes |
|---|---|---|---|---|
| 17 candidate positioning lines | decision-only | - | - | None chosen. Only "Checked, not generated" is flagged as the brand promise. |
| Brand promise "Checked, not generated" / "We check, we don't guess" | partial | `index.html`, `about.html` | S | P02. |
| Line superseded by the daily-app decision ("shows up when your life is changing") | decision-only | - | - | Do not use. |
| Avoid "all the best apps combined" | decision-only | - | - | |

### §35 Open items and specs offered

| Item | Status | Where | Size | Notes |
|---|---|---|---|---|
| Open: home-screen/OS name | decision-only | - | - | Founder to choose. |
| Open: where Habits live | decision-only | - | - | Founder to choose. |
| Open: tablet deferred; planner first | decision-only | - | - | |
| Open: merge Qualifications and Career | decision-only | - | - | |
| Open: brand collision and "Gradify Tech" post need entity work | partial | see §3 | S | P01. |
| Open: transcripts cut off mid-sentence (Quiet Mode, The Story) | decision-only | - | - | Both are covered in §25. |
| Fix wording clash: Surprise Reward draft says "I noticed something you didn't" | decision-only | - | - | Never "I noticed". See Rules. |
| Fix wording clash: Give a Habit offers "streak data" | decision-only | - | - | Use Momentum, not streak. |
| Fix wording clash: Chapter PBs mention "longest consistent streak" | decision-only | - | - | Use Momentum. |
| Spec: Organization schema JSON-LD | partial | `scripts/seo/shell.mjs` | S | P01. |
| Spec: PR #352 review against habit-loop criteria | missing | - | S | A review, not code. |
| Spec: founder op-ed pitch angle; brand voice guide | external | - | - | Voice guide is P15; op-ed is external. |
| Spec: GA4 event schema for Notes Studio to Pro funnel; contextual upsell copy | partial | `docs/ANALYTICS.md` | S | P07. |
| Spec: 3-screen onboarding copy; card-selector state machine; card registry manifest | missing | - | S | P16, P31. |
| Spec: earned second-card prompt copy; goal-to-card sequence; "years that decide" copy | missing | - | S | P31. |
| Spec: Wellbeing vs Fitness trigger logic; seven-card positioning line | missing | - | S | P32, P33. |
| Spec: auto-generated habit logic; Load and Recovery thresholds | missing | - | S | P36, P54. |
| Spec: Independence Launch triggers; Belonging thresholds | decision-only | - | - | Founder rejected both. Do not spec. |
| Spec: card-level permission matrix; life-stage routing | missing | - | S | P38. |
| Spec: employer verification flow; format-agnostic ingestion pipeline | missing | - | M | P23, P26. |
| Spec: Living Competency Profile data model; Reverse Verification flow | missing | - | M | P22. |
| Spec: Transition Engine logic; "one next step" dashboard | decision-only | - | - | Transition Engine was overruled. |
| Spec: automatic evidence extraction rules; daily dashboard layout | missing | - | S | P21. |
| Spec: props mechanics; export bundle format | missing | - | S | P41, P23. |
| Spec: solo-mode onboarding; props privacy; visibility UI; anonymous progress card | missing | - | S | P43. |
| Spec: Quiet insight and Compass rules; canvas design; one-thing onboarding screens | missing | - | S | P28, P49. |
| Spec: feed visibility settings; forum moderation model; feed moderation rules | missing | - | S | P46. |
| Spec: swipe-feed evidence fields; deep-dive and flashcards flow; end-of-feed conversion | missing | - | S | P45. |
| Spec: widget display logic; companion thresholds | missing | - | S | P56. |
| Spec: Phase 1 build detail; wallet credential data model | missing | - | S | P21. |
| Spec: Fade thresholds; Season lifecycle | missing | - | S | P50. |
| Spec: Past Self data model; Adaptive Pace thresholds | missing | - | S | P27, P51. |
| Spec: Proof of Day flow; Studio options; Share Setup/Remix; widget library | missing | - | S | P48, P56. |
| Spec: Gradify ID token rotation; Chapter assembly rules | missing | - | S | P44, P55. |
| Spec: Starter Board copy and XP; contextual suggestion logic | missing | - | S | P36. |
| Spec: institutional deadline ingestion; silent replan rules | missing | - | S | P52. |
| Spec: employer verification page; planner modular insert system | missing | - | S | P23. |
| Spec: DaaS partnership pitch; planner/binder product line | external | - | - | |
| Spec: Evidence Grade display logic; Verifier Trust Signal flow | missing | - | S | P22, P25. |
| Spec: Reset flow; Season Calendar | missing | - | S | P32, P50. |
| Spec: Friction Detector, Load Balance, task inference, weather logic, Pattern Mirror, Micro-Goal, Learning Fingerprint, State Detection, Latent Goal, Minimum Effective Dose, Unblock, Time Debt | missing | - | S | P53, P54. |

---

## Build order

Packets are each S to M. Order: first the site, trust, schema, SEO, conversion and analytics work from §3 to §7 (small and measurable); then the minutes' own build phases from §32. Within a group, do packets in order unless a "needs" is listed. Every packet should keep `npm test` green. "New test" means add a file under `tests/` in the style of the existing ones (Node test runner, `*.test.mjs`).

Rule for the phase groups: per §32, Phase N+1 does not ship until Phase N's retention curve holds. P30 is the gate that measures it.

### Group A: site, trust, schema, SEO, conversion, analytics (§3 to §7)

| ID | Goal | Sections | Files likely touched | How to test |
|---|---|---|---|---|
| P01 | Entity clarity: Organization/WebSite/SoftwareApplication graph with `areaServed`, founder `@id`, Person with `sameAs`, and `sameAs` for every real profile; fill `FOUNDER` | §3, §35 | `scripts/seo/shell.mjs` (`ORG`), `scripts/seo/pages.mjs` (`FOUNDER`), `index.html` JSON-LD | `tests/seo.test.mjs` (add assertions: one `@id`, `areaServed`, `sameAs` count) |
| P02 | Trust and brand promise everywhere: UK-team trust line and "Checked, not generated" in the homepage footer, pricing page, app pages and Notes Studio; one sentence echoed on exam-trap, flashcard and course pages | §2, §3, §5 | `index.html`, `pricing.html`, `scripts/sync-headers.mjs`, `kit/core/site.js`, `scripts/seo/shell.mjs` | New test in `tests/seo.test.mjs`: the line appears in the footer of every hub page; run on 10 sampled pages |
| P03 | Public Verified pipeline page (countdown, 0 to target, dated) plus a per-subject Verified waitlist | §2, §3, §7 | new `verified/` page via `scripts/seo/pages.mjs`, `kit/curriculum/coverage.js`, `kit/data/waitlist.js`, `supabase/migrations/` (waitlist list name) | `tests/waitlist.test.mjs` plus new test that the page counts match `coverage.js` and never claims Verified for an unmapped course |
| P04 | Schema completeness: Flashcard Quiz on every flashcard leaf page; `educationalAlignment` only where coverage allows; Course pages state Aligned or Verified and pass the content rules; JSON-LD escapes `<` | §4 | `scripts/seo/programmatic.mjs`, `scripts/seo/shell.mjs`, `scripts/seo/coursepages.mjs` | `tests/serp-features.test.mjs` (extend: every leaf page with visible cards has a Flashcard Quiz; no `<` in script bodies) |
| P05 | Exam-trap landing pages per exam board and paper (5 to 10 traps, Quiz markup, link into courses) | §4 | `scripts/seo/` (exam-traps builder), `exam-traps/`, `kit/curriculum/specs/` | `tests/seo-audit.test.mjs` plus new fixture test that each page has 5 to 10 traps and valid Quiz JSON |
| P06 | Pricing page: "What's missing without Pro" table, exam-season upgrade copy tied to the profile exam date, brand line ("checked packs, not generated guesses"); decide the £5 first-month offer against "no blanket discounts" | §2, §5, §7 | `pricing.html`, `kit/data/billing.js`, `kit/app/main.js` | `tests/plans.test.mjs`, `tests/offer.test.mjs` (add a case: no "limited time" wording, no countdowns) |
| P07 | Contextual Pro prompt after the first pack (shows what Pro would add to that pack, using exam date, readiness, timed variant) and the named GA4 events `notes_pack_completed`, `pro_trial_started`, `subscription_upgraded` | §6, §7, §16 | `kit/app/main.js` (`deck-upgrade`), `kit/core/consent.js`, `docs/ANALYTICS.md` | `tests/welcome.test.mjs`, `tests/offer.test.mjs`; `node scripts/check-consent.cjs` for consent gating |
| P08 | Reverse trial gated by engagement (first completed pack or 2 to 3 packs), not a timer | §6, §7 | `kit/data/billing.js` (`trialFor`), `pricing.html`, `supabase/functions/billing-checkout` | `tests/billing-client.test.mjs`, `tests/billing-lifecycle.test.mjs` |
| P09 | Sign-up: email + password only (add password sign-in beside the email link) and keep name, school, board for later | §6, §16 | `kit/data/store.js`, `kit/app/welcome-view.js`, `kit/app/main.js` | `tests/drafts-signout.test.mjs`, `tests/welcome.test.mjs` (extend) |
| P10 | Progress-gated referral: free month for both after each completes 3 checked packs; keep reward off until owner approves | §5, §7 | `kit/data/referrals.js`, `supabase/migrations/20261203120000_referrals.sql` (new migration), `docs/REFERRALS.md` | `tests/referrals-db.test.mjs` |
| P11 | Source-checked badge on shared packs and a public no-sign-up "Check a flashcard" page (supported / unsupported / not in your notes) | §3, §9 | `pack.html`, `kit/notes/engine.js`, new `tools/check-a-flashcard/` via `scripts/seo/tools.mjs` | `tests/share-pack.test.mjs` plus new test of the checker on supported, unsupported and absent cases |
| P12 | Teacher "Audit a lesson" tool: paste text, nine-dimension readable report, own-criteria option | §3 | `scripts/quality-audit.mjs` (extract pure scoring), new `tools/audit-a-lesson/`, `kit/quality/constitution.js` | `tests/quality-audit.test.mjs` (extend) |
| P13 | AEO pass: answer-first 40-60 words, question H2s, 4 to 6 FAQs, stat density; monthly LLM citation log file | §5 | `scripts/seo/guides.mjs`, `scripts/seo/shell.mjs`, `docs/growth/` (new citation log) | `tests/seo-audit.test.mjs` (add word-count checks) |
| P14 | Core Web Vitals per-page report against LCP 2.5s, INP 200ms, CLS 0.1 | §5 | `kit/core/vitals.js`, `scripts/perf-check.cjs`, `docs/sql/growth-dashboard.sql` | `scripts/perf-check.cjs` run; new SQL smoke in `tests/growth-sql.test.mjs` |
| P15 | One-page brand voice guide and a copy lint (banned phrases: "Don't break your streak", "I noticed", fake urgency; generic-company test) | §3, §26 | new `docs/BRAND-VOICE.md`, new `scripts/check-copy.mjs` | New test `tests/copy.test.mjs` scanning `kit/` strings against the banned list |

### Group B: Phase 1, the wedge (§32)

| ID | Goal | Sections | Files likely touched | How to test |
|---|---|---|---|---|
| P16 | One-thing onboarding and the first card: a card registry manifest (`id`, `name`, `status`, `trigger`, `requires`, `artifact`, `shareable`) with Learn as the only active card; one question ("the one thing this week"), exam date, Today's 10-second win, no tour | §9, §16, §17 | new `kit/cards/registry.js`, `kit/app/welcome.js`, `kit/app/welcome-view.js`, `kit/app/widgets.js` | `tests/welcome.test.mjs` plus new `tests/cards-registry.test.mjs` |
| P17 | The Morning Door: at most one notification a day, copy is the routine, fires just before the usual open time, adaptive copy (consistent, away, near deadline, stable/rest), no red badge | §17 | `kit/intel/nudges.js`, `kit/intel/inbox.js`, `kit/ui/inbox.js`, `kit/core/push.js`, `supabase/functions/_shared/nudges.js` (via `npm run sync`) | `tests/nudges.test.mjs`, `tests/inbox.test.mjs` |
| P18 | Retire streaks: remove "Streak at risk" nudges, streak counts and loss framing; show Momentum and mastery progress instead | §17, §19, §35 | `kit/game/engine.js`, `kit/app/widgets.js`, `kit/app/notify-views.js`, `kit/game/dots-view.js`, `kit/game/share-card.js`, `docs/GAMIFICATION.md` | `tests/game.test.mjs`, `tests/dots.test.mjs`, `tests/habits.test.mjs`; new test that no UI string contains "streak" |
| P19 | Restart button, Return Loop (30+ days) and Re-entry Ramp with personal Recovery Curve | §25, §29 | `kit/intel/autopilot.js`, `kit/game/quests.js`, `kit/app/main.js` | `tests/intel.test.mjs`, new `tests/reentry.test.mjs` |
| P20 | Haptic language: restart, props, wind-down and puzzle moments; three-beat completion; profiles Soft, Crisp, Warm, Silent | §23, §24 | `kit/core/haptics.js`, `kit/ui/feel.js`, `kit/core/access-panel.js` | `tests/tactile.test.mjs`, new `tests/haptics.test.mjs` |
| P21 | Silent evidence capture: a wallet evidence record built from the ledger on every completed session (topic, accuracy, time, difficulty, evidence class), no save button, no pop-up, with a small event bus | §14, §32 | new `kit/wallet/evidence.js`, `kit/intel/ledger.js`, `kit/learning/evidence-class.js`, `supabase/migrations/` (new table with RLS) | `tests/ledger.test.mjs`, `tests/evidence-class.test.mjs`, new `tests/wallet-evidence.test.mjs` |

### Group C: Phase 2, the proof (§32)

| ID | Goal | Sections | Files likely touched | How to test |
|---|---|---|---|---|
| P22 | Living Competency Profile (private, exportable, trajectory) with Evidence Grade (Assessment, Project, Industry Partner, Self-reported) | §14 | new `kit/wallet/profile.js`, `kit/wallet/grade.js`, `kit/learning/evidence-class.js` | New `tests/wallet-profile.test.mjs` |
| P23 | One-click Proof export and plain-English employer verification page (link, QR, one-page capability snapshot, no login wall, works offline) | §14 | new `verify/` page, `kit/core/qr.js`, `kit/game/share-card.js`, `sw.js` | New `tests/wallet-verify.test.mjs`; `tests/offline.test.mjs` |
| P24 | Issue Open Badges 3.0 / W3C VC credentials with signatures verifiable without the issuer | §14 | new `kit/wallet/credential.js`, `supabase/functions/` (signing), `docs/` spec | New test with signed fixtures; tamper test |
| P25 | Verifier Trust Signal: verify the verifier, show who it is shared with and when approved | §14 | new `kit/wallet/verifier.js`, `verify/` page | New test of the holder-approval flow |
| P26 | Portability Bridge: ingest W3C VC, Open Badges 3.0 and Gradify-native into one profile | §14, §31 | `kit/wallet/bring.js` on `kit/wallet/formats.js`, `#/bring` (built) | `tests/bring.test.mjs`, sample files per format |
| P27 | Past Self Engine, Personal Bests with previous best, Proof of Growth snapshot and Cognitive Baseline trajectory | §14, §19 | new `kit/game/past-self.js`, `kit/intel/memory.js`, `kit/game/share-card.js` | `tests/game.test.mjs`, new `tests/past-self.test.mjs` |
| P28 | Compass: one Sunday sentence from the user's own data, Compass Memory, Direction question, Mirror one-liner and one-word Weather Report | §19, §25, §29 | new `kit/intel/compass.js`, `kit/game/dots.js` (mood tracker), `kit/app/widgets.js` | `tests/intel.test.mjs`, new `tests/compass.test.mjs` (never "I noticed", never comparative) |
| P29 | Canvas and Session Sapling: private Tree/Forest as the Canvas; a sapling that pauses, never dies | §25 | `kit/lifeos/tree.js`, `kit/lifeos/island3d.js`, `kit/lifeos/mine.js` | `tests/lifeos.test.mjs` |
| P30 | Phase gate: retention report (D1, D7, D30, weekly active learners) so Phase N+1 only ships when Phase N holds | §32 | `docs/sql/growth-dashboard.sql`, `scripts/growth/report.mjs` | `tests/growth-sql.test.mjs` |

### Group D: Phase 3, support cards (§32)

| ID | Goal | Sections | Files likely touched | How to test |
|---|---|---|---|---|
| P31 | Card selector and Primary Card Stack: thin UI over the registry, five states, swipe up for the stack, deadline-only badges, second card earned after 5 sessions | §16, §23, §24 | `kit/cards/registry.js`, `kit/app/app-nav.js`, `kit/app/main.js` | New `tests/cards-selector.test.mjs` (state machine); `tests/app-nav.test.mjs` |
| P32 | Wellbeing card: contextual audio (pre-exam, post-session, sleep), soundscape presets per card, Wind Down, Tomorrow Preview, Reset button | §20, §24, §25, §29 | `kit/game/tactile.js`, `kit/app/session-views.js`, `kit/cards/registry.js` | `tests/tactile.test.mjs` (extend) |
| P33 | Fitness linked to study: pre-exam recovery micro-interventions triggered by study load and exam proximity | §10 | `kit/sport/recommend.js`, `kit/sport/body-intel.js`, `kit/intel/model.js` | `tests/body.test.mjs` (extend) |
| P34 | Life Admin private view: life-event checklists, 90-day window only, estimated time, cost of missing, overload signal, completed tasks vanish | §13 | new `kit/cards/life-admin.js`, `kit/app/main.js`, `supabase/migrations/` | New `tests/life-admin.test.mjs` |
| P35 | Life Admin shared view: shareable tasks, claim, household snapshot with QR | §13 | `kit/cards/life-admin.js`, `kit/core/qr.js`, `supabase/migrations/` (RLS) | New DB test in the style of `tests/dots-social-db.test.mjs` |
| P36 | Starter Board: pre-toggled zero-thought habits with XP, contextual suggestions after a week, "stop suggesting" | §26 | `kit/game/habits.js`, `kit/game/kind.js` | `tests/habits.test.mjs` |

### Group E: Phase 4, obligations (§32)

| ID | Goal | Sections | Files likely touched | How to test |
|---|---|---|---|---|
| P37 | Qualifications card: record of earned qualifications, UCAS points, certificate expiry and deadlines | §10, §11 | `kit/app/academic-views.js`, `kit/data/academic.js`, `kit/curriculum/` | `tests/academic.test.mjs` |
| P38 | Institution foundations: Card Template, per-card ACL, admin sees only name, card, status, timestamp; web-only admin MVP | §12 | new `admin/`, `supabase/migrations/` (templates, assignments, RLS) | New DB test proving the admin cannot read any other card |
| P39 | Assign, accept (tagged "Work"), complete, artifact to admin dashboard; record stays after leaving | §12, §11 | `admin/`, `kit/cards/registry.js`, `kit/wallet/` | New end-to-end test with two accounts |
| P40 | Career card: AI Interview Mirror and evidence-based story drafts from wallet data | §10, §14 | `supabase/functions/course-tutor` (new mode), `kit/assess/tutor.js`, `kit/wallet/` | `tests/tutor-modes.test.mjs` (extend) |

### Group F: Phase 5, surfaces (§32)

| ID | Goal | Sections | Files likely touched | How to test |
|---|---|---|---|---|
| P41 | Props redesign: effort-weighted tags, hidden counts, fade after 48 hours, no "most props" | §20 | `kit/game/stream.js`, `kit/app/stream.js`, `supabase/migrations/` | `tests/dots-social-db.test.mjs` |
| P42 | Remove individual leaderboards; collective Circles (5 to 10, shared bar, dissolve at goal); review duels | §18, §19, §20 | `kit/app/community.js`, `kit/lifeos/community.js`, `kit/game/rivals.js`, `supabase/migrations/20261119120000_community_and_more_tools.sql` | `tests/community-db.test.mjs`, `tests/rivals.test.mjs` |
| P43 | Visibility spectrum (Anonymous default, Private, Selective, Public), social toggle, Masks, solo-mode onboarding, Give a Habit | §18, §20, §24 | `kit/game/dots-social.js`, `kit/ui/prefs.js`, `kit/app/main.js` | `tests/dots-social-db.test.mjs` |
| P44 | Gradify ID: 24-hour rotating tokens, QR and link, mutual consent, rate limit, not searchable | §22 | `kit/core/qr.js`, `kit/app/community.js`, `supabase/migrations/` | New DB test of expiry, consent and rate limit |
| P45 | Swipe feed v1: swipe review mode for the user's own checked packs with a self-test, stop at 10 or 5 minutes, saves not likes; then GradifyLearn deep-dive chain | §21 | `kit/lifeos/study.js` (pattern), `kit/app/main.js`, `kit/learning/srs.js` | New `tests/swipe-feed.test.mjs` (stop point, evidence per swipe) |
| P46 | Forums read-only for new users, Common Room, Shield one-tap hide, Verified Contributor from save rate | §20 | `kit/app/community.js`, `kit/app/library-views.js`, `supabase/migrations/` | `tests/library-db.test.mjs`, `tests/community-db.test.mjs` |
| P47 | Vision boards: private, per card, screenshot import, static collage share, no Pinterest embed | §20 | `kit/data/organise.js` (pattern), new `kit/cards/vision.js` | New test of privacy default |
| P48 | Photo feed (connections only) and Proof of Day (optional photo plus required artifact, auto caption, fades) | §20, §22 | `kit/app/stream.js`, `kit/game/stream.js`, `kit/game/dots-social.js` | `tests/dots-social-db.test.mjs` |

### Group G: Phase 6, intelligence (§32)

| ID | Goal | Sections | Files likely touched | How to test |
|---|---|---|---|---|
| P49 | Quiet Insight Engine (one weekly aha), Week in Review with the Compass line, Pattern Mirror, Surprise Insight; hide "why" by default | §18, §19, §25, §29 | `kit/intel/ask.js`, `kit/game/rhythm.js`, `kit/app/intel-views.js` | `tests/intel.test.mjs`, `tests/rhythm.test.mjs` |
| P50 | Seasons and Fallows, Season Calendar, Season Story, Soundtrack, Fade System, Gift a Season | §19, §25, §29 | new `kit/game/seasons.js`, `kit/game/story-more.js`, `kit/intel/autopilot.js` | New `tests/seasons.test.mjs`; `tests/story-more.test.mjs` |
| P51 | Calibration session, No-Estimation Engine (1.3x new, 0.8x review), Adaptive Pace bands, "never" replan rules and the three planner controls | §16, §27, §29 | `kit/intel/calibrate.js`, `kit/learning/pace.js`, `kit/intel/schedule.js` | `tests/calibrate.test.mjs`, `tests/study-planner.test.mjs` |
| P52 | Calendar: live Google/Outlook sync option, and institution deadline ingestion with one-tap confirm | §12, §27 | `kit/intel/ical.js`, `kit/intel/calsync.js`, `supabase/functions/calendar-sync` | `tests/ical.test.mjs` |
| P53 | Task auto-fill from the title (intent, date, duration, card routing, prep action) and context-aware reminders (saved home location, weather source) | §8, §28 | `kit/intel/nlp.js`, `kit/app/calendar-view.js`, new `kit/intel/context.js` | `tests/nlp.test.mjs` |
| P54 | State Detection, Load Balance, Time Debt, Friction Detector, Unblock Engine, Cross-Card Synthesis and Load and Recovery thresholds | §10, §27, §29 | new `kit/intel/state.js`, `kit/game/kind.js`, `kit/intel/priority.js` | New `tests/state.test.mjs` (never move time between cards without asking) |
| P55 | The Chapter: rename the year review, no rankings, headline sentence, PBs, Proof of Growth, Chapter Card with optional ID QR | §22 | `kit/game/dots.js`, `kit/game/share-card.js`, `kit/game/dots-view.js` | `tests/dots.test.mjs` |
| P56 | Studio: soft mode, notification sounds, free app icons, widget slots per card, seasonal packs, Share Setup and Remix | §24 | `kit/app/widgets.js`, `kit/game/app-icons.js`, `kit/styles/base.css`, `docs/THEMES.md` | `tests/widgets.test.mjs`, `tests/theme.test.mjs` |
| P57 | Companion: tired when overloaded, calm when consistent, never dies, one-line insight on tap | §25 | new `kit/game/companion.js`, `kit/app/widgets.js` | New `tests/companion.test.mjs` (never guilt, never dies) |
| P58 | Delight pack: First Minute, Wildcard, Daily and Remix Puzzle, Alter Ego, Pin, Snapshot, Doodle, Brain Dump to tasks, One Win, Quiet Mode, Voice Note transcript on device, 2 to 5 minute checked reads | §25 | `kit/game/voice.js`, `kit/game/lifeos.js`, `kit/app/widgets.js` | New `tests/delight.test.mjs` |
| P59 | Voice and humour copy pass using the voice guide (example lines, Temporal Empathy, rain and rest copy) | §26, §29 | `kit/app/`, `kit/intel/`, `kit/game/` strings | New `tests/copy.test.mjs` (from P15) |

### Group H: deferred (no packet yet, or later)

| ID | Goal | Sections | Files likely touched | How to test |
|---|---|---|---|---|
| P60 | Practical-skill evidence type: video, project or peer-checklist assessment that issues a credential; no event organising | §15 | `kit/tools/projects.js`, `kit/wallet/` | New test that the evidence is graded "Project" |

Not packets (do not build yet, or not buildable in code): Reverse Verification (employer profiles), Financial Literacy and Compliance beyond P38 to P39, Local Skills Exchange events, planner and binder, tablet, Device-as-a-Service, Skills Bootcamp Bridge, DVS orchestration, Wikidata, Knowledge Panel, press and op-ed, App Store listing and the OS widget, Search Console CTR work, blanket localisation. Hardware is last (§30).

---

## Rules from the minutes

Every decision and design rule that constrains the code. Code that breaks one should be changed or flagged. "Current code conflicts" is noted where the repo already breaks a rule.

| # | Rule | § | Current code |
|---|---|---|---|
| R01 | Win with the wedge (checked flashcards from your notes); earn each card one at a time, Revolut-style | 8, 9, 32 | Learn only; fine |
| R02 | Do not market it as "all the best apps combined"; the super-app is the architecture, never the marketing | 9, 16, 34 | Check homepage copy (P02) |
| R03 | Do not say "modular" to users; say "One app that adapts to what you're working on" | 9 | Fine |
| R04 | Money and socials are last priority; no custody of money, no banking | 8, 9, 10 | Social stream already exists |
| R05 | Build order: spine first, Learn first, Career only after 100+ weekly active users have completed a pack, Fitness after the second-card pattern works | 9 | Not started |
| R06 | Every new card must pass: uses data we already have, has a natural trigger, produces a shareable artifact | 10, 33 | n/a |
| R07 | Study rooms and virtual study spaces are not built (no real-time AV) | 10 | Study-train clock and live status exist; keep lightweight |
| R08 | Never serve no one: cards are earned or assigned, never just shown; data boundaries per card, not per account | 11, 33 | n/a |
| R09 | The institution is a guest in the user's wallet; the admin sees only name, card, status and timestamp; the user controls what is shared, permanently | 12 | Not built |
| R10 | Credentials are cryptographically verifiable and format-agnostic (W3C VC, Open Badges 3.0); never a proprietary format; avoid blockchain | 14 | Not built |
| R11 | The wallet is a mirror, not a reward: no "save to wallet" button and no congratulations pop-up | 14 | Not built |
| R12 | Show how every credential was proven (Evidence Grade); verify the verifier | 14 | Not built |
| R13 | Never localise away the core: verification first, "checked, not guessed", the card-earning sequence | 14, 31 | n/a |
| R14 | UK wallet first, prove with real employers, then widen formats, then expand cards geographically | 14, 31 | n/a |
| R15 | Gradify verifies the skill, not the person or the event; meet-ups are user-organised and user-liable | 15 | n/a |
| R16 | Onboarding: one screen, one decision; the card button is a destination, not a tutorial | 16 | Welcome has several screens |
| R17 | Sign-up is email + password only; collect name, school and board later | 6, 16 | Email link and Google (P09) |
| R18 | Gradify is a daily-open app, not a transition-only app (Transition Engine overruled) | 8, 17 | Fine |
| R19 | No backlog, ever; one thing at a time; Life Admin shows only the next 90 days and no date means it does not appear | 13, 17, 33 | Today board shows many widgets |
| R20 | No streaks, no loss framing, no social-obligation or comparison notifications; use Momentum and mastery progress | 17, 19, 33, 35 | Code conflicts (`kit/intel/nudges.js`, `kit/intel/inbox.js`, `kit/game/engine.js`); P17, P18 |
| R21 | At most one push a day; the notification is the routine, not a nag; ignoring it costs nothing (no red badge, no "you missed a day") | 17 | Cap is 2 (P17) |
| R22 | Wallet is the archive, not the destination | 17, 33 | Not built |
| R23 | Do not optimise for engagement at the expense of wellbeing; the app may tell you to rest; subtraction test on every feature | 17, 33 | Partial |
| R24 | Earned, variable rewards only, never slot-machine random | 17 | Fine |
| R25 | Private by default; share per post or by rule | 18 | Done for dots |
| R26 | No comparative metrics: no leaderboards, no "top 20%", individual leaderboards permanently disabled even on request; opt-in collective only | 18, 19, 33 | Code conflicts (`kit/app/community.js`, `kit/lifeos/community.js`); P42 |
| R27 | Props arrive silently, are effort-weighted, fade after 48 hours, never accumulate, no "most props", no public "X gave props to Y" | 18, 20 | Code conflicts (counts shown); P41 |
| R28 | Solo mode is the default; social features sit behind a toggle; anonymous mode is framed as premium | 18 | Partial; P43 |
| R29 | Compare to yourself first, others only by choice | 8, 19, 33 | Partial |
| R30 | Social surfaces are optional, anchored to a card, never the price of admission; the feed tab appears only after the first connection | 20 | Partial |
| R31 | Photo feed: explicit connections only, no algorithmic discovery, no "suggested for you" | 20 | n/a |
| R32 | Forums: read-only for new users, visible moderation, no likes, upvotes or karma, only a private "helpful" tag | 20 | n/a |
| R33 | Circles are 5 to 10 anonymous members, shared bar only, and dissolve when the goal is met | 20 | Groups have leaderboards |
| R34 | Vision boards are private by default; do not embed Pinterest | 20 | n/a |
| R35 | Verified Contributor is earned by peer save rate and accuracy, not followers; no creator economy | 20 | n/a |
| R36 | Shield is one tap with no form; hides at once and flags moderation silently | 20 | n/a |
| R37 | Give a Habit carries no referral bonus and never shares streak data | 20, 35 | n/a |
| R38 | Swipe feed: no public like counts (saves only), a mandatory micro-action under 5 seconds, a stop point (default 10 items or 5 minutes), similar-level priority, no watch-time optimisation | 21 | n/a |
| R39 | Short-video content is cut from existing verified lessons, not newly generated | 21 | n/a |
| R40 | Gradify ID is a door, not a window: never contains real name, photo, email, location, accuracy or wallet data; mutual consent; rotating tokens; not searchable | 22 | Friend code only |
| R41 | The year review is called "The Chapter", not "Wrapped"; no rankings, no "top X%", no superficial praise | 22 | Called "Year in Dots" |
| R42 | Proof of Day: no "morning routine" framing, no templates, no aesthetic filters, close network only, no "post every day", props not likes; the post fades, the wallet keeps the record | 22 | n/a |
| R43 | The Primary Card Stack is the navigation: no tab bar, no hamburger menu | 23 | Code conflicts (sidebar); P31 |
| R44 | Haptic profiles change intensity, never patterns; the three-beat completion is the signature | 23 | Partial; P20 |
| R45 | All app icon styles and themes are free; cosmetics are never paywalled; no blanket discounts | 7, 24 | Icons are milestone-unlocked; P56 |
| R46 | Customisation is private: Share Setup shows no name, photo or wallet data; no "most remixed" ranking | 24 | n/a |
| R47 | Widget Garden shows no streak count, no red badge, no "you haven't opened the app" text | 24 | n/a |
| R48 | Nothing ever dies: sapling pauses, companion tires, neither guilt-trips | 25 | n/a |
| R49 | Wind Down does not track sleep or ask the user to log anything | 25 | n/a |
| R50 | Restart after any gap: past effort is not contingent on future consistency | 25, 33 | Partial; P19 |
| R51 | Voice: the co-conspirator; self-irony never guilt; humour is permission; if any other app could have written the line, rewrite it | 26 | Not enforced; P15 |
| R52 | Starter Board habits are pre-loaded and pre-toggled on; the user never has to invent a habit; small things count (making the bed gets XP) | 8, 26, 33 | Not built; P36 |
| R53 | "Told" always beats "noticed": the user's word wins, no exceptions | 27 | Partial |
| R54 | Never say "I noticed" and never state an inference as fact about the user; the app just does it | 27, 29, 35 | Check copy; P15 |
| R55 | Replan never: move time between cards without telling the user, raise the load without asking, or change a user-set exam date (only the institution can) | 27 | Partial; P51 |
| R56 | The only planner controls are "Not today", "Change this" and "Don't schedule before X"; no planner settings page | 27 | An intelligence controls panel exists |
| R57 | Creep boundary: only in-app data plus what the user explicitly connects; no location tracking or listening; no live GPS | 27, 28 | Calendar by file only; fine |
| R58 | Intelligence principles: observe silently, adjust quietly, offer never impose, remember never use against the user, assume the design is wrong, not the user | 29 | Partial |
| R59 | Hide internal scores (Impact Score, Knowledge Graph, Rhythm Map as charts); show "why" only on tap | 29 | "Why" is shown by default |
| R60 | The app sides with the user against its own engagement metrics (Fade System, Minimum Effective Dose) | 29 | Not built |
| R61 | Hardware comes last: planner and binder first; Device Layer only after Phase 1 to 3 retention is proven and employer verification is live | 30, 32 | n/a |
| R62 | Phase N+1 does not ship until Phase N's retention curve holds; Layer 1 must work perfectly alone | 32 | P30 |
| R63 | Consent Mode defaults to denied before any tag fires (GDPR consent per distinct purpose) | 6, 9 | Done; keep |
| R64 | No fake urgency; the honest Verified roadmap does the urgency job | 7 | £5 offer to review (P06) |
| R65 | One brand promise, "Checked, not generated" / "we check, we don't guess", worded the same everywhere; pick one thing Gradify is known for | 3 | Partial; P02 |
| R66 | Shared packs carry the "Source-checked" badge only when the checker has actually checked them | 3, 9 | Pack page says unchecked |
| R67 | Use the "Aligned" and "Verified" labels honestly; Verified only when mapped outcome by outcome; never claim exam-board coverage without evidence | 1, 4 | Enforced by `kit/curriculum/coverage.js` |
| R68 | The minutes' statistics and market figures are unchecked; verify before using externally | header | n/a |
| R69 | Zero Trust security posture (MFA, continuous authorisation, micro-segmentation, strong encryption) is table stakes, not a marketing line | 9 | RLS yes, MFA no |
| R70 | Private trackers (mood, period, did I cry) never count toward any score or share card | 25 | Done in `kit/game/dots.js` |
