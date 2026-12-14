# Gradify full-site audit, 14 December 2026

This audit covers four questions:

1. How much of the site is mapped to an exam specification?
2. Which learning features exist, and how good are they?
3. How many lessons have diagrams?
4. How good are those diagrams?

Every number was measured from the repository at this commit. The sources were:

- the lesson notes in `kit/courses/*/notes`;
- `kit/curriculum`;
- `kit/diagrams/manifest.json` and the plans;
- `kit/learning`.

I also walked lessons in a headless browser at phone and desktop sizes, and checked diagram contact sheets by eye. I could not test the AI and account features live, because this environment's network blocks the backend (Supabase). Those features are judged from code and docs only.

## Summary

| Area | Verdict |
|---|---|
| Content volume | **Large.** 10,811 lessons in 34 courses, about 3.4M words. Every lesson cites a source. |
| Spec mapping | **Thin and unverified.** 1,544 of 9,489 extracted AQA statements are mapped (16%), all in Biology and Chemistry. All 1,544 were confirmed by AI; **none were checked by a person**. |
| Expert review | **None.** 0 lessons are marked Expert-reviewed. 699 are marked AI-checked. |
| Diagrams | **17% of lessons** (1,786) have one, but they sit in 6 courses. **28 of 34 courses have no diagrams.** The diagrams are accurate and machine-checked, but often plain; only 11–16 have human approval. |
| Learning engine | **Well built and honestly labelled.** It uses FSRS-5 spaced repetition plus mastery tracking (BKT). The mastery model was fitted on *simulated* learners, not real answers. |
| Questions | **30% of the 30,436 multiple-choice questions can be guessed** because the right answer is clearly the longest option. |
| Lesson player | **Good structure, thin teaching.** The step-by-step player works well. Teaching text is short bullet points (about 317 words per lesson; 200 in Physics). |

## 1. Spec mapping

### What exists

| Item | Count |
|---|---:|
| AQA specifications extracted to JSON (`kit/curriculum/specs`) | 28 |
| Statements in those specs | 9,489 |
| Specs with a lesson mapping | **4** |
| Statements mapped to lessons | **1,544 (16%)** |
| Of those, confirmed by a person | **0** |
| Lessons carrying `REQ:` spec references | 699 (6.5% of all lessons) |
| Specification Mastery views live on the site (`#/spec`) | 1 (AQA GCSE Biology 8461) |

The four mapped specs:

| Spec | Statements mapped | Full / partial | Status |
|---|---:|---|---|
| AQA GCSE Biology | 475 | 475 / 0 | AI-confirmed |
| AQA GCSE Chemistry | 439 | 439 / 0 | AI-confirmed |
| AQA A-level Biology | 264 | 253 / 11 | AI-confirmed |
| AQA A-level Chemistry | 366 | 366 / 0 | AI-confirmed |

The other **24 specs (7,945 statements)** have only automatic keyword-match suggestions (BM25 "matcher v2") and nothing confirmed. These include GCSE and A-level Physics, GCSE and A-level Maths, and every non-science subject. Physics has 1,308 lessons and Maths 1,077, the two largest courses, yet neither has a confirmed mapping.

Only Biology (59% of its lessons) and Chemistry (23%) carry `REQ:` lines. No other course carries any.

### What the site claims publicly

`kit/curriculum/coverage.js` claims nothing at the "verified" level, which is honest:

- **Mapped:** Law→SQE and Nursing→NMC. Both are mapped by topic structure only, and the site already says they are "not yet checked against the published specification".
- **Aligned:** the GCSE, Maths, Computing, Pharmacy (GPhC) and Medicine (MLA) courses. Aligned means written to the syllabus but not mapped statement by statement.

**Inconsistency:** the AQA Biology and Chemistry maps, the most complete mapping on the site, appear in no `coverage.js` claim.

### Mapping verdict

The tooling is good: extraction, matching, a review store with statuses and the Specification Mastery view. The mapping itself is a pilot. It covers 2 subjects, AI only, with no human check. The site does not over-claim, but "mapped to spec" could not yet be stated for Physics, Maths or any non-science course.

## 2. Diagrams: how many lessons have them

| Measure | Value |
|---|---:|
| Diagrams in the manifest | 1,871 |
| Diagram placements in lessons | 2,844 |
| Lessons with at least one diagram | **1,786 / 10,811 (16.5%)** |
| Lessons with an interactive lab | 571 (5%) |
| Lessons with any visual (diagram or lab) | 2,208 (20%) |
| Lessons on visual topics (anatomy, processes, graphs and so on) that have a visual | 651 / 2,116 (**31%**, up from about 8% in November) |

### By course

| Course | Lessons with a diagram | Visual topics with a visual |
|---|---:|---:|
| Chemistry | 84% | 93% |
| Biology | 50% | 58% |
| Maths | 38% | 40% |
| Business | 37% | 43% |
| Physics | 24% | 31% |
| GCSE | 11% | 10% |
| **The other 28 courses** | **0%** | 0–44%, from labs only |

The gaps that matter most are where the subject is visual by nature:

- **Nursing:** 0 of 81 visual-topic lessons have a visual.
- **Medicine:** 4% of 71.
- **Veterinary:** 7% of 61.
- **Dentistry:** 0 of 55.
- **Pharmacy:** 2% of 66.
- **Engineering:** 12% of 52.

Anatomy, physiology and pathway diagrams are what students of these courses most need.

The diagram plans (`scripts/diagrams/coverage.mjs`) show that the science courses were planned deliberately:

- Biology: 174 of 391 planned lessons have a diagram, and 174 were deliberately skipped.
- Physics: 317 of 1,134, with 763 skipped.
- Maths: 413 of 894, with 447 skipped.
- Chemistry: 361 of 410.
- Business: 65 of 72.

Several planned diagrams need a renderer that doesn't exist yet: HR diagram, Bloch sphere, quantum circuits and phase portraits. **The other 28 courses have no diagram plan at all.**

Note: the corpus-audit "visual gap" figure (93%) counts only labs, not diagrams. It now overstates the gap and should be updated.

## 3. Diagram quality

### Process and checks

- Every diagram is generated from code (about 100 renderer types). Each one carries a title, caption, alt text and a step-by-step text description, which is excellent for accessibility.
- Each diagram passes 5–16 automatic checks, and 0 currently fail.
- Status: 1,856 validated (automatic checks only), 4 AI-reviewed, **11 human-approved**. That is 16 placements counting reuse, under 1% of the total.
- The November independent review rejected the one law diagram and found errors in the Br₂ and free-body diagrams. Those were fixed, but they show that automatic checks alone miss real errors.

### By-eye review of sampled contact sheets

**Strengths:**

- The visual style is consistent and clean across subjects.
- The numbers I checked are correct, for example reflectance of silicon 31% and diamond 17%.
- Chemistry mechanisms (for example SNAr) are clear and well laid out.
- The descriptions and alt text are better than most commercial resources.

**Weaknesses:**

- **Many diagrams have low teaching value.** A large share are plain formula plots, such as ln[A] against t or a tunnelling decay curve. They show an equation the student already has, rather than explaining something. The graph renderer alone makes 585 diagrams.
- **Small text and wasted space.** In the wide layouts, labels are often small relative to the canvas, and some diagrams are mostly whitespace.
- **Some "diagrams" are text boxes.** For example Herzberg's two-factor theory and the CRISPR flowchart: these could be bullet lists.
- **Rendering defects found:**
  - shell capacity draws a continuous curve for a quantity that only takes whole numbers (n), and the top is clipped;
  - in the tunnelling diagram, the label overlaps the line.
- **Anatomy drawings are basic schematics** (brain, urea cycle, vein valves). The "anatomy" renderer (494 diagrams) is partly a catch-all for icon-card process grids. Simple schematics suit GCSE but are weak for Medicine, Nursing, Dentistry or Vet, if those are added.
- **Chemical structures are drawn small** inside larger figures.

**Diagram verdict:** the diagrams are accurate, accessible and consistent, and the pipeline is strong. The weak points are:

- only about 1% have had a human look at them;
- a sizeable share are plots that add little;
- the health and professional courses, which need visuals most, have none.

## 4. Learning features and how good they are

### Lesson content

| Measure | Value |
|---|---:|
| Lessons | 10,811 in 34 courses |
| Teaching words per lesson (mean) | 317; Physics 200, Pharmacy 199, Maths 221 |
| Lessons with a source (`SRC:`) | 100% |
| Lessons with no worked example | 1,754 (16%) |
| Multiple-choice questions | 30,436 (about 2.8 per lesson) |
| Flashcards | 48,433 (about 4.5 per lesson) |

The lessons with no worked example are concentrated in a few courses:

- **Nursing:** 100% have none.
- **Law:** 96%.
- **Pharmacy:** 80%.
- **Biology:** 54%.
- All other courses: 0–2%.

For Law and Nursing this matters, because applying rules to a scenario *is* the exam.

Flashcards are uneven. Japanese, Primary, Professional, Research, University and Veterinary have only 2 per lesson; History has 9.5.

### Question quality

**30% of multiple-choice questions (9,050) are guessable:** the correct answer is at least 30% longer than every wrong option. This is only slightly better than November (33%).

- Worst: Art 51%, History 42%, Design 40%, Investing 40%, Physics 38%, Nursing 37%, Literature 38%, Health 38%.
- Best: Spanish 9%, Careers 11%, Primary 12%.

Guessable questions inflate scores. Mastery tracking then marks topics as known too early.

### Lesson player (tested in the browser)

The November finding of "a 13,000px page with the lesson buried" is out of date. A lesson is now a step-by-step player, about 9 steps of roughly 2 phone screens each:

1. "By the end you can" objectives.
2. A "Before you start" check. You must answer it, but it is not scored against you.
3. Concept chunks, each with its diagram inline.
4. "Check your understanding": an open answer, then the model answer.

The page also offers Explain it differently, Talk it through and Save to my notes. This is a good design: short chunks, retrieval first, and you cannot click straight through.

Problems:

- On a phone, the sticky Continue button covers the 4th answer option.
- The teaching inside each chunk is terse: about 4 bullet points per concept in, for example, Gases. It reads like revision notes rather than a first explanation. That works for revision, but is thin for learning a topic the first time.

### Memory and mastery engine (`kit/learning`)

- **Spaced repetition:** FSRS-5 with its published default parameters, a sound modern choice. It is not yet tuned on Gradify's own review data.
- **Mastery:** Bayesian Knowledge Tracing per skill. It feeds the mastery map, topic status and Specification Mastery.
  - **Its parameters were fitted on simulated learners:** 9,533 answers from 80 simulated students, log loss 0.63.
  - The code labels this "provisional until fitted on real answers", which is honest. Until it is refit, the mastery percentages shown to students are model estimates, not something proven on real students.
  - Combined with the 30% guessable questions, mastery will tend to read high.
- **Motivation:** XP, quests, achievements and Momentum all work.

### Other features (from `docs/EXPERIENCE-INVENTORY.md` and code; AI and backend not testable here)

| Feature | State |
|---|---|
| Courses, search, topic status | Working |
| Notes Studio, mind maps | Working |
| AI tutor ("Talk it through", "Explain it differently") | Built; **not tested**, backend blocked from this environment |
| Notes→flashcards, cloud sync | Built; **not tested**, same reason |
| Concept graph | 4 courses; **missing for 30** |
| Labs | 242 across courses; 571 lessons place one; many courses have 0 |
| 3D models | Working, few |
| LifeOS planner | Working; the tour still uses example data ("Alex") |
| Social, leaderboards | Not built |
| Preferences | Per device only |
| Native apps | None |

## 5. What to do, in order of value

1. **Fix guessable questions.** Rewrite the 9,050 questions whose right answer is the long one, starting with Art, History, Design, Physics and Nursing. Then add a build test that fails when the length gap exceeds 30%. This is cheap, and it directly fixes inflated mastery.
2. **Get human review into the loop.**
   - Have a subject expert sign off a sample of Biology and Chemistry mappings and lessons. Start with 50 statements and 50 lessons per subject, and record the result as `verified`. That turns "AI-confirmed" into a claim the site can make.
   - Do the same for a sample of diagrams.
3. **Map Physics and Maths.** These are the two largest courses, and the extracted specs already have proposals waiting to be confirmed.
4. **Diagrams for the health courses.** Write diagram plans for Nursing, Medicine, Vet, Dentistry and Pharmacy, which together have 283 visual-topic lessons with almost no visuals. This needs a better anatomy renderer or licensed or commissioned artwork. The current schematics won't be enough.
5. **Worked examples for Law, Nursing and Pharmacy.** Add scenario-based examples to the 1,754 lessons without one.
6. **Refit the mastery model on real answers** once there is enough logged data. Until then, consider showing mastery as a range or as "estimated".
7. **Diagram polish:**
   - set a minimum label size;
   - draw whole-number quantities as points or steps, not curves;
   - fix the shell-capacity and tunnelling defects;
   - retire or replace low-value formula plots and text-box diagrams.
8. **Small fixes:**
   - stop the phone Continue button covering the 4th option;
   - update the corpus-audit visual-gap measure to count diagrams;
   - add the AQA Biology and Chemistry maps to `coverage.js` claims once they are verified.
