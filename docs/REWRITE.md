# Rewriting every lesson (local model)

One page, so a session can start here instead of exploring the repo.

**What:** every lesson in `kit/courses/<course>/notes/uNN.js` is rewritten to the content standard by a local
model (Ollama), one lesson per call. Writing costs no Claude tokens. Drafts live in `content/rewrite/` (local only,
git-ignored) and reach the site only through `apply`.

**Run (on the laptop, in the Gradify folder):**
- `ollama pull qwen2.5:3b` once (8 GB machines; `qwen2.5:7b` with 16 GB or more).
- Start Ollama with less memory for its context: `OLLAMA_FLASH_ATTENTION=1 OLLAMA_KV_CACHE_TYPE=q8_0 ollama serve`.
- `node scripts/local-writer.mjs run --course biology` writes the next lessons; it resumes where it stopped.
- `node scripts/local-writer.mjs status` shows done, failed and left per course.
- `node scripts/local-writer.mjs show --course biology --unit u03 --lesson 4` prints one draft.
- `node scripts/local-writer.mjs apply --course biology` puts finished units into the course (whole units only).

**Checks:** each draft is parsed with `kit/course/notes.js` and checked against the course hard checks (title,
lead, 3 objectives, 3 sections, key idea, mistake, 3 terms, 6 flashcards, M1–M3 with three wrong options and a why,
3 summary lines, 3 diagrams incl. DNEED). Failing drafts get up to two repair passes, then stay marked failed and
the live lesson is kept. D:, DIA:, IX:, SRC:, READ:, REQ: lines are carried over from the original automatically.

**Batch end (one short Claude session per course):** `node scripts/local-writer.mjs apply --course <c>`, then
`npm run qa` and `npm test` once, commit, push, open the PR. Don't read lesson text into the conversation: the
scripts print one line per lesson.

**Not decided yet (owner):** whether rewritten lessons publish on the automatic checks alone, or also need the
AI review (`gradify work`) that newly written spec lessons need today.
