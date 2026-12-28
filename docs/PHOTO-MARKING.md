# Photo marking

A learner photographs a handwritten answer, gives Gradify AI the question and the mark scheme, and gets a provisional mark with a point-by-point breakdown. It ships **built and off**.

## What it is
- Page: `#/mark` (`kit/app/photomark-views.js`). The photo is shrunk on the device (longest side 1600 px, JPEG), sent for this one request and **not kept** by Gradify. The page tells the learner so.
- Function: `supabase/functions/photo-mark/index.ts`, modelled on `study-pack`. Logic shared with the browser and the tests: `kit/learning/photomark.js` (copied to `_shared/` by `npm run sync`).
- Answer: `{ result: { legible, awarded, outOf, points: [{ index, point, marks, awarded, verdict (met | partly | missed), evidence, comment }], transcription, feedback, nextStep, concerns, provisional }, usage }`.
- The learner supplies the mark scheme (one point a line, marks at the end: `Active site changes shape (2)`). Gradify does not hold real exam-board mark schemes, so it never marks against one it made up.

## What keeps it honest
- It transcribes first and shows the transcription. If the photo can't be read it marks nothing and says why.
- A point is credited only if the words quoted for it are really in the transcription (`quoted()`); otherwise it is "missing".
- Marks are clamped to each point's value; "partly" only exists on points worth 2 or more.
- Every screen says it is provisional and not a teacher or an examiner.

## The two switches (cost control)
1. **Server:** secret `GRADIFY_PHOTO_MARK` = `on`. Anything else, or unset, and the function answers `503 { reason: "feature_off" }` before reading the request or claiming a use. Turn it off to stop spending without a release.
2. **Client:** `PHOTO_MARK_LIVE` in `kit/ai/flags.js` (default `false`). Off: `#/mark` explains and sends nothing, and the AI tools hub doesn't link to it.
Once both are on, the normal Gradify AI controls apply (`_shared/ai.js`): the owner's AI switch, spending caps, rate limits, the fair-use cap and the learner's allowance. Like every AI request it needs Gradify Pro or Ultra and the learner's consent. It reuses the existing `mark` mode, so **it counts as one AI tutor use and needs no migration**. If you want photo marking to have its own allowance, that needs a new feature row in `public.ai_feature` and `ai_feature_models`, which is a migration for the owner to approve.

## To turn it on
1. `supabase functions deploy photo-mark` (with `study-pack`, `push-send`, `issue-credential` in the same batch).
2. `supabase secrets set GRADIFY_PHOTO_MARK=on`.
3. Set `PHOTO_MARK_LIVE = true` in `kit/ai/flags.js` and deploy the site.
4. Try it with a real photo first. **This was built and tested without a live Claude call, so handwriting accuracy is unmeasured.** Check a sample of real answers (different pens, lighting and handwriting) before opening it to learners.

## If something is not deployed
The client reads a 404 as "not available yet" and `feature_off` as "isn't switched on yet", and a sign-out as a sign-in prompt. Nothing else on Gradify is affected.

## Owner decision
`tests/secrets.test.mjs` lists the functions allowed the service role. `photo-mark` is on that list for the usage ledger only, like the other AI functions. The owner approved this on 27 Dec 2026.
