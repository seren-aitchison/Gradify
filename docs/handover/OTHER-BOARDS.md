# Handover: every other biology exam board, from the AQA lessons

Goal: every biology specification in the private workbook (Pearson Edexcel, OCR, Eduqas, WJEC, CCEA, SQA, Cambridge,
IB, BTEC, Pearson International) is covered by Gradify lessons. Most points are already taught by the AQA GCSE (u13)
and A level (u15) lessons, so reuse them, show them in each board's own section order, and write new material only for
real gaps.

The script is `scripts/curriculum/boards.mjs`. Its header documents each command.

## Rules that do not bend

- **The workbook is private.** Its bullets are the awarding bodies' copyright, and the sheet says never to publish it
  or commit it. Export its tabs to a folder **outside the repo** (or the scratchpad). Everything `boards.mjs` writes
  that contains board text goes in `data/curriculum/workbook/boards/`, which is git-ignored: state, ask and reply
  files, and the plan. Only `catalogue` writes into the repo, and it writes lesson ids and verdicts only.
- New lesson text is Gradify's own words. The checker refuses 8-word copies from a spec, and asks write gaps and topics
  in the model's own words.
- Diagrams are real picture diagrams (kit/diagrams/bio-renderers-*.js), as in the AQA lessons.
- Another session also writes lessons. Fetch `main` before taking ids, and never force-push.

## 0. Get the sheet (one time)

The container's proxy blocks docs.google.com. Ask the user for **File → Download → CSV** of the **Biology** tab and
the **Sources** tab, put both in a folder outside the repo (e.g. `$SCRATCH/sheet-in/bio.csv`, `Sources.csv`), and
read them before using them.

## 1. Match: free, no model (about 10 s)

```bash
node scripts/curriculum/boards.mjs match "$SCRATCH/sheet-in/bio.csv"
```

What it does:

- Drops AQA (already done), Skill rows, lead-ins and boilerplate.
- Merges the same idea across boards: 7,861 bullets in 29 specs become 4,621 distinct points.
- Runs the lesson matcher.
- Settles strong matches without a model: 1,392 of them.

Everything else goes to step 2. That includes points with no candidate lesson, because many of them are exam admin
that the model marks `X`.

## 2. Ask: a cheap model, one line per point

```bash
node scripts/curriculum/boards.mjs ask --size 200
```

This writes `ask-01.req.txt` … `ask-16.req.txt` (about 3,150 points). Each file contains:

- the instructions;
- only the lessons that batch needs (title and objectives);
- the points, each with its two candidate lessons.

The files themselves are about 200k tokens of input and 40k of output. A Haiku subagent's own overhead takes it to
about **120k Haiku tokens per file**, about 2M in all. That was measured on a trial batch, which came back
67 Y / 45 P / 28 N / 60 X with sensible picks. Run one **Haiku** subagent per file, four at a time, with exactly this
prompt:

> Read /home/user/Gradify/data/curriculum/workbook/boards/ask-NN.req.txt and follow its instructions exactly. Write
> your answer lines (one per item, nothing else) to /home/user/Gradify/data/curriculum/workbook/boards/ask-NN.out.txt
> using the Write tool. Do not read any other file. Reply only "done N lines".

Alternatively, with an `ANTHROPIC_API_KEY`, send the `.req.txt` files through the Batch API, which costs half as
much. Replies are `I00042 Y u13-05`, `I00042 P u13-05 <gap>`, `I00042 N <topic>` or `I00042 X`.

```bash
node scripts/curriculum/boards.mjs apply
```

`apply` reads every `ask-NN.out.txt` and copies each answer to the near-duplicate points that follow it. It lists any
line it could not parse. Fix those lines, or re-ask just those items, then run `apply` again; that is safe.
`status` shows the counts at any time.

## 3. Plan: what to write

```bash
node scripts/curriculum/boards.mjs plan
```

This writes the private file `plan.md`. P and N points are grouped by target:

- a lesson to **EXTEND** (P points, or N points sitting next to a lesson);
- a **NEW** lesson for a section that nothing teaches.

Groups are ranked by weight: the number of boards that need the material × each board's priority (Pearson, OCR and
Cambridge 3; Eduqas, WJEC, CCEA and SQA 2; IB 1) × the number of points.

Work from the top. Skim each group and drop anything that is really practical-skills or exam administration.

## 4. Write: the only expensive step, kept small

1. **EXTEND first.** It costs the least for the most coverage. Add a short section, a couple of key terms and one
   question to the existing lesson. Re-publishing with the same title updates the lesson in place, through
   `scripts/content/ship-lessons.mjs` (check, publish, rebuild). Reuse existing diagrams by template name; draw a new
   one only if no existing diagram shows the idea.
2. **NEW lessons** come next, one per group, in the right unit:
   - GCSE-level boards (Edexcel, OCR, Eduqas, WJEC, CCEA, SQA N4/N5, Cambridge IGCSE) go in u13.
   - A level, Higher, Advanced Higher, IB and BTEC go in u15.

   Use the same lesson format and checker as the AQA lessons (command-word exams, the mark-point rules, no
   8-word spec copies). Every new lesson needs `REQ:` lines. Point them at the AQA statement the topic sits nearest
   to, or at the board's own statement once that board is registered (see "Optional" below).
3. Ship in batches of about 10:
   1. fetch `main`, then check lesson ids are free;
   2. publish;
   3. build the diagrams;
   4. add a concepts key entry for a new module;
   5. bump both counts on the `tests/content.test.mjs` count line;
   6. rebuild and run `npm test`;
   7. run the clean-checkout test;
   8. merge to `main`.

## 5. Catalogue: rearrange the existing lessons per board (free)

```bash
node scripts/curriculum/boards.mjs catalogue
```

```bash
node scripts/curriculum/workbook.mjs "$SCRATCH/sheet-in"
```

`catalogue` folds every Y/P verdict into `kit/curriculum/catalogue-ai/<spec>.json`. For each of the board's sections,
it lists the lessons that teach it: "teaches" when at least 60% of the section's points are covered, otherwise
"partly". The second command rebuilds the public catalogue, so each board's page lists Gradify's lessons in that
board's own order.

`catalogue` refuses while points are still unanswered, so that half-finished verdicts can't overwrite the earlier
ones; `--partial` overrides this. Run both commands again after each writing batch. Then run `match` → `ask` again: lessons now teach what was a gap, the matcher
settles more points, and only new questions are asked.

## Optional: board-specific REQ lines and mastery

`kit/curriculum/uk.js` has bodies for Pearson, OCR, Eduqas, WJEC, SQA and CCEA, but not Cambridge, IB or BTEC. To get
per-board Specification Mastery:

1. Register the spec.
2. Make a private CSV of `ref, topic, title, statement, kind` from that board's rows. Rephrase the statements; don't
   commit them.
3. Run:

   ```bash
   node scripts/curriculum/engine.mjs import <id> <csv> --version … --source … --checked …
   ```

4. Then run `propose`, `review` and `apply`.

The verdicts from step 2 can seed `review`, so this needs no new model calls. Do this per board only after its lessons
exist.

## Token budget

| Step | Model | Cost |
|---|---|---|
| match, plan, catalogue, workbook | none | 0 |
| ask (about 3,150 points) | Haiku × 16 | about 2M Haiku tokens (Batch API: about 240k, half price) |
| writing | main model | only the EXTEND and NEW groups in plan.md |

Don't read `state.json` or whole ask files into the main context: they are large. Use `status` and `plan.md`.
