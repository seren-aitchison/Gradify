# The lesson bar: audit of the exemplar, and the brief every builder follows

Exemplar: **Eukaryotes and prokaryotes** (AQA GCSE Biology 4.1.1.1), `kit/courses/biology/notes/u15.js`, id `u15-01`.
Check a draft with `node content/drafts/builders/check.mjs <lesson.txt> [--png <dir>]`.

## Audit of the exemplar (2 Jan 2027)

Its "Expert-reviewed" fingerprint matches its current text, so it has not been edited: any edit resets its tier.

**Faults. Do not copy these.**
1. AQA 4.1.1.1 asks for the prefixes **centi**, milli, micro and nano. The lesson never teaches centi.
2. The block "Bacteria up close, and viruses" (capsule, Gram stain, shapes, viruses) is beyond AQA GCSE, has no REQ, and isn't labelled as extra. "pico" is there for Pearson, also unlabelled to an AQA student.
3. The cell-size diagram puts the light/electron microscope boundary at 0.1 µm. A light microscope resolves about 0.2 µm, and a 0.1 µm virus can't be seen with one.
4. The bacterial cell diagram and the size diagram each appear twice. Three unique drawings, five placements.
5. No plant cell is drawn, though the block is about plant and animal cells.

**What to replicate**
- Lead (S:) that says what the idea is and why it matters; 3–5 objectives (O:), each tagged to requirements (REQ: … @n) and each tested.
- One H: section per objective: a HOOK where it helps, short P: paragraphs that define terms in bold, a diagram beside the idea it shows,
  the real misconceptions (!:), a check question, and a one-line key point (K:).
- Worked examples (X:) for anything calculated; equations as E: lines; an analogy (ALT:) for the hardest idea.
- Questions at every step (M, MS, NUM, SA) with wrong options that are plausible mistakes and an explanation that says why.
- At least three EXAM questions with mark points, common errors and what the command word wants.
- About 10 flashcards (Q:), about 14 key terms (T:), about 8 summary lines (SUM:), dated sources (SRC:) actually read.
- British English, plain and direct, pitched at the named level and tier.

**Diagrams.** At least 3 distinct, drawn (D: from `kit/diagrams/manifest.json`, or inline `DIA: <renderer> | <json>`), each teaching something:
labelled structure, process, graph with real values, or comparison. Accurate to the values in the text, legible wide and narrow,
with title, caption, alt text and a step-by-step description. Never decorative, never the same one twice. Render them and look.
A subject with no suitable renderer adds its own `kit/diagrams/<subject>-renderers.js` (see `kit/diagrams/BUILDERS.md`).

## Brief for a subject builder

- **Stay in your lane.** Write only under `content/drafts/builders/<your folder>/` (one lesson per `.txt`, path
  `<board-spec>/<ref>-<slug>.txt`), plus your own renderer file if you need one. Never edit `kit/courses/`, `published.js`, maps,
  manifest, tests or shared scripts. Drafts are not on the site: publishing is a later, gated step.
- **Never label a draft** AI-checked or Expert-reviewed (no TIER: line).
- **Never invent structure.** Work from the awarding body's current specification, downloaded and read by you. If you can't reach it,
  or your folder has no exam-board specification, say so. Don't commit specification text (copyright); paraphrase, and cite it in SRC:.
- **Sources.** At least 3 independent sources per topic, opened and read (`curl`, `scripts/content/fetchtext.sh`). Facts only; write originally.
- **Reuse first.** If `kit/courses/` already has a lesson teaching a point, record it instead of writing it again.
- **No exam-board specification for your folder?** Take your course's existing lessons in order and write upgraded versions to this bar
  as drafts (`upgrade/<lesson id>-<slug>.txt`, without REQ: lines; the checker's REQ complaint is then expected).
- **Boards:** AQA first, then Pearson Edexcel, OCR, Eduqas; GCSE before A level. WJEC, CCEA and SQA sites were opened on 2 Jan 2027.
- **A batch is 3 lessons.** For each: write, run the checker with `--png`, look at the drawings, fix until PASS, re-check every fact and
  sum against your sources, then `git commit` that lesson. Don't run `npm test` (shared 4-core machine). Don't push.
- **Also write** `content/drafts/builders/<your folder>/COVERAGE.md`: every specification you found for your subject (board, code, link),
  its point references, and for each one: existing lesson, drafted now, or not started.
- **Report back** in under 150 words: branch and commit, lessons drafted, coverage counts, anything blocked or doubtful.
