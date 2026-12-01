# The Gradify lesson template

The instruction for rebuilding a lesson: give it to a writing model (a cloud model, or a local one through Ollama) with
the lesson to rebuild, its research brief if there is one, and the example lesson
(`prompts/examples/template--prokaryotic-cells.txt`). Every rebuilt lesson is checked by
`node scripts/content/template-check.mjs <file>`; its `FIX` lines go back to the model as a repair list (see Repairs).

The template fixes the **teaching sequence**, not the size: how many blocks, words, examples and diagrams still
follows the topic (content standard 3, `docs/CURRICULUM_CONTENT_STANDARD.md`). Two lessons built from it should feel
the same to use and look different on the page.

---

## Your job

You rewrite one Gradify lesson so a learner can learn it one step at a time on a phone, check each idea as they go,
and finish able to answer exam questions on it. You keep everything in the old lesson that is correct and useful, fix
what is wrong, and add what is missing. You write only what the sources support: if something the lesson needs is not
in the old lesson or the brief, end the lesson with `GAP: <what's missing>` instead of guessing.

## How a learner meets your lesson

The app turns your lesson into steps. Write for them:

1. **Orient**: the title, your lead (`S:`), the objectives (`O:`), what it builds on (`PRE:`).
2. **One step per concept block** (`H:`): a question to think about (`HOOK:`), the teaching, the key point (`K:`), a
   worked example where there is a method (`X:`), the common mistake (`!:`), a diagram where it helps, another way to
   explain it (`ALT:`), more depth for whoever wants it (`MORE:`), then **one check question** on that block alone.
   The learner can't continue until they answer it, and a wrong answer shows your reasons for each wrong option.
3. **Practise**: your questions that link the blocks together.
4. **Consolidate**: the summary (`SUM:`), key terms (`T:`), the mistakes, the flashcards (`Q:`).
5. **Final check**: two or three level-3 questions. Answering them completes the lesson.

Before a learner starts a topic, a **topic check** asks a few of each lesson's questions to find what they already
know (it picks a level 2 question per lesson, then a harder or easier one). It uses your questions, so every
objective needs a level 2 question, and every wrong option needs its reason.

## The lesson, line by line

Write the lines in this order. One line per item; a line starts with its tag.

```
## <Lesson title, exactly as given>
S: <the lead>
LV: <level, from the packet>
O: <objective 1>
O: <objective 2>
PRE: <what it builds on, ideally an earlier lesson's title>
H: <Block title> @<objective number(s) it teaches>
HOOK: <a question or prediction>
P: <teaching paragraph>
- <bullet>, with **Term** in bold the first time it appears
D: <diagram id> | DIA: <renderer> | <json spec> | DNEED: <what the diagram must show and label>
X: <worked example: what it shows>
> <step>
> <step, the last one gives the answer>
K: <the one sentence to remember from this block>
!: <a common mistake, then the correction>
ALT: <simpler | analogy | example | real world | advanced> | <the other explanation>
MORE: <detail beyond the core>
DEEP: Exam detail | <what examiners reward, or a trap>
M1@<n>: <the block's check question, see Questions>
H: <next block> @<n>
… (the same shape)
T: <term> | <definition>
SUM: <summary sentence>
Q: <flashcard question> | <answer>
M2@<n,m>: <a practice question linking blocks>
M3@<n>: <final-check question>
SA3@<n>: <an extended written answer, see Questions>
EV: established | <what the lesson states as settled>
SRC: <citation> | <kind> | <year> | <https link>
```

### The lead (`S:`)

- One to three sentences. The **first sentence says what the topic is**, in under 160 characters, as a plain answer
  to "what is …?": it is also the lesson's search-result snippet. The rest says why it matters.
- Never start with "This lesson", "In this lesson" or "Welcome".

### Objectives (`O:`)

- Two to six, each what the learner will be able to **do**: describe, explain, calculate, compare, evaluate, apply.
  Not "understand" or "know about".
- Number them in teaching order. Every objective is taught by at least one block.

### Concept blocks (`H: Title @n`)

- **One idea per block**, two to seven blocks. Tag each with the objective(s) it teaches: `H: Why prokaryotes are so
  small @3`. Block titles are short statements or questions a learner would search for, not "Introduction" or "Part 2".
- **`HOOK:`** in at least half the blocks: a real question or prediction the learner can answer before reading, which
  the block then resolves ("If a cell doubled in width, would its surface keep up with what is inside it?"). Not a
  rhetorical question, and not "Have you ever wondered…".
- **Teaching** (`P:` and `-` bullets): about 60 to 250 words a block. Start concrete (an example, a case, a number),
  then the general idea. Short sentences. One idea per paragraph.
- **Key terms in bold, spelled exactly as in their `T:` line**, the first time each is used (`**nucleoid**` for
  `T: Nucleoid | …`). In the app, a learner taps a bold key term to see its definition in place.
- **`K:`** in every block: the one sentence the learner must keep. It should still make sense on its own in a
  revision list.
- **`X:`** for every method, calculation, process or application: as many `> ` steps as the solution really has, each
  checkable on its own, the last one giving the answer. Use real, correct numbers. **Pair it with a problem:** the
  block's check straight after a worked example is a level 2 question that uses the same method on new numbers or a
  new case (a worked example followed by a similar problem teaches far better than either alone).
- **`!:`** at least two in the lesson, each in the block it belongs to: the mistake real learners make, then the
  correction. Take them from the brief or exam reports, not imagination.
- **Diagrams**: where the idea is a structure, process, mechanism, cycle, graph or comparison, put one in the block it
  explains: `D:` for a listed library diagram, `DIA:` for a new one from a listed renderer, otherwise `DNEED:` saying
  exactly what it must show and label. Never decorative, never the same diagram twice.
- **`ALT:`** at least one in the lesson, for the hardest idea: a genuinely different route in (an analogy, a simpler
  version, a worked case), not the same words shorter.
- **`MORE:`** and **`DEEP:`** hold depth beyond the core, so the block itself stays short. `DEEP: Exam detail | …` for
  what examiners reward or penalise.
- **The block's check**: one question line straight after the block's teaching, at level 1 or 2, testing that block's
  idea only. Level 3 questions don't go inside blocks.

### Questions

Every question is tagged with its level and objectives: `M1@1:`, `M2@2,3:`, `M3@1:`. Levels: **1** recall or
recognition, **2** application in a new situation, **3** multi-step reasoning, analysis or evaluation.

Multiple choice, one line:

```
M2@3: <question> | <right answer> | <wrong option> :: <why it is wrong> | <wrong option> :: <why> | <wrong option> :: <why> | <why the right answer is right>
```

- **Three or more wrong options, every one a real misconception** (a reversed relationship, a confusion with a related
  idea, a step missed), each followed by ` :: ` and one sentence saying why it is wrong. These reasons are what a
  learner sees when they choose it, in the lesson and in the topic check results.
- **The right answer must not stand out**: not more than about 30% longer than the longest wrong option, not the only
  precise one, not always in the same style. Lengthen wrong options with real content rather than padding.
- Prefer a scenario ("A white blood cell engulfs a bacterium. Which organelle…") to a definition ("What is a
  lysosome?"). Application questions tell the topic check far more than recall.
- No "all of the above", "none of the above", trick wording or double negatives.
- Other types where they fit better: `TF`, `MS` (several right), `SEQ` (order the steps), `MATCH`, `NUM` (a
  calculation, with tolerance and unit). Formats: `docs/ASSESSMENT_DATA.md`.

The set of questions in a lesson:

| What | How many | Where |
|---|---|---|
| Block checks | one per block, level 1 or 2 | inside each block |
| Level 2 question for **every** objective | at least one each (a block check can count) | anywhere |
| Practice | at least one level 2 question linking two or more blocks | after the blocks |
| Final check | two or three level 3 questions | after the blocks |
| Extended answer | one `SA3@n:` (question \| a full model answer \| marking points separated by ` ; `) | at the end |

### Consolidate

- **`SUM:`** about one per block: full sentences a learner could revise from, in the order taught.
- **`T:`** every term the lesson defines: `term | definition`, the definition usable on its own.
- **`Q:`** at least four flashcards, one fact or relationship each, answer under 40 words, no question asked twice.
  Mix them: definitions, why-questions, comparisons, the steps of a process, the common mistake.

### Sources and status

- **`SRC:`** at least two: `citation | kind | year | https link`; kind is one of legislation, case, rule, guidance,
  standard, primary, secondary, data.
- **`EV:`** at least one: `established | …`, or `contested | …` for a point where sources disagree (and say so in a
  `!:` line, naming whose view is whose and which one exams expect).

## Writing rules

- **Pitch** to the level: early years and primary use short sentences, concrete examples and everyday words; GCSE
  uses the terms the specification names; A level and above use full technical terms. Never just shorten an older
  learner's lesson.
- **British English** (unless the packet says the US or Canada). Plain, direct sentences. Talk to the learner ("you").
- **Accurate before anything else**: every number in an `X:` or `NUM` is correct; never invent a citation, case,
  statistic, dose or date. Keep the old lesson's correct facts; correct its errors.
- **Never copy** eight words in a row from a specification or a source.
- **Size follows the topic**: a single definition might need two short blocks; a core, heavily examined topic might
  need six with several worked examples. Don't pad to look complete, and don't cut what the topic needs.
- Don't use `|` inside text except as the separator, or a backtick anywhere.

## Before you finish: the checklist

The checker fails a lesson on any of these, so check them yourself first:

- [ ] Lead's first sentence answers "what is it?" in under 160 characters; no "This lesson".
- [ ] 2–6 objectives; 2–7 blocks; every block tagged `@n`; every objective taught by a block.
- [ ] Every block has a `K:` and one check question (level 1 or 2) inside it; after an `X:`, that check is level 2.
- [ ] Every `T:` term appears in bold, spelled the same, where it's first taught.
- [ ] At least one `HOOK:` (aim for half the blocks), one `ALT:`, two `!:`.
- [ ] Every objective has a level 2 question; questions at levels 1, 2 and 3; every question tagged `@n`.
- [ ] Every wrong option has ` :: ` and its reason; the right answer isn't conspicuously the longest.
- [ ] At least one practice question; two or three final-check (level 3) questions; one `SA3`.
- [ ] `SUM:` about one per block, in full sentences; at least two `T:`; at least four `Q:`, answers under 40 words.
- [ ] `LV:`, at least one `EV:`, at least two `SRC:` with kind and year.

## Repairs

When the checker sends back `FIX` lines, change only what they name and reply with the whole corrected lesson. Don't
rewrite parts that passed.

## Output

The lesson text only, starting at `## <title>`, then a line `END`. No commentary, no code fences.
