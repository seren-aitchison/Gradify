# Explain it back

A learner explains a lesson from memory, out loud or typed, and Gradify AI compares what they said with the lesson's own points. It is an **Ultra** feature and ships **built and off**.

## What the learner sees
- A lesson's *What to remember* step gets an "Explain it back" button. It opens `#/explain` in the app with that lesson's summary points, key terms and common mistakes as the reference. (Without a lesson the page asks for a topic and the points to cover.)
- One screen, made for a phone: the topic, "Show my notes" (**hidden** until asked, so it's recall, not reading), "Explain it out loud", a box to type instead, "Check my explanation".
- The result: points covered / partly / not yet, each with the learner's own words quoted; key terms they didn't use; anything that looks like a misunderstanding (with their words, why and the fix); short feedback and one next step; and **2 to 4 suggested flashcards** to keep.

## How it keeps to LEARNER-INTELLIGENCE.md
- **It writes no mastery evidence.** Not the function, not the page. Suggested cards are saved only if the learner ticks them and presses Save, as an ordinary new deck, and a saved card proves nothing about what they know. Mastery moves when they answer it. `tests/explainback.test.mjs` and `tests/ai-entitlement.test.mjs` hold both to this.
- **A model's word is not proof.** A point counts, and a misconception is shown, only if the words quoted for it really are in what the learner said. Missing key terms are found by plain matching, with no model.
- It never sees audio, and keeps nothing: the explanation isn't stored, and neither is the result.

## Speech, without a second audio bill
1. The browser's own speech recognition when it has it (the same one the lecture recorder and voice quiz use). Gradify receives only text. Some browsers run this through their maker's service, and the page says so.
2. Otherwise a short recording (at most 3 minutes) goes through the **existing `transcribe` function**, with its own plan check, consent, daily and monthly minute caps and its own switch (`TRANSCRIBE_ENABLED`). Nothing new to price.
3. Or the learner types it.

## The gates (all existing, none rebuilt)
Paid plan, Gradify AI consent and the age 13+ question, the owner's AI switch, monthly spend caps, rate limits and the fair-use cap are the usual claim (`ai_claim_for`, `_shared/ai.js`). Ultra-only is a limit row for `pro` and none for `plus` (`supabase/migrations/20270102090000_explain_back.sql`), so Gradify Pro is answered "not in your plan" with an upgrade link. Starting allowance: **20 a month on Ultra**. Model: Sonnet 5.5, about 2,000 tokens in and 1,500 out, which is roughly a penny. Check against real usage before opening it (docs/AI-COSTS.md).

## Two more cost switches
1. **Server:** secret `GRADIFY_EXPLAIN_BACK=on`. Otherwise `503 { reason: "feature_off" }`, before the request is read or a use is claimed.
2. **Client:** `EXPLAIN_BACK_LIVE` in `kit/ai/explainback-flag.js` (default `false`). Off: the page explains and sends nothing, the AI hub has no card, and the lesson button doesn't render.

## To turn it on (batch with the other deploys)
1. Apply `20270102090000_explain_back.sql`. It needs the Phase 0 migration (`20270101090000_ai_paid_only.sql`) first.
2. `supabase functions deploy explain-back`, then `supabase secrets set GRADIFY_EXPLAIN_BACK=on`.
3. Set `EXPLAIN_BACK_LIVE = true` and deploy the site.
4. Try real explanations first. This was built and tested without a live model call, so how well it judges real, rambling speech is unmeasured.

## Owner decisions (approved 27 Dec 2026)
- `explain-back` is on the service-role list in `tests/secrets.test.mjs`, for the usage ledger only, like `study-pack`.
- `ai_features` and `ai_modes` are in `CONFIG_TABLES` in `scripts/supabase-admin.mjs`, so a migration may add a catalogue row with `on conflict do nothing`. Insert-only: it can't overwrite an existing row.

## Not covered
Reference points come from Gradify's own lesson recaps. A lesson with no summary uses its objectives, and one with neither can't be used. There's no spoken reply, and no tracking of improvement over time (that would be evidence, and belongs to the learner-intelligence service).
