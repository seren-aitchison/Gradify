# Handover: every exam board, from the lessons Gradify already has

Goal: every specification in the private workbook is covered by Gradify lessons, in each board's own order, reusing
existing lessons and writing only for real gaps. Biology (from the AQA lessons in **u15**) first; then chemistry,
physics, maths and the other tabs the same way. One script: `scripts/curriculum/boards.mjs` (header lists commands).

## Rules

- **The workbook is private** (awarding bodies' copyright). Its CSVs and everything with board text stay in
  git-ignored `data/curriculum/workbook/`. Never commit bullet text, the sheet's link or its id.
- New text is in Gradify's own words: `check` refuses 8 words copied from AQA or any board.
- Reuse existing diagrams (`D:` lines). School boards are taught from **u15** only (u01–u14 are university).
- Another session also publishes: `ship` merges `origin/main` first. Never force-push.
- Don't read `state.json`, ask, packet or draft files into the main context: subagents read them.

## Setup (once per container)

1. `node scripts/curriculum/boards.mjs fetch <sheet id> --tabs all`: all 54 tabs in about 15s. The user gives the
   id in chat (docs.google.com is allowed in the "Gradify" environment).
2. `node scripts/curriculum/engine.mjs fetch aqa-gcse-biology && node scripts/curriculum/engine.mjs import aqa-gcse-biology`:
   AQA's text, which `check` needs. Needs host `filestore.aqa.org.uk`, which "Gradify" doesn't allow (the user
   declined it on 2026-12-07): use an environment that does, or ask once.
3. For the Batch API: `ANTHROPIC_API_KEY` as an environment variable in the environment's settings (it can't be a
   network secret). Otherwise use subagents.

Every command takes `--subject` (default `biology`); each subject has its own state, so run subjects in parallel
sessions.

## The loop

| # | Command | Model | Notes |
|---|---|---|---|
| 1 | `match data/curriculum/workbook/sheet/Biology.csv` | none, 3s | merges ideas across boards, settles strong matches and exam admin; keeps earlier answers |
| 2 | `ask` | Opus | 9 files, about 22k tokens each; only what the matcher couldn't settle |
| 3 | `apply` | none | reads `ask-NN.out.txt`; lists bad lines; safe to re-run |
| 4 | `plan`, then `packets` | none | EXTEND a lesson or write a NEW one, ranked by boards × points × priority |
| 5 | one writer per packet | Opus | each writes a draft and runs `check NN` until clean |
| 6 | `ship` | none | merge main, publish every clean draft, rebuild once, update the content test's lesson count |
| 7 | `npm test`, `scripts/content/clean-test.sh`, commit, push, merge to main | none | |
| 8 | `match`, `ask`, `apply` again | Opus | only points next to newly written lessons (a few hundred) |
| 9 | `catalogue`, then `node scripts/curriculum/workbook.mjs data/curriculum/workbook/sheet` | none | each board's page lists Gradify's lessons in its order (`catalogue` refuses while points are open, unless `--partial`) |

**Step 2:** run `send` then `collect` for the Batch API (half price; re-run `send` to resend only unanswered files).
Without the API, run 9 Opus subagents at once, each with:

> Read /home/user/Gradify/data/curriculum/workbook/boards/biology/ask-NN.req.txt in one call (allow_large: true) and
> follow its instructions exactly. Write your answer lines to the same path with .out.txt in place of .req.txt, in
> one Write call. Read no other file. Reply only "done N lines".

**Step 5:** run up to 10 Opus subagents at once, each with:

> Read /home/user/Gradify/data/curriculum/workbook/boards/biology/write-NN.md in one call and follow it exactly.

Packets are small by design:
- **EXTEND:** the writer sees only the lesson's outline and writes a patch of the new lines. `check` merges it into
  the current lesson, numbers objectives and exam ids, and runs the full gates.
- **NEW:** the writer gets one full template lesson and writes the whole lesson. Exam ids are written `#NEW-eN`, and
  publishing gives them real ids.
- Writers never publish, so they can't clash.

## Biology numbers (2026-12-07)

- 7,544 bullets in 29 specs become 4,625 points: 1,083 already taught, 121 exam admin, 3,347 to ask.
- **Ask:** about 196k tokens in and 40k out.
- **Write:** about 0.6k tokens read per EXTEND group, against 4.7k when whole lessons were retyped. Output is only the
  new lines.
- Nothing has been asked or written yet.

## Other subjects and countries

- Same loop with `--subject <s>` and that tab's CSV.
- Physics lessons still lack sources (`SRC:`): add them while extending.
- Where a subject or country has no lessons to reuse, every group is NEW. Write first for the board with the widest
  coverage, then re-run `match` so the other boards reuse those lessons.
- Optional per-board mastery: register the board in `kit/curriculum/uk.js`, `engine.mjs import` a private
  rephrased CSV, then `propose`/`review`/`apply`. The verdicts from this loop can seed `review`.
