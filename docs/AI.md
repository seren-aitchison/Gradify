# Gradify AI: owner runbook

Gradify AI is the AI tutor (`course-tutor`) and AI study packs (`study-pack`), both Supabase Edge Functions that call
Claude with a server-side Anthropic key. **It is off for every account.** The controls and both functions have been live since 10 November 2026 and refuse every request (`ai_off`) until it's switched on. This page is how it's controlled, watched and switched on.
Costs: `docs/AI-COSTS.md`. The app contract: `docs/APP-API.md` (Gradify AI).

## Status: paused by the owner (10 November 2026)

Gradify AI is on hold while the core app is finished. Everything stays as deployed: the controls, the allowances and
caps, and both functions, which refuse every request (`ai_off`). There is no Anthropic key, no API credit and no
testers or owners yet, so nothing can cost money. Pro checkout stays closed.

The model choice (`ai_feature_models`: Opus 5.5 for tutoring and explanations, Sonnet 5.5 for packs and quizzes) is a
starting proposal, not a decision. Before launch, compare both models on identical notes (`node scripts/eval-notes.mjs
--compare --long`) for accuracy and invented content, explanation quality, coverage of the important material,
speed and real cost per request, then pick the combination.

Two separate layers of spending control:

| Where | Control | Recommended |
|---|---|---|
| Anthropic Console | Auto-reload of prepaid credits | **Off** |
| Anthropic Console | Organisation / workspace spend limit | a strict monthly cap, in a separate "Gradify production" workspace |
| Gradify (`ai_settings`) | Budgets for everyone together | £50 a month, £5 a day (set now) |
| Gradify (`ai_limits`) | Allowance per learner | Free none, Pro 25 / 15 / 3 / 5, Ultra 60 / 40 / 8 / 12 a month (migration `20270101090000`) |
| Gradify (`ai_plan_caps`) | Fair-use cap per learner | Pro £3.50, Ultra £7.50 a month (migration `20270101090000`) |

The Gradify caps are per learner (1,000 Pro learners each have their own £5), so the overall budget and the Anthropic
workspace cap are what bound the total.

## Gradify AI study tools (added 31 December 2026)

Six more modes, in one function (`supabase/functions/study-tools`), for the things students expect from an all-in-one AI study app. All answer only from what the learner sends:

| Mode | What it does | Screen |
|---|---|---|
| `summarise` | A lecture's live transcript, a video transcript, an article or a document becomes notes, key terms and questions to check yourself | `#/ai/summarise` (can record a lecture with the browser's speech recognition) |
| `predict` | Syllabus, past papers, slides or notes plus an exam date become likely topics with weights and a week-by-week plan (exportable as a calendar) | `#/ai/predict` |
| `exam` | Notes become a practice test with a mark scheme; multiple choice is marked instantly, written answers are self-marked against the scheme; printable | `#/ai/exam` |
| `podcast` | Notes become a two-voice script, read aloud by the browser's voices | `#/ai/podcast` |
| `rewrite` | Notes simplified, expanded, shortened, fixed or restructured, without changing the facts | `#/ai/rewrite` |
| `gaps` | Notes checked against a syllabus: what's covered, thin or missing, and what to do next | `#/ai/gaps` |

Free to the learner, with no Claude call and no allowance: the **voice quiz** (`#/ai/voice`, flashcards read aloud, answers heard and marked by key words) and lecture recording. They use the browser's own speech tools.

**Allowance and model.** All six share one new allowance, `tools` (now Pro 10, Ultra 30 a month; the migration `20261231120001_study_tools.sql` adds it, and `kit/data/billing.js` and `pricing.html` show it), on Sonnet 5.5 (`ai_feature_models`). Both are proposals like the others: change them row by row, and change `AI_ALLOWANCES` in the same go (a test compares them). A request is claimed, capped, rate-limited and settled exactly like a study pack; the plan's `pack_chars` caps how much material one request may carry.

**Switching it on** (nothing is deployed or live until you do all of this; today every request is refused with `ai_off`, the app says so, and nothing else changes):

1. Apply the migration (`npm run supabase:admin -- migrate <project ref>`, or paste it into the SQL editor).
2. Deploy the function once with the Supabase CLI (`supabase functions deploy study-tools`); later changes can use `scripts/deploy-functions.mjs study-tools`.
3. `supabase secrets set ANTHROPIC_API_KEY=...` (shared with the other functions), then switch Gradify AI on as described above.
4. Run it on your own material first (add yourself to `ai_testers`), and read the answers for invented content before opening it to anyone. The exam predictor in particular is an estimate from the material's emphasis, never a promise of what will be asked; its answer says so and Gradify's pages must never describe it as more.

Tests: `node --test tests/study-tools.test.mjs` (prompts, answer cleaning, marking, voice marking and the allowance in a real PostgreSQL; no Claude call is made).

## Who gets Gradify AI (migration `20270101090000_ai_paid_only.sql`)

Plan ids: `plus` is sold as Gradify Pro, `pro` as Gradify Ultra. Read this before changing anything by plan.

- `ai_plan(user)` is the only answer: a paid-up subscription (active, trialing, or up to 3 days past due), else a
  tester's `ai_testers.plan`, else `free`. The free reverse trial never counts. `free` is refused `plan_required`.
- **To test without paying:** `update public.ai_testers set plan = 'pro' where user_id = '<id>';`. A tester with no plan
  and no subscription is refused.
- **Consent:** refused `consent_required` until the learner agrees to `ai_settings.consent_version`. To ask everyone
  again, change the words in `kit/data/ai-access.js` and `privacy.html#ai`, and raise both version numbers together.
- **Reports:** `select public.ai_admin_feedback();` as an owner (`ai_admins`), or the `ai_feedback` table. Set `status`
  to `reviewed` or `closed`. Nothing emails you: look.
- **A new feature** is rows: `ai_features`, `ai_modes`, `ai_limits` (and `FEATURE_OF` in `_shared/ai.js`, which a test
  compares). A feature only Ultra has gets a `pro` limit and none for `plus`.
- **A plan's own model:** `insert into public.ai_plan_models (feature, plan, model) values ('tutor', 'plus', '…');`
- **Recording-to-text** needs the plan and consent too, and stops at `ai_plan_caps.audio_minutes` a month. Its cost is
  OpenAI's, is worked out from `ai_settings.audio_pence_per_minute` (0.474, from $0.006), and counts towards the same
  fair-use cap and budgets. The function measures each piece's length itself. **OpenAI marks `whisper-1` deprecated**:
  a third-party report says it stops on 26 February 2027 (not confirmed). Check, and set `TRANSCRIBE_MODEL`.

**Release order:** run the migration, then deploy the functions (`course-tutor`, `study-pack`, `study-tools`,
`transcribe`, `billing-checkout`, `billing-webhook`), then merge the site.

## How a request is controlled

Every request goes through one locked step in the database, `ai_claim_for`, before Claude is called:

1. **On?** `ai_settings.enabled`, or the learner is in `ai_testers`. Otherwise `ai_off`.
2. **Spending caps.** This month's and today's spend for everyone, plus the request's worst-case cost, must fit the
   monthly and daily budgets (`budget`). In-flight requests count at their worst case, so a burst can't overshoot.
3. **Rate limits.** Per learner a minute and an hour; overall a minute (`rate`, `busy`).
4. **Allowance.** By plan, per feature, per month (`allowance`). A tutor conversation counts once for all its
   turns, up to the plan's turn limit (`conversation_long`).
5. **Fair use.** What the learner's requests have cost this month, plus this request's worst-case cost, must fit
   under their plan's cap (`fair_use`). The cap holds as long as the estimate does: output is capped by `max_tokens`,
   but input tokens are estimated from characters. A request that costs more than its estimate is recorded at its real
   cost, and a later request is refused once its own estimate no longer fits in what's left of the cap. A learner just
   under the cap can be refused a large request (a study pack) while a smaller one still fits.

Then the function calls Claude, with the model the claim names for that feature (`ai_feature_models`), and `ai_settle_for` records the model, input, output and cache tokens, and the cost in
pence. A failed request (Claude unavailable, a refusal, an unusable answer, notes too long) gives the use back but its
cost still counts towards the budgets. An answer from the response cache costs nothing and gives the use back. A
request still marked in flight after 10 minutes (the function died) stops using one of the learner's allowance, but its
worst-case cost stays in the month's spend for the budgets and the fair-use cap.

Only the Edge Functions can claim and settle (service role); learners can read their own allowance
(`my_ai_allowance()`) and nothing else. Token limits: every request has a fixed `max_tokens`; tutor inputs are capped in
`kit/assess/tutor.js`; study-pack notes are capped per plan (`ai_plan_caps.pack_chars`).

## Settings (Supabase SQL editor)

```sql
-- see everything
select * from public.ai_settings;  select * from public.ai_plan_caps;  select * from public.ai_limits;  select * from public.ai_prices;

-- spending caps (pence), rate limits, exchange rate
update public.ai_settings set monthly_budget_pence = 5000, daily_budget_pence = 500, per_minute = 6, per_hour = 60, global_per_minute = 120, gbp_per_usd = 0.79;

-- per-learner monthly fair-use caps (pence), conversation length, notes size for a pack (characters)
update public.ai_plan_caps set monthly_pence = 500, conversation_turns = 30, pack_chars = 120000 where plan = 'pro';

-- allowances (also shown on pricing.html: change kit/data/billing.js AI_ALLOWANCES in the same go; a test compares them)
update public.ai_limits set per_period = 5 where feature = 'pack' and plan = 'pro';

-- which model answers each feature (no deploy needed): tutor and explanations on Opus, packs and quizzes on Sonnet
select * from public.ai_feature_models;
update public.ai_feature_models set model = 'claude-opus-5-5' where feature in ('pack', 'quiz');

-- prices, US dollars per million tokens, when Anthropic's change
update public.ai_prices set input_usd = 4, output_usd = 20, cache_read_usd = 0.20, cache_write_usd = 5 where model = 'claude-opus-5-5';
```

## Watching usage and spend

- **Owner's page:** `https://getgradify.com/ai-usage.html`, signed in with an account listed in `ai_admins`:
  `insert into public.ai_admins (user_id) select id from auth.users where email = '<your email>';`
- **Command line:** `NODE_USE_ENV_PROXY=1 node scripts/ai-usage.mjs [--write]` (read-only; `--json` for raw figures).

Both show: on/off and testers, spend this month and today against the budgets, requests and learners, in-flight and
abandoned requests, a breakdown by feature and plan (requests, counted, failed, cached, tokens, cost, cost per request),
the top 20 learners by cost against their fair-use cap (by id prefix, never email), spend per day, cache reuse, and
failures with their reasons.

## Switching on: the checklist

1. Migration applied and both functions deployed (10 November 2026, after a verified backup and a rehearsal on a copy of
   the live data; `docs/BACKEND-LOG.md`). While AI is off they refuse every request before any Claude call.
   Also apply `20261119130000_fair_use_cap_includes_request.sql` (the fair-use cap counts the request being claimed)
   and redeploy the functions for its refusal message, before switching AI on.
2. Set the key: Supabase → Edge Functions → Secrets → `ANTHROPIC_API_KEY`. Set a spend limit on the Anthropic side
   too (Anthropic Console → Limits) as a second safety net.
3. Make yourself an owner and a tester:
   `insert into public.ai_admins (user_id) select id from auth.users where email = '<your email>';`
   `insert into public.ai_testers (user_id) select id from auth.users where email = '<your email>';`
4. Test as that account on the website (and the app): an explanation, a Socratic conversation of several turns (one
   use), a study pack, the same notes again (`reused`, no new cost), an AI quiz. Check `ai-usage.html` after each:
   tokens and cost recorded, uses counted as expected.
5. Compare the real cost per request with `docs/AI-COSTS.md`, re-run `node scripts/ai-cost-model.mjs` with the real
   figures, and settle the model choice, allowances and fair-use caps.
6. Switch on for everyone: `update public.ai_settings set enabled = true;` (and put Gradify Pro on sale, docs/BILLING.md).
   Off again at any time: `update public.ai_settings set enabled = false;` (takes effect on the next request).

## Meals logged from a sentence (Fitness > Food)

`course-tutor` mode `food` turns a sentence the learner types ("salmon, rice and broccoli") into an estimated meal: items,
grams, calories and macros, each marked when its portion was guessed. Only the sentence is sent. The reply is bounded and
made consistent by `cleanFood()` (kit/assess/tutor.js) before it reaches the app, the learner can untick or change any item,
and nothing is logged until they press Add. A photo can be sent instead of, or with, the sentence: it is redrawn in the browser (about 1000 px JPEG, location and camera data dropped), sent as one image, never stored, and every item from a photo is marked "guessed". An image is reserved at about 1,500 tokens (`estimateTokens`), not at the size of its base64, and counts as one `food` estimate. It has its own monthly allowance, `food` (Gradify Pro and Ultra 90, none on Free like every AI feature), runs on
Sonnet 5.5, and exists only after `20270105090000_food_estimates_and_workout_circles.sql` is applied and `course-tutor` is
redeployed (`npm run sync` first). It is a registry row (ai_features, ai_modes, ai_limits), so no constraint changes. Like every mode it needs a paid plan and consent.

## Tests

`tests/ai-controls.test.mjs` (the database rules, in a real temporary PostgreSQL: who may claim, testers, allowances
and resets, failed and abandoned requests, subscription changes, conversations, rate limits, caps, prices, the cache,
the owner's view) and `tests/ai-flow.test.mjs` (the functions' request flow, including against the real ledger).

## Google Docs, Slides and Sheets by link (`drive-import`)

"Bring your notes" can add a Google Doc, Slides deck or Sheet as a source. It works only for files shared as "Anyone with the link" (Viewer): Gradify never asks for a Google sign-in and can't see anyone's Drive. The `drive-import` Edge Function needs a Gradify sign-in, only fetches `docs.google.com` export URLs built from a validated id, and keeps nothing. Deploy it like the others (`supabase functions deploy drive-import`). It uses no AI and no secrets. If Google starts refusing server requests the learner gets "can't open that file" and can paste the text instead.

## Mock exams: timer and grade

The practice exam (Gradify AI → Practice exam) has an optional timer (about a mark a minute; it checks the answers when it reaches zero) and a "Turn my marks into a grade" panel. The learner pastes the exam board's own grade boundaries for the paper (and what the real paper is out of, so a shorter mock is scaled). Gradify carries no boundaries of its own: they change every series and differ by paper, and guessing them would mislead.

## Recordings to text (`transcribe`)

"Bring your notes" accepts an audio or video file (MP3, M4A, WAV, MP4, MOV, WebM, up to 30 minutes each). The browser decodes it on the learner's device, cuts it into 2-minute pieces and sends each piece to the `transcribe` Edge Function, which turns it into text with a speech-to-text provider and adds it as a source. It is **off** until you switch it on:

```bash
supabase secrets set TRANSCRIBE_ENABLED=1 OPENAI_API_KEY=sk-... 
supabase functions deploy transcribe
```

`TRANSCRIBE_MODEL` (default `whisper-1`) and `TRANSCRIBE_URL` (default OpenAI's transcription endpoint; any compatible one works) are optional. Run migration `20261231140000_transcribe.sql`: it counts seconds, and limits each learner to 30 minutes a day and everyone together to 100 hours a day. Worst case cost is therefore bounded by those two numbers times your provider's per-minute price. Only the sound is sent, for that request; Gradify stores neither the audio nor the text. Until it is switched on, learners are told to paste a transcript instead. Needs a Gradify sign-in. Then run `20270101090000_ai_paid_only.sql`, which adds the plan, consent, minutes and cost limits, and **redeploy the function**: the older one stops working once that migration has run (learners can no longer count or give back their own seconds).
