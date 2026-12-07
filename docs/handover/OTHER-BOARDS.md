# Handover: every other exam board, from the lessons Gradify already has

Goal: every specification in the private workbook (Pearson Edexcel, OCR, Eduqas, WJEC, CCEA, SQA, Cambridge, IB,
BTEC) is covered by Gradify lessons. Reuse existing lessons, in each board's own order; write only for real gaps.
Biology first (from the AQA lessons in **u15**), then chemistry, physics, maths the same way, then other countries.

Everything runs through `scripts/curriculum/boards.mjs` (its header documents every command). Every step is built so
a model reads only what it must judge or write. Cheaper never means worse: the checker's gates still apply.

## Rules that do not bend

- **The workbook is private** (awarding bodies' copyright). Its CSVs and everything `boards.mjs` writes with board
  text live in git-ignored `data/curriculum/workbook/`. Never commit bullet text, the sheet's link or its id. Only
  `catalogue` and `workbook.mjs` write into the repo: lesson ids, verdicts and Gradify's own headings.
- New text is in Gradify's own words. `boards.mjs check` refuses 8 words copied from any board.
- Diagrams are real picture diagrams (`kit/diagrams/bio-renderers-*.js`): reuse an existing `D:` line first.
- School boards are taught from **u15** only (u01–u14 are university courses; `match` ignores them).
- Another session also publishes lessons: `git fetch origin main` and merge before each publish batch; never
  force-push.

## Setup (once per container, about a minute)

1. **Sheet:** docs.google.com is allowed in the "Gradify" environment, and the sheet is shared by link. The user
   gives you the sheet id in chat; never write it to a file in the repo.
   ```bash
   node scripts/curriculum/boards.mjs fetch <sheet id> --tabs all
   ```
   Saves every tab as `data/curriculum/workbook/sheet/<Tab>.csv` (54 tabs, about 15s).
2. **AQA spec text for the checker:** `ship-lessons.mjs check` needs `data/curriculum/specs/aqa-gcse-<subject>.json`.
   ```bash
   node scripts/curriculum/engine.mjs fetch aqa-gcse-biology && node scripts/curriculum/engine.mjs import aqa-gcse-biology
   ```
   This needs `filestore.aqa.org.uk`, which the "Gradify" environment does **not** allow (the user declined adding it
   on 2026-12-07). Use an environment that allows it, or ask the user once; without it no writer can run `check`.
3. **Model access for `ask`:** the Batch API needs `ANTHROPIC_API_KEY` as an environment variable, set by the user in
   the environment's settings (it can't be a network secret). Without it, use subagents (below).

Every command takes `--subject` (default `biology`); each subject keeps its own state in
`data/curriculum/workbook/boards/<subject>/`, so subjects can run side by side in different sessions.

## 1. Match: free (about 3s)

```bash
node scripts/curriculum/boards.mjs match data/curriculum/workbook/sheet/Biology.csv
```

Drops AQA's own specs, skills rows, lead-ins and page furniture; settles exam admin as X by rule (`rule-x.txt`, zero
false positives in a 200-answer trial); merges the same idea across boards; settles strong matches as taught. A
re-run keeps every answer already paid for. Biology on 2026-12-07: 7,544 bullets in 29 specs → 4,625 points; 1,083
taught, 121 admin, **3,347 to ask**. There is deliberately no automatic yes for the middle band: the model overruled
the matcher on a third of those in the trial.

## 2. Ask: Opus judges each open point in one line

```bash
node scripts/curriculum/boards.mjs ask
```

Writes `ask-01…09.req.txt` (about 22k tokens each, 196k in all). Each holds the instructions, only the lessons its
points name, then the points. Replies: `I00042 Y u15-05` / `P u15-05 <gap>` / `N <topic>` / `X`.

- **Batch API (half price, no agent overhead):** `send`, then `collect` (waits, writes every `ask-NN.out.txt`;
  re-run `send` to resend only the unanswered files).
- **Otherwise one Opus subagent per file, all 9 at once,** with exactly:
  > Read /home/user/Gradify/data/curriculum/workbook/boards/biology/ask-NN.req.txt in one call (allow_large: true)
  > and follow its instructions exactly. Write your answer lines (one per item, nothing else) to the same path with
  > .out.txt in place of .req.txt, in one Write call. Read no other file. Reply only "done N lines".

Then `apply` (lists unparseable lines; safe to re-run). `status` shows counts any time. Never read `state.json` or
ask files into the main context.

## 3. Plan and packets: free

```bash
node scripts/curriculum/boards.mjs plan
```

```bash
node scripts/curriculum/boards.mjs packets --per 8
```

`plan` groups the P/N points: **EXTEND** a lesson (P points, and N points next to it) or **NEW** lesson (points no
lesson is near, clustered across boards so one lesson serves every board). Groups are ranked by boards × points ×
priority (Pearson, OCR, Cambridge 3; Eduqas, WJEC, CCEA, SQA 2; IB 1).

`packets` turns the plan into self-contained `write-NN.md` files: the brief, each group's points (with the board
text for reference), the current source of every lesson to extend, and a template lesson for new ones. A writer
reads one file and writes one draft; nothing else. It prints the total tokens to read.

## 4. Write: the only large cost

One subagent per packet (Opus, up to 10 at once), with exactly:

> Read /home/user/Gradify/data/curriculum/workbook/boards/biology/write-NN.md in one call and follow it exactly.

Each writer writes `write-NN.draft.txt`, runs `boards.mjs check NN` (lesson gates + no board copying) and fixes it
(at most 4 rounds), and replies in one line. Writers never publish, so they can't clash. New exam ids are written
as `EXAM3#NEW-e1`; `ship-lessons.mjs publish` turns them into real ids.

Then, **one at a time** in the main session, for each clean draft:

```bash
git fetch origin main && git merge --no-edit origin/main
```

```bash
node scripts/content/ship-lessons.mjs publish data/curriculum/workbook/boards/biology/write-NN.draft.txt
```

A lesson with an existing title is replaced in place; a new title takes the next free id. After a batch: build
diagrams, bump the counts on the `tests/content.test.mjs` count line, `node scripts/content/ship-lessons.mjs
rebuild`, `npm test`, `scripts/content/clean-test.sh`, commit, push, merge to `main`.

When all packets are in: re-run `match` then `ask`. Only P/N points next to a newly written lesson are asked again
(a few hundred lines), then `apply`.

## 5. Catalogue: free

```bash
node scripts/curriculum/boards.mjs catalogue
```

```bash
node scripts/curriculum/workbook.mjs data/curriculum/workbook/sheet
```

`catalogue` folds Y/P verdicts into `kit/curriculum/catalogue-ai/<spec>.json` ("teaches" at 60%+ of a section's
points, else "partly"); it refuses while points are unanswered unless `--partial`. `workbook.mjs` rebuilds the
public catalogue so each board's page lists Gradify's lessons in that board's order.

## Other subjects and countries

- **Chemistry, physics, maths:** the same steps with `--subject chemistry` and that tab's CSV. Run each in its own
  session at the same time. Physics lessons still need sources (0 `SRC:` lines at the last audit): add them as you
  extend.
- **Other countries' tabs** (e.g. Scotland's and Wales's curricula) are already fetched by `--tabs all`. Where a
  subject has no Gradify lessons to reuse, `plan` makes every group NEW: write the backbone from the board with the
  widest coverage first, then re-run `match`/`ask` so the other boards reuse it.
- **Per-board mastery (optional):** register the board in `kit/curriculum/uk.js`, make a private rephrased CSV of
  its statements, `engine.mjs import`, then `propose`/`review`/`apply`. The verdicts above can seed `review`.

## Token budget (biology)

| Step | Model | Cost |
|---|---|---|
| fetch, match, plan, packets, check, catalogue, workbook | none | 0 |
| ask, 3,347 points | Opus | about 196k in / 40k out (Batch API half price; subagents about double) |
| write | Opus | one packet read per writer (about 5k tokens per group) plus its draft |
| re-ask after writing | Opus | only the points next to new lessons |

## History

The session before this one added `fetch`, packets and per-subject state but ran out of credits before pushing; this
version rebuilds them (2026-12-07). Nothing has been asked or written for the other boards yet.
