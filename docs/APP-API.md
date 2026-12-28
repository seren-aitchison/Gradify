# Gradify content API (for the native apps)

The iPhone, iPad and Mac apps read the same courses as the website, so a new subject or lesson needs no app update.

| What | Where | Changes when |
|---|---|---|
| Catalogue: every course, its site, status, accent, page and lesson counts | `https://getgradify.com/kit/api/v1/catalogue.json` | a course is added or its syllabus changes |
| A course: schools, modules and lessons (id, title, module), which schools are written, tracks, paths, mock exams, difficulty level names, the course notice | `…/kit/api/v1/courses/<slug>.json` | its syllabus or config changes |
| Labs: each course's interactive labs (id, title, kind, description, what it simplifies, number of challenges, the lessons it serves) and a `url` that opens the lab on its own | `interactives` in `…/kit/api/v1/courses/<slug>.json` | a lab is added or linked to more lessons |
| Lesson text, check questions, flashcards, worked examples, sources | the course's notes files: `notes` in the course file, e.g. `/kit/courses/maths/notes/u07.js` | a lesson is written or edited |
| 3D glass icons: a site's ~50 symbols, each `{ n: name, t: [tags], d: "<svg body>" }` (24×24, stroked, Lucide, ISC licence), in the order that decides ties | `…/kit/api/v1/icons/<site>.json`, where `<site>` is the site's first word in lower case (`MedGradify` → `medgradify`); `gradify.json` is LifeOS's own set | the icon sets are rebuilt (`scripts/build-icons.mjs`) |

- **Generated, not hand-written:** `node scripts/build-api.mjs` writes `kit/api/v1/` from `kit/courses/*/course.js`. CI fails if it's out of date, and `tests/api.test.mjs` checks every course has a page, a syllabus and a notes file for each written unit.
- **Notes files** are ES modules whose default export is one template literal in the format in `kit/course/notes.js`. Read them as text, never run them: `kit/assess/canon.js` shows how (cut out the literal, decode its escapes, split lessons at `## Title`, read the tagged lines). The Swift client does the same.
- **Picking an icon:** the symbol for a lesson, card or topic is chosen by `pickIcon` in `kit/core/glass-icons.js` (the Swift port is `GlassIcons.pick`, tested against it): words in the title against each symbol's name and tags, else a stable choice by an FNV-1a hash of the text.
- **Versioning:** `api` is 1. Fields are only added within a version; a breaking change gets `/v2/` alongside `/v1/`.
- **Accounts and progress** come from Supabase, as on the website (`docs/SETUP.md`, `supabase/migrations/`): `course_progress` holds a course's progress object, `assessment_attempts` one row per answer, with the evidence classes in `kit/learning/evidence-class.js`. Until the project is connected, apps keep progress on the device, as the website does.

## Labs in lessons

A lesson's notes place a lab with a line `IX: <id>` at the point it's taught (the app's parser already reads it as an activity block). Look the id up in the course's `interactives` and show it by opening its `url` in a web view (`WKWebView` on Apple platforms): the URL is the course page at `#/practice/<id>`, which shows that one lab, works at phone width and needs no sign-in. Challenges completed in the web view count on the website's progress on that device; recording them in the app's own progress waits for accounts. An unknown id is skipped, never a crash. Added 9 November 2026 as an additive v1 field.

## Gradify AI (tutor and study packs)

The website and the apps call the same two Supabase Edge Functions with the learner's Supabase access token, so a
learner's allowance, history and spend are one account-wide ledger: a use on iPhone counts on the website and the
other way round. Never call Claude from an app and never ship an Anthropic key: only these functions hold it.

```
POST {SUPABASE_URL}/functions/v1/course-tutor     Authorization: Bearer <access token>, apikey: <publishable key>
POST {SUPABASE_URL}/functions/v1/study-pack
```

Request bodies are documented at the top of each function (`supabase/functions/course-tutor/index.ts`,
`supabase/functions/study-pack/index.ts`). Two additions matter to clients:

- **`conversationId`** (a UUID) on `socratic`, `examiner` and `roleplay` turns. Make one per conversation and send it
  with every turn: the turns then share one use of the learner's tutor allowance (up to 20 turns on Gradify Pro, 30 on Ultra,
  within a day). Without it every turn counts as a new conversation.
- **Saved packs.** Reopen a deck from the learner's `packs` rows (row-level security returns only theirs); never ask
  `study-pack` again for the same deck. Sending exactly the same notes again returns a copy of the saved pack with
  `reused: true`, free.

**Study tools.** `POST {SUPABASE_URL}/functions/v1/study-tools` with `{ mode: "summarise" | "predict" | "exam" | "podcast" | "rewrite" | "gaps", text, ...options }` (options are listed at the top of `supabase/functions/study-tools/index.ts`) returns `{ result, model, usage }`. The result shapes are `SCHEMAS` in `supabase/functions/_shared/tools.js`; `clean()` there guarantees bounded, typed results, so a client can render them without defending against malformed output. All six count against one `tools` allowance. Refusals are the same as above.

Every successful reply carries the learner's position:

```json
{ "...": "the mode's fields", "usage": { "requestId": 1234, "feature": "tutor", "plan": "plus", "used": 3, "allowance": 25, "resetsAt": "2026-12-01T00:00:00Z", "counted": true } }
```

`cached: true` means the answer came from the response cache (no use was taken). A refusal has an HTTP status and:

```json
{ "error": "You've used your 5 free AI tutor conversations this month. They reset on 1 December. Gradify Pro has many more.",
  "reason": "allowance", "feature": "tutor", "plan": "plus", "used": 25, "allowance": 25, "resetsAt": "2026-12-01T00:00:00Z", "upgrade": true }
```

| `reason` | Status | Meaning | What the app should do |
|---|---|---|---|
| `signed_out` | 401 | no or expired token | refresh the session once, then ask the learner to sign in |
| `ai_off` | 503 | Gradify AI isn't switched on (or not for this learner yet) | hide or disable AI features |
| `plan_required` | 403 | not on a paid plan | show `error`; offer the plans (in the apps, through in-app purchase) |
| `consent_required` | 403 | the learner hasn't agreed to the current AI terms | show them (words in `kit/data/ai-access.js`), call `grant_ai_consent(p_version, p_age_band)` with `'13-17'` or `'18+'` (ask, with nothing preselected; under 13s can't use Gradify AI), send the request again |
| `not_in_plan` | 403 | this plan doesn't have the feature | show `error`; if `upgrade`, offer Ultra |
| `allowance` | 429 | this feature's monthly allowance is used | show `error`; if `upgrade`, offer Gradify Ultra |
| `conversation_long` | 429 | the conversation reached its turn limit | offer to start a new conversation |
| `fair_use` | 429 | this request's worst-case cost doesn't fit what's left of the learner's fair-use limit (they may be just under it) | show `error` (says a shorter request may fit, and when it resets). `resetsAt` is when the learner's allowances renew |
| `rate` | 429 | too many requests in a minute or an hour | ask the learner to wait a minute |
| `busy`, `budget` | 503 | Gradify AI is paused or overloaded for everyone | show `error`, try later |
| (none) | 4xx/5xx | the request itself failed (too long, Claude unavailable) | show `error`; the use was given back |

**Required in any native screen:** ask for consent before the first AI request, and let the learner report an answer
(`submit_ai_feedback(p_usage, p_kind, p_reason, p_comment, p_excerpt)`, with `usage.requestId`; `p_kind` is `helpful`,
`not_helpful` or `report`). `my_ai_access()` gives `{ plan, entitled, enabled, consented, consent_version }`.

Show `error` as written: it is plain English for learners. To show allowances before a request, call the
`my_ai_allowance` database function (`POST {SUPABASE_URL}/rest/v1/rpc/my_ai_allowance`, learner's token): one row per
feature with `feature, plan, used, allowance, period_end, enabled`. Allowances are monthly on both paid plans, on the monthly anniversary of the billing period,
and so does the fair-use cap. Free has none.

## POST /functions/v1/explain-back

Explain it back (docs/EXPLAIN-IT-BACK.md). Ultra only. Body: `{ reference: { topic, points[], terms[], pitfalls[] }, said }` (text only). Reply: `{ result: { points[], misconceptions[], missingTerms[], covered, partly, of, feedback, nextStep, cards[], proposedOnly }, usage }`. Off by default: `503 { reason: "feature_off" }` until `GRADIFY_EXPLAIN_BACK` is `on`. Writes nothing. Refusals are the usual `{ error, reason, ... }`.

## POST /functions/v1/photo-mark

Photo marking (docs/PHOTO-MARKING.md). Body: `{ question, scheme, subject?, level?, images: [{ data, type }], answerText? }`, up to 3 JPEG/PNG/WebP photos. Reply: `{ result: { legible, awarded, outOf, points[], transcription, feedback, nextStep, concerns, provisional }, model, usage }`. Off by default: `503 { reason: "feature_off" }` until the server secret `GRADIFY_PHOTO_MARK` is `on`. Needs Gradify Pro or Ultra and the learner's consent, like every AI request. Counts as one AI tutor use. Refusals are the usual `{ error, reason, ... }`.
