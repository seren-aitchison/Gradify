# Qualification tracks: how a student meets a curriculum

**Status:** decided 2026-12-05 by the owner. Applies to every subject, not only Biology. Implementation is phased (below);
phase 1 is AQA GCSE Biology (8461).

## The rule

> **Subject → qualification → exam board → curriculum topics → concepts → lessons.**
> The specification is the source of a course's requirements, never a place a student goes to.

A student studying AQA GCSE Biology sees one coherent course called *AQA GCSE Biology (8461)*, organised in the
specification's own topics (Cell biology, Organisation, …), with progress through it. They never see a unit called
"Specification lessons" or a lesson that is a specification statement. The specification decides what a lesson must
teach; it is not the lesson.

## Three layers, kept apart

| Layer | Purpose | Lives in (today) |
|---|---|---|
| **Knowledge library** | Every concept once, with its explanations, diagrams, questions and a form for each level (GCSE, A level, university). Osmosis exists once; its GCSE and A level teaching differ | `data/knowledge/` (knowledge engine, `docs/knowledge/README.md`) and the courses' lessons (`kit/courses/<subject>/notes/`), which are the library's teaching material |
| **Qualification curriculum** | One specification: its statements, tiers and flags ("biology only", Higher), and a map from each statement to the lesson, the exact teaching section, diagrams, questions, revision material and verification status | `kit/curriculum/` (registry `uk.js`, index `specs/`, maps `maps/`, `mapping.js`), and each lesson's `REQ: <ref> @<section>` lines |
| **Student learning track** | The ordered course a student enrols in: topics, lessons in teaching order, progress, assessments and exam date for one qualification | **New** (`kit/tracks/`, phase 1). Today the nearest thing is a course "path" (`PATHS` in a course's `syllabus.js`), which only selects units |

What each layer may do:

- A **lesson** is written for a level, not for a board. It names the requirements it teaches with `REQ:` lines, each
  pointing at the section that teaches it (`REQ: aqa-gcse-biology:4.1.1.1.a @1`). Board-specific material (a required
  practical, a named example only one board asks for) is a separate section or lesson that only that board's track includes.
- A **track** chooses and orders lessons for one qualification and groups them under its specification's topics. It
  never copies a lesson. Two tracks that need the same teaching at the same level use the same lesson.
- **Coverage** is computed from the maps and `REQ:` lines, never claimed by hand (`mapping.js` rules unchanged:
  proposals are never coverage; only a named reviewer's decision verifies a link).

## What students see

```
Biology (subject home)
  GCSE Biology            AQA (8461) · Pearson Edexcel · OCR · WJEC Eduqas · CCEA
  GCSE Combined Science   AQA Trilogy · Pearson Edexcel · OCR · …
  A level Biology         AQA · OCR · Pearson Edexcel · WJEC · CCEA
  International           Cambridge IGCSE · IB Biology · …
  Explore all of Biology  the whole library, by theme (today's course view)

AQA GCSE Biology (8461)            course progress 0%
  1. Cell biology                  Cell structure, transport and division
  2. Organisation                  Digestive system, heart and plant tissues
  3. Infection and response        Pathogens, immunity and medicines
  4. Bioenergetics                 Photosynthesis and respiration
  5. Homeostasis and response      Nervous and hormonal coordination
  6. Inheritance, variation and evolution
  7. Ecology
```

Each topic opens into its concepts and lessons, practice, exam questions and revision. "Where you stand" against the
specification (the existing Specification Mastery tab, `docs/SPEC-MASTERY.md`) becomes part of the track, not a
separate destination. Curriculum editors and reviewers keep their own internal view of the map (`docs/curriculum/`).

## Separate Biology and Combined Science

AQA GCSE Biology and AQA Combined Science: Trilogy are different tracks with different requirements, progression and
assessments. Trilogy's biology content is mostly a subset of the separate science, so its track reuses the same lessons
wherever the requirement and level match, and leaves out the separate-science-only content (the specification index
already flags each "biology only" statement). Its exams, grade boundaries and paper structure are its own. Content is
never duplicated to make a second track.

## Enrolling in several tracks

A student can enrol in several tracks at once (GCSE Biology and GCSE Chemistry; or a student moving from GCSE to A
level). Progress is stored once, per lesson and objective, so it is shared automatically:

- A lesson that two tracks both include counts in both: finishing it once moves both.
- Mastery evidence (answers, BKT per lesson) is already per lesson, so it is shared the same way.
- Overlap is counted only where it is genuinely the same learning: the same lesson, or two lessons the map records as
  teaching the same knowledge item at the same level. A GCSE lesson never counts towards an A level requirement that
  needs the A level form of the concept.
- Each track keeps its own assessments, exam date, plan and specification standing.

## Phases

1. **AQA GCSE Biology (8461) track.** A track file (`kit/tracks/aqa-gcse-biology-8461.js`) with the seven topics from the
   specification index, each listing its lessons in teaching order; a "Choose your qualification" step on the Biology
   page; a track view with topic progress; Learn and Smart Plan following the track; the Specification Mastery tab
   inside it. The gold lesson (4.1.1.1, today `u15-01`) becomes the first lesson of 1. Cell biology, and the
   "Specification lessons" unit disappears from student navigation (its lessons stay in the library). Tests: no
   student-facing unit or lesson is named after a specification; every track lesson exists and is written; every
   `REQ:` points at a real statement and section.
2. **The rest of AQA GCSE Biology**, written to the gold lesson's standard, topic by topic, with coverage reported
   from the map as each lands.
3. **Enrolment.** A learner's enrolments (track and exam date) stored with their profile; several at once; shared
   progress as above; the study picker enrols rather than only browsing.
4. **AQA Combined Science: Trilogy** (reusing phase 2's lessons), then other boards and A level for Biology.
5. **Every other subject**, the same way: Chemistry, Physics and Maths first.
