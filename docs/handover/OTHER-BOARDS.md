# Handover: every other biology exam board, from the AQA lessons

Goal: every biology specification in the private workbook (Pearson Edexcel, OCR, Eduqas, WJEC, CCEA, SQA, Cambridge,
IB, BTEC, Pearson International) is covered by Gradify lessons.

- Most of their points are already taught by the AQA lessons in **u15**, which holds both GCSE and A level. Reuse
  those lessons, and show them in each board's own section order.
- Write new material only for real gaps.
- Model: **Opus 5.5** throughout. Every step below is built so that Opus reads only what it must judge or write. The
  work is not made cheaper by doing it less well.

The script is `scripts/curriculum/boards.mjs`. Its header documents each command.

## Rules that do not bend

- **The workbook is private.** Its bullets are the awarding bodies' copyright, and the sheet says never to publish it
  or commit it.
  - Export its tabs to a folder **outside the repo** (or the scratchpad).
  - Everything `boards.mjs` writes that contains board text goes in `data/curriculum/workbook/boards/`, which is
    git-ignored: state, ask and reply files, `rule-x.txt` and `plan.md`.
  - Only `catalogue` writes into the repo, and it writes lesson ids and verdicts only.
- New lesson text is in Gradify's own words. The checker refuses 8-word copies from a spec.
- Diagrams are real picture diagrams (kit/diagrams/bio-renderers-*.js), as in the AQA lessons.
- School boards are taught from **u15** only. u01–u14 are SciGradify university courses: don't extend them for
  school boards, and don't count them as teaching a board's point. `match` uses u15 unless you pass `--units`.
- Another session also writes lessons. Fetch `main` before taking ids, and never force-push.

## 0. Get the sheet (one time)

The container's proxy blocks docs.google.com. Ask the user for **File → Download → CSV** of the **Biology** tab and
the **Sources** tab, put both in a folder outside the repo (e.g. `$SCRATCH/sheet-in/bio.csv`, `Sources.csv`), and
read them before using them.

## 1. Match: free, no model (about 10 s)

```bash
node scripts/curriculum/boards.mjs match "$SCRATCH/sheet-in/bio.csv"
```

Every step here is free; none of it uses a model.

1. **Drops what isn't a point to teach:** AQA's own specs, Skill rows, lead-ins ending ":", and tier and layout notes.
2. **Cuts page furniture:** headers and footers that PDF extraction glued onto bullets, such as "… syllabus for 2026,
   2027 and 2028 …". An 8-word run found in five or more of one spec's bullets is cut from either end of a bullet.
3. **Settles exam admin as X by rule:** marks, assessment criteria, learning aims, specimen papers and unit blurbs.
   These rules were checked against 200 model answers and had zero false positives. They settle about 120 points,
   listed in `rule-x.txt`; skim that file once.
4. **Merges the same idea across boards:** 7,544 bullets in 29 specs become 4,625 distinct points.
5. **Settles strong matches:** the lesson matcher marks 1,066 points as already taught.
6. **Keeps earlier answers:** a re-run keeps every answer already paid for. The exception is a P or N point whose
   best match is a lesson written since; that one is asked again, so the new lesson gets the credit.

Everything else, about 3,300 points, goes to step 2.

There is deliberately **no automatic yes for the middle confidence band**. In the trial, the model picked the
matcher's second candidate or answered P/N for a third of those points, so they must be judged.

## 2. Ask: Opus judges about 3,300 points, one line each

```bash
node scripts/curriculum/boards.mjs ask
```

This writes 9 files, `ask-01.req.txt` … `ask-09.req.txt`: 400 points and about 27k tokens each, 760KB in all.

- Each file holds the instructions, then only the lessons that file's points name (title and objectives), then the
  points with their two candidate lessons.
- Points are spread across the files so that each file needs as few lesson descriptions as possible: 574 lesson lines
  in all, against 1,511 if the points were cut in order.
- Near-identical points with the same candidate are asked once, and the answer is copied to the rest.

Replies are one line each:

- `I00042 Y u15-05`: taught;
- `I00042 P u15-05 <gap>`: partly taught;
- `I00042 N <topic>`: not taught;
- `I00042 X`: not content.

**Best: the Batch API** (if `ANTHROPIC_API_KEY` is available; ask the user to add it with `request_credential` for
api.anthropic.com). It costs half the price and has no agent overhead: about 190k input and 40k output tokens on Opus.

```bash
node scripts/curriculum/boards.mjs send
```

```bash
node scripts/curriculum/boards.mjs collect
```

`collect` waits for the batch, which usually finishes within an hour, then writes every `ask-NN.out.txt`. Any file
that comes back cut off is reported; run `send` again and it sends only the files that have no answer yet.

**Otherwise: one Opus subagent per file**, three at a time, with exactly this prompt:

> Read /home/user/Gradify/data/curriculum/workbook/boards/ask-NN.req.txt in one call (allow_large: true) and follow
> its instructions exactly. Write your answer lines (one per item, nothing else) to
> /home/user/Gradify/data/curriculum/workbook/boards/ask-NN.out.txt with one Write call. Read no other file. Reply
> only "done N lines".

This means one read and one write per agent. Agent overhead roughly doubles the cost of the Batch API, so use the
Batch API whenever you can.

Then run:

```bash
node scripts/curriculum/boards.mjs apply
```

`apply` reads every reply file and lists any line it can't parse. Fix those lines, or re-ask just those items, then
run `apply` again; that is safe. `status` shows the counts at any time.

Don't read `state.json` or the ask files into the main context.

## 3. Plan: what to write (free)

```bash
node scripts/curriculum/boards.mjs plan
```

This writes the private file `plan.md`. It is self-contained, so the writer needs to read nothing else to decide what
to write.

- **EXTEND `<lesson>`:** P points, and N points that sit next to a lesson. Each group shows:
  - the objectives the lesson already has;
  - each point with the model's gap note;
  - the board's text, for reference only;
  - which boards need it.
- **NEW `<topic>`:** points that no lesson is near. They are clustered across boards by what they're about, so one
  new lesson serves every board that needs it. Each group names the nearest existing lesson, which is where the new
  lesson goes in u15.
- **Ranking:** groups are ranked by boards × points × board priority. Pearson, OCR and Cambridge score 3; Eduqas,
  WJEC, CCEA and SQA score 2; IB scores 1.

## 4. Write: the only large Opus cost, so keep it to the plan

1. **EXTEND first:** it gives the most coverage for the least writing.
   1. Print the lesson's source without opening its 2MB unit file:

      ```bash
      node scripts/curriculum/boards.mjs lesson u15-41
      ```

   2. Copy it into a draft, add what the points need (a short `H:` section, terms, and one question), and keep the
      title.
   3. Publish the draft with `scripts/content/ship-lessons.mjs`. A lesson with the same title is replaced in place.
   4. Reuse diagrams by template name. Draw a new one only if no existing diagram shows the idea.

   One draft can carry about 10 lessons, which means one check and one publish per batch.
2. **NEW lessons** come next, one per group, written in u15 next to the nearest lesson. They use the same format and
   checker as the AQA lessons:
   - command-word exams;
   - every mark point earned by the model answer;
   - no 8-word spec copies;
   - `REQ:` lines pointing at the AQA statement the topic sits nearest to, or at the board's own statement once that
     board is registered (see "Optional" below).
3. **Ship in batches of about 10:**
   1. fetch `main`, then check lesson ids are free;
   2. publish;
   3. build the diagrams;
   4. add a concepts key entry for a new module;
   5. bump both counts on the `tests/content.test.mjs` count line;
   6. rebuild and run `npm test`;
   7. run `scripts/content/clean-test.sh`;
   8. merge to `main`.
4. **After all the writing,** re-run `match` then `ask`. Only the P/N points that now sit next to a newly written
   lesson are asked again, usually a few hundred lines. Then run `apply`.

## 5. Catalogue: show the existing lessons in each board's order (free)

```bash
node scripts/curriculum/boards.mjs catalogue
```

```bash
node scripts/curriculum/workbook.mjs "$SCRATCH/sheet-in"
```

1. `catalogue` folds every Y/P verdict into `kit/curriculum/catalogue-ai/<spec>.json`. For each of the board's
   sections it lists the lessons that teach it: "teaches" when at least 60% of the section's points are covered,
   otherwise "partly".
2. `workbook.mjs` rebuilds the public catalogue, so each board's page lists Gradify's lessons in that board's own
   order.

`catalogue` refuses while any point is unanswered, so that half-finished verdicts can't overwrite the earlier ones.
`--partial` overrides this.

## Optional: board-specific REQ lines and mastery

`kit/curriculum/uk.js` has bodies for Pearson, OCR, Eduqas, WJEC, SQA and CCEA, but not Cambridge, IB or BTEC. To get
per-board Specification Mastery:

1. Register the spec.
2. Make a private CSV of `ref, topic, title, statement, kind` from that board's rows. Rephrase the statements, and
   don't commit them.
3. Run:

   ```bash
   node scripts/curriculum/engine.mjs import <id> <csv> --version … --source … --checked …
   ```

4. Then run `propose`, `review` and `apply`.

The verdicts from step 2 can seed `review`, so this needs no new model calls. Do it per board, after its lessons
exist.

## Token budget (Opus 5.5)

| Step | Model | Cost |
|---|---|---|
| match, plan, lesson, catalogue, workbook | none | 0 |
| ask, about 3,300 points | Opus via the Batch API | about 190k in / 40k out, half price (subagents: roughly double) |
| writing | Opus | only the plan's groups: one `lesson` print per extended lesson, about 10 lessons per draft |
| re-ask after writing | Opus via the Batch API | only the points next to new lessons |
