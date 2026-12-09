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
- Don't read `state.json`, ask, packet or draft files into the main context. Models read them; scripts check them.

## Setup (once per container)

1. `node scripts/curriculum/boards.mjs fetch <sheet id> --tabs all`: all 54 tabs (it downloads with curl, as Node's
   fetch can't use the container's proxy). The user gives the id in chat.

1. `node scripts/curriculum/boards.mjs fetch <sheet id> --tabs all`: all 54 tabs in about 15s. The user gives the
   id in chat.
2. AQA's text, which `check` needs. Node's fetch can't resolve this host, so use curl, then import:
   ```bash
   for x in gcse-biology:biology/specifications/AQA-8461-SP-2016 a-level-biology:biology/specifications/AQA-7401-7402-SP-2015; do curl -sS -o data/curriculum/sources/aqa-${x%%:*}.pdf https://filestore.aqa.org.uk/resources/${x#*:}.PDF; node scripts/curriculum/engine.mjs import aqa-${x%%:*}; done
   ```
   Other subjects: their URLs are in `kit/curriculum/uk.js` (`document.url`).
3. Batch API: `ANTHROPIC_API_KEY` set as an environment variable in the environment's settings by the user (it
   can't be a network secret). Without it, use subagents.

The "Gradify" environment allows docs.google.com, filestore.aqa.org.uk and api.anthropic.com; "Gradify (curriculum
sources)" allows docs.google.com and the boards' sites but not api.anthropic.com. Every command takes

The "Gradify" environment allows docs.google.com, filestore.aqa.org.uk and api.anthropic.com. Every command takes
`--subject` (default `biology`); each subject has its own state, so run subjects in parallel sessions.

## The loop

**Default: one command, in the background** (needs the API key, and a clean git tree because `ship` commits):

```bash
node scripts/curriculum/boards.mjs auto --subject biology
```

It runs steps 1–6 below, then a second cycle (step 8), and then `catalogue`. It prints one line per step; the full
output goes to the private `auto.log`. It stops at the first thing that needs a person, saying what and where. Read
only its summary, then push. The table below is what it runs, for running a step by hand.

| # | Command | Model | Notes |
|---|---|---|---|
| 1 | `match data/curriculum/workbook/sheet/Biology.csv` | none, 3s | merges ideas across boards, settles strong matches and exam admin; keeps earlier answers |

| 1b | `specs data/curriculum/workbook/sheet/Biology.csv` | none, 1s | every other board's bullets as private spec text (`data/curriculum/board-specs/`), so a lesson on a topic AQA lacks links `REQ: <board statement id>` and is checked against it |
| 2 | `ask`, then `send` and `collect` | Opus, Batch API | 9 files, about 22k tokens each; only what the matcher couldn't settle |
| 3 | `apply` | none | reads `ask-NN.out.txt`; lists bad lines; safe to re-run |
| 4 | `plan`, then `packets --api` | none | EXTEND a lesson (10 groups a packet) or NEW lessons (3 a packet), ranked by boards × points × priority |
| 5 | `write-send`, then `write-collect` (repeat until 0 to fix) | Opus, Batch API | collect checks every draft; send resends only refused drafts with their problems (4 rounds at most) |
| 6 | `ship` | none | merges main, publishes every clean draft, rebuilds once, updates the lesson count, commits, runs `clean-test.sh` and prints only failures |

| 6b | `merge <duplicate>:<kept>,… --n 91`, write, `ship --only 91` | one writer | two lessons on one topic and level: a patch folds the duplicate's extra content and REQs into the kept lesson; ship retires the duplicate's id (`ids.js` RETIRED) |
| 7 | push, merge to main | none | |
| 8 | `match`, `ask`, `send`, `collect`, `apply` again | Opus | only points next to newly written lessons (a few hundred) |
| 9 | `catalogue`, then `node scripts/curriculum/workbook.mjs data/curriculum/workbook/sheet` | none | each board's page lists Gradify's lessons in its order (`catalogue` refuses while points are open, unless `--partial`) |

**Without the Batch API** (subagents cost about double: each one loads its own context and tools):
- **Step 2:** run 9 Opus subagents at once, each with this prompt:
  > Read /home/user/Gradify/data/curriculum/workbook/boards/biology/ask-NN.req.txt in one call (allow_large: true)
  > and follow its instructions exactly. Write your answer lines to the same path with .out.txt in place of .req.txt,
  > in one Write call. Read no other file. Reply only "done N lines".
- **Step 5:** run `packets` without `--api`, then up to 10 Opus subagents at once, each with this prompt:
  > Read /home/user/Gradify/data/curriculum/workbook/boards/biology/write-NN.md in one call and follow it exactly.

  Each subagent writes a draft, runs `check NN` itself and fixes what it reports. Packets the Batch API couldn't get
  clean in 4 rounds go the same way.

**How the packets stay small without losing quality:**
- **EXTEND:** the writer sees only the lesson's outline plus one sample section showing the format, and writes a patch
  of new lines only. `check` merges the patch into the current lesson, numbers new objectives and exam ids, then runs
  the full gates on the whole lesson (the 8-word copy check against AQA and every board, lesson standard, exam
  marking).
- **NEW:** the writer gets one full template lesson and writes the whole lesson. Exam ids are written `#NEW-eN`, and
  publishing gives them real ids.

## Biology numbers (2026-12-07)

- 7,544 bullets in 29 specs become 4,625 points: 1,083 already taught, 121 exam admin, **3,347 to ask**.
- **Ask:** about 196k tokens in and 40k out (Opus at $4/$20 per million tokens, half that on the Batch API).
- **Write:** about 0.6k tokens read per EXTEND group, against 4.7k when whole lessons were retyped. Output is only the
  new lines.
- Nothing has been asked or written yet.

## Fixed before the first API run (2026-12-07)

- `write-send` sent a `round` field in each batch request (a request is `custom_id` and `params` only) and never saved
  the round, so the 4-round cap never counted. `send` wrote stray round files.
- `packets` deleted old drafts but kept `.shipped` markers, so after a re-plan a new packet with a shipped number was
  skipped. Each generation now moves whole to `packets-done/<time>/`.
- `plan` skips points already written for (`written`), until `match`/`ask` judge them against the new text.
- Two packets patching one lesson: `ship` checks packets in order, each on top of the earlier clean ones, so both
  patches land (publish keeps one text per title). Each packet records the objective count it showed
  (`write-NN.base.json`), and `check` shifts the writer's `@n` past objectives added since. A new title used by two
  packets is refused the second time.

## Other subjects and countries

- **Chemistry** has an exam course only since u21 (`docs/handover/CHEMISTRY.md`): write the AQA lessons first, then run
  this loop. `match` uses each subject's published unit (biology u15, chemistry u21) unless `--units` says otherwise.

## Other subjects and countries

- Same loop with `--subject <s>` and that tab's CSV.
- Physics lessons still lack sources (`SRC:`): add them while extending.
- Where a subject or country has no lessons to reuse, every group is NEW. Write first for the board with the widest
  coverage, then re-run `match` so the other boards reuse those lessons.
- Optional per-board mastery: register the board in `kit/curriculum/uk.js`, `engine.mjs import` a private
  rephrased CSV, then `propose`/`review`/`apply`. The verdicts from this loop can seed `review`.
