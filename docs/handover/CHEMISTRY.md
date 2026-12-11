# Handover: GCSE and A level Chemistry, to the biology standard

Goal: a chemistry exam course as complete as biology's (188 lessons in `kit/courses/biology/notes/u15.js`), written to
the same standard, so every board's chemistry specification can then be covered by the other-boards loop
(`docs/handover/OTHER-BOARDS.md`).

## Where it stands (2026-12-07)

- Chemistry had no exam course. Its own `u15` is a university unit (analytical chemistry), and the 19 shorter GCSE
  chemistry lessons in `kit/courses/gcse/notes/u05.js` belong to the general GCSE course.
- Its exam unit is now **u21, "GCSE Chemistry"** (`kit/courses/chemistry/published.js`, `notes/u21.js`). It was made by
  `ship-lessons.mjs publish`, which now creates a subject's published unit on its first publish (the first number after
  the course's own units) and wires it into `syllabus.js`, `ids.js`, `qa.js` and `course.js` (`installHooks`).
- Written (2026-12-08): **all of AQA GCSE (8462) and AQA A level (7405)**, 134 lessons in u21: u21-01 to u21-70 GCSE
  (modules 4.1 to 4.10), u21-71 to u21-134 A level (one module per 3-level section, 3.1.1 "Atomic structure" to
  3.3.16 "Chromatography": `modules: 3` on the spec in `kit/curriculum/uk.js`, because AQA's 3.1 is all of physical
  chemistry). Every module is placed in `kit/courses/chemistry/concepts.js`.
- Still to do: draw the diagrams the lessons' DNEED: lines ask for (as `chem-gcse-*` specs), then the other boards
  (below).

## Writing the rest: packets for cheap writers (the default)

`scripts/curriculum/write-aqa.mjs` plans every statement no lesson teaches yet into lessons (whole AQA subsections,
5–9 statements each), and writes one self-contained packet per writer (about 8k tokens: brief, the published u21-01
lesson as the template, each lesson's statements and the ten library diagrams that best fit them). Plans and packets
are private (AQA text): `data/curriculum/workbook/aqa/chemistry/`.

```bash
node scripts/curriculum/write-aqa.mjs plan && node scripts/curriculum/write-aqa.mjs packets
```

Then one Sonnet subagent per packet, up to 10 at once, each with only this prompt (it writes, runs `check` itself and
fixes until clean, and replies with one line; the main session never reads drafts):

> Read /home/user/Gradify/data/curriculum/workbook/aqa/chemistry/write-NN.md in one call and follow it exactly.

`write-aqa.mjs status` lists what is drafted. `write-aqa.mjs ship` re-checks every draft, refuses a reused title,
publishes the clean ones in one publish and rebuilds once; then `npm test`, commit, `clean-test.sh`, push. Plan
(2026-12-07): 132 lessons in 45 packets, 71 GCSE (430 statements) and 61 A level (366). AQA A level Chemistry is now
registered (`kit/curriculum/uk.js`) and imports with `engine.mjs import aqa-a-level-chemistry` (PDF:
AQA-7404-7405-SP-2015). Lessons with a DNEED: line need their diagram drawn later (a `chem-gcse-` spec).

## Writing a lesson by hand

1. The specification text, once per container (git-ignored, as biology's):
   ```bash
   curl -sS -o data/curriculum/sources/aqa-gcse-chemistry.pdf https://filestore.aqa.org.uk/resources/chemistry/specifications/AQA-8462-SP-2016.PDF && node scripts/curriculum/engine.mjs import aqa-gcse-chemistry
   ```
2. Read the statements of the next subsection (`data/curriculum/specs/aqa-gcse-chemistry.json`), and one biology GCSE
   lesson as the model: same line kinds and order, three objectives or so, a `REQ:` line per statement with the
   objective it serves, a HOOK, worked examples (`X:` with `>` steps), misconceptions (`!:`), every question type
   (M, MS, SA, NUM), a K: after each section, three EXAM questions with as many mark points as marks, EV, terms,
   eight cards, six SUM lines and two SRC lines (the AQA section and OpenStax Chemistry 2e).
3. Diagrams: at least three per lesson. Reuse the chemistry library (`kit/diagrams/specs/chem-*.json`; check the
   caption fits GCSE: some are university level and use groups 1–18). A new GCSE diagram is a spec named
   `chem-gcse-*.json` for an existing renderer (`kit/diagrams/BUILDERS.md`); `node scripts/diagrams/build.mjs chem-gcse-`
   builds them, and the rebuild step does it on every publish.
4. Check, then publish and rebuild:
   ```bash
   node scripts/content/ship-lessons.mjs check <draft.txt> --subject chemistry
   ```
   ```bash
   node scripts/content/ship-lessons.mjs publish <draft.txt> --subject chemistry && node scripts/content/ship-lessons.mjs rebuild --subject chemistry
   ```
   `check` runs every gate: the 8-word copy check against AQA, the statement's terms present, recomputed working in
   every calculation (NUM explanations need `a × b = c`), answer options of similar length, the lesson standard and the
   exam mark schemes. Then commit and run `bash scripts/content/clean-test.sh`.

## After AQA

When the AQA GCSE lessons are in (and A level, once registered), run the other-boards loop for chemistry:
`node scripts/curriculum/boards.mjs auto --subject chemistry`. `match` takes the subject's published unit (u21) by
default, so chemistry's university units are never offered to the school boards.
