# Gradify AI: product specification

**Your entire education. One intelligent system.**

This is the overarching specification for Gradify AI. It says what the product is, who gets it, what works on which
device, what already exists and what gets built in what order. Where an older document disagrees about the product,
this one wins. For how the running AI controls work today, `docs/AI.md` still describes the code.

Written 27 December 2026 from the repository on that day.

## 1. The standard

> Could someone use Gradify as their main place to learn a new subject, go from beginner to advanced, prepare for
> exams, do research and practise real skills, without needing five education subscriptions?

Gradify AI is not a chat box beside the product. It is one learner record and one knowledge engine, used by every
screen. The test of any feature is whether it reads from and writes back to those two.

The loop every feature serves:

1. The learner uploads a lecture on gene expression.
2. Gradify maps it to concepts it knows.
3. The tutor teaches it, and finds that transcription factors aren't understood.
4. It teaches that prerequisite, with a diagram.
5. It makes cards and questions, each traceable to a source.
6. The learner answers. Mastery changes because of the answers, never because of time spent.
7. Smart Plan books the next review.

## 2. Decision: Gradify AI is on paid plans only

**Gradify AI** means any feature that sends the learner's material or question to an AI model. Free gets none of it.

Features that run on the device or are written by people stay where they are today, including Free's limits:
courses, lessons, labs, spaced repetition, the voice quiz (browser speech), lecture recording and "Ask your notes"
search. They cost nothing per use, and they are not sold as AI.

Plan names, and the ids the code uses (**they differ; do not mix them up**):

| Sold as | Price a month | Id in code and database | Gradify AI |
|---|---|---|---|
| Free | £0 | `free` | None |
| Gradify Pro | £10 | `plus` | Yes, standard allowance |
| Gradify Ultra | £15 | `pro` | Yes, higher allowance |

### Built in Phase 0 (not yet merged, migrated or switched on)

Free gets no AI, Pro gets an allowance, Ultra a larger one, enforced in the database
(`20270101090000_ai_paid_only.sql`). The free 7-day reverse trial unlocks Pro's other features but not AI. Consent is
asked before first use, and every answer can be rated or reported.

### Capabilities by plan

| Capability | Free | Pro | Ultra |
|---|---|---|---|
| AI tutor, explanations, AI study packs and quizzes | None | Yes | Higher allowance |
| Course Brain answers across your material | Search only | Yes | Higher allowance |
| AI study guides, audio scripts, source checking | None | Yes | Higher allowance |
| Voice tutor (conversation with a model) | None | Short allowance | Higher allowance |
| Research intelligence | None | Yes | Higher allowance |
| Strongest models | None | Limited | Higher allowance |
| Flashcards, lessons, labs | As today | Unlimited | Unlimited |
| Mock exams and question banks | None | Yes | Yes |
| Smart Plan | Manual planning | Yes | Yes |
| Browser extension, Mac app | See section 7 | See section 7 | Yes |

**Never say "unlimited" about anything that calls a model.** Show the number. Every AI use has an allowance and a
monthly fair-use cap.

### Monthly allowances (starting figures, changed by editing a row)

| Use | Free | Pro | Ultra |
|---|---|---|---|
| Tutor conversations | 0 | 25 | 60 |
| Explanations | 0 | 15 | 40 |
| Study packs from your material | 0 | 3 | 8 |
| AI-written quizzes | 0 | 5 | 12 |
| Study tools | 0 | 10 | 30 |
| Recording-to-text, minutes | 0 | 120 | 300 |
| Turns in one tutor conversation | 0 | 20 | 30 |
| Characters of notes in one request | 0 | 80,000 | 120,000 |
| Fair-use cap on model cost | £0 | £3.50 | £7.50 |

Ultra's figures are more than twice Pro's, so that it is clearly the bigger plan. Costs and margins are in
`docs/AI-COSTS.md`: estimates from Gradify's real prompts, not measurements of use. Keeping £10 and £15 works on
those estimates; app-store subscribers leave the least.

Ultra does not yet have any capability Pro lacks, only more of everything. The way to add one is there
(`not_in_plan`), and voice and research are the natural first.

## 3. Klar: the benchmark

klarlabs.ai could not be opened from the build environment, so this comes from web search results of its pages.
**Check it in a browser before relying on it.**

| Klar, as described | Gradify's answer |
|---|---|
| Course workspaces built from slides, PDFs, recordings, YouTube and notes | Course Brain (partly built) |
| Answers grounded in those sources with clickable citations | Required everywhere (section 6) |
| Practice tests with grading | Exams tied to official specifications |
| Flashcards with spaced repetition | Built (FSRS) |
| Podcasts from sources, two hosts | Built as a script read by the browser's voice; studio audio to build |
| Inline interfaces such as exams and voice agents | Labs and diagrams (built); voice tutor to build |
| Automatic model choice | Per-feature routing (built), task routing to build |
| Shared courses | Classes (built), shared workspaces to build |
| Free tier with daily limits; Pro $19 a month with a 30-day trial | No free AI; Pro £10, Ultra £15 |

Not confirmed either way: Klar's platforms (iPhone, Android, Mac, extension) and mind maps.

Paid-only means someone comparing the two can try Klar's AI free and cannot try Gradify's. A free trial would answer
that; `TRIAL_DAYS` in `kit/data/billing.js` already supports one and is off.

### The wider field, and what to take from it

From the owner's research (27 December 2026). **None of these descriptions has been checked from this repository**;
try each product before copying a mechanic.

| Product | The mechanic worth having | Where Gradify stands | When |
|---|---|---|---|
| NotebookLM | Quote-level citations from your own files; audio overviews | Cards are scored against the notes; answers carry no anchors | 1 |
| Klare AI | Re-teaches a lecture, flags what matters for the exam, a second pass for missed points | Packs get a second-model card review, not a coverage audit | 1 |
| Khanmigo | Holds back the answer; finds the missing prerequisite | Socratic and diagnose modes exist; no prerequisite step | 1 |
| Morso | A question before the explanation continues | Lesson checks exist; the tutor doesn't pace by them | 2 |
| RemNote | A note becomes a card in place, on a spaced schedule | Notes and FSRS exist; cards from a tutor chat don't | 1 |
| StudyFetch, Knowt, Coconote, Mindgrasp, Turbo AI | Recording, PDF or video to pack and practice test | Built, with recording-to-text off | 1 |
| StudentHub | On-device lecture transcription with a planner | Planner exists; transcription is server-side | 2 |
| StudyPrime, SketchMind, StudySim, Penseum | A narrated whiteboard drawn step by step, with voice | Diagrams and labs are interactive, not drawn and narrated live | 4 |
| ChatGPT Study Mode, Gemini Guided Learning | Guided steps across any subject | Grounded in Gradify lessons and the learner's notes | 2 |
| Brainly, Gauth | Photo of homework to steps | Photos become notes; marking takes typed answers | 2 |

Ideas to build, in order:

1. **Learner intelligence service** (`docs/architecture/LEARNER-INTELLIGENCE.md`), including "step back to this
   prerequisite" after two misses on one idea. Never writes mastery evidence.
2. **Attempt first:** a guess, a first step or a photo of working before the next hint.
3. **Citations that open the passage,** and a coverage check of notes against the course: covered, thin, missing.
4. **Save cards after a session.** Suggested in the same reply where possible, so it isn't a second model call.
5. **Ultra's own features** (proposed): photo of a written answer marked point by point, and "explain it back"
   aloud. Then the narrated board.

Cautions on those ideas:

- **Mark schemes belong to the exam boards.** Mark against Gradify's own marking points unless a board has licensed
  theirs.
- **On-device transcription is native app work,** and the website can't count on it: browser speech recognition
  listens live, not to a file, and may send audio to the browser's maker. It doesn't remove the server route.
- **Explain-it-back costs transcription and a model call** each time.
- **A parent or teacher summary shares a child's data** and needs its own consent design.
- **Age:** 13 and over, asked with consent (built). Checking age properly is a bigger job.

## 4. Devices

One codebase: the website, shipped inside the iPhone and Android apps (Capacitor). One account, one record. A device
changes the layout and what is offered for creating; it never changes what you own or your plan.

- **Phone** (iPhone, Android, app or browser): short sessions, one thing on screen, thumb reach.
- **Tablet** (iPad, Android tablet): two panes, pen and touch.
- **Web** (laptop, desktop): everything.

Marks: **Full** works completely. **Adapted** does the same job with a different layout. **Light** means use and
review, with the heavy authoring on a bigger screen. **No** means not offered there.

| Feature | Phone | Tablet | Web |
|---|---|---|---|
| AI tutor, Socratic questioning, diagnosis | Full | Full (lesson beside tutor) | Full |
| Voice tutor and voice quiz | Full (best here) | Full | Full |
| Audio learning and podcasts | Full, with screen off | Full | Full |
| Flashcards and spaced repetition | Full (best here) | Full | Full |
| Quizzes and knowledge checks | Full | Full | Full |
| Mock exams, multiple choice and short answer | Full | Full | Full |
| Mock exams, essays and full timed papers | Light (read, mark, review; write with a warning) | Adapted (keyboard or pen) | Full |
| Study guides and revision notes: reading | Full | Full | Full |
| Study guides and notes: editing | Light | Adapted | Full |
| Capture: photo of notes, record a lecture, share a link in | Full (best here) | Full | Adapted (upload) |
| Course Brain: ask questions of your material | Full | Full | Full |
| Course Brain: organise, bulk upload, map to a curriculum | Light (add one, move, rename) | Adapted | Full |
| Citations and evidence tracing | Adapted (tap to open the passage) | Full (source alongside) | Full |
| Diagrams and visual explanations | Adapted (full screen, pinch, zoom buttons) | Full | Full |
| Simulations, 3D anatomy and molecules | Adapted where it fits; dense ones Light | Full | Full |
| Knowledge graph | Light (one concept and its neighbours, as a list) | Adapted | Full map |
| Mastery and progress | Adapted (what to do next first) | Full | Full |
| Detailed analytics | Light | Adapted | Full |
| Smart Plan: today, tick off, move, reminders | Full (best here) | Full | Full |
| Smart Plan: term planning, timeblocking, calendar import | Light | Full | Full |
| Programming labs | Light (read, predict, fix a few lines) | Adapted (with keyboard) | Full |
| Maths, statistics, chemistry and biology exercises | Adapted | Full | Full |
| Data analysis and computational experiments | No | Light | Full |
| Research: find, read, save, summarise a paper | Adapted | Full | Full |
| Research: synthesis, references, critical appraisal | Light (review) | Adapted | Full |
| Collaboration: join, answer, comment | Full | Full | Full |
| Collaboration: run a class or manage a shared course | Light | Adapted | Full |
| Home screen widget (due cards, next block) | To build | To build | No |
| Browser extension | No | No | Desktop browsers only |
| Mac app | No | No | Mac only |

Rules that apply to every screen:

- Nothing is gesture-only or hover-only, and no page scrolls sideways (`docs/MOBILE.md`).
- A thing that is Light or No on a phone says so and offers "Continue on your computer" through the existing
  cross-device tabs (`kit/ui/workspace.js`). It never shows a broken screen.
- Offline: cards, downloaded lessons and audio work. Anything that calls a model says it needs a connection.

## 5. The product: eight areas

One navigation on every device. On a phone the bottom bar holds Today, Tutor, Study, Courses and More; on tablet and
web all eight are visible.

State: **Built** (in the repository and tested), **Part**, **To build**. Built does not mean live: see section 8.

| Area | Capability | State | Where it is, and what is missing |
|---|---|---|---|
| Tutor | Explain, Socratic, examiner, challenge, diagnose, connect, coach | Built | `course-tutor`, `kit/assess/tutor.js`. Grounded in lesson notes; needs grounding in the learner's own material and one home screen for it |
| Tutor | Voice conversation | To build | Speech in and out exists (`kit/ai/voice.js`); no spoken dialogue with a model |
| Courses | Upload PDF, PowerPoint, text, photos, YouTube, Google Docs | Built | `kit/notes/sources.js`, `youtube-notes`, `drive-import`. Word files to build |
| Courses | Audio and lecture transcription | Part | `transcribe` function, switched off |
| Courses | Course Brain: one library the AI can search and cite | Part | Notes knowledge base and keyword search (`kit/notes/kb/ask.js`). No stored index of files across a course, no retrieval for the model |
| Courses | Curriculum and specification mapping | Built, coverage varies | `kit/curriculum/`, `kit/specs/`, `kit/learning/spec-mastery.js` |
| Study | Flashcards and spaced repetition | Built | `kit/learning/srs.js`, `kit/notes/pack.js` |
| Study | Quizzes, exams, marking, feedback | Built | `kit/assess/`, `study-tools`. Marked written answers need a quality check against examiner marking |
| Study | Study guides, summaries, rewrite, gap check, podcast script | Built | `study-tools`, `#/ai` |
| Visualise | Diagrams, mind maps, 3D anatomy and molecules | Built | `kit/diagrams/`, `kit/models/`, `kit/notes/mindmap/` |
| Visualise | Make a new visual to explain a gap | To build | Pick and set up an existing renderer first; only draw freely where none fits |
| Research | Paper analysis, synthesis, reference library, appraisal | To build | A citation helper tool and referencing guides exist, nothing that reads or verifies papers |
| Labs | Science, maths, psychology and social labs | Built | `kit/labs/`, `kit/interactive/` |
| Labs | Code editor that runs code, datasets, notebooks | To build | No code runner in the app |
| Smart Plan | Planner, autopilot, deadlines, reminders, calendar files | Built | `kit/intel/planner.js`, `autopilot.js`, `push-send`. Two-way calendar sync to check (`calendar-sync`) |
| Progress | Mastery, forgetting, readiness, weak spots | Built | `kit/learning/mastery.js`, `kit/intel/` |
| Across | Learner memory | Part | Built from evidence (`kit/intel/memory.js`, `learner_state`). The tutor doesn't yet read it on every turn, and learners need one screen to see, correct and delete it |
| Across | Knowledge graph across subjects | Part | Per course (`kit/learning/concepts.js`) and per learner with confidence (`kit/intel/graph.js`). Links between subjects to build |
| Across | Collaboration | Part | Classes, live quiz, community. Shared course workspaces to build |
| Across | Model routing | Part | A model per feature (`ai_feature_models`). Routing by difficulty to build |
| Ecosystem | Browser extension | Part | `extension/`, unpublished |
| Ecosystem | Mac app, home screen widgets | To build | |

## 6. Architecture

```
Learner experience     Tutor · Courses · Study · Visualise · Research · Labs · Smart Plan · Progress
Intelligence layer     orchestration · retrieval · assessment · mastery · personalisation
Knowledge engine       curricula, specifications, lessons, concepts          (shared by everyone)
Personal knowledge     files, courses, answers, mastery, preferences         (private to one learner)
Infrastructure         Supabase · Edge Functions · models · speech · revision · scheduling · cost control
```

Rules:

0. **One learner intelligence.** Every feature reads the same learner and adds to the same record:
   `docs/architecture/LEARNER-INTELLIGENCE.md`.
1. **One content system.** The tutor, lessons, exams and plans read the same courses. No AI-only copy of content.
2. **One learner record.** Every AI feature reads it, and writes evidence back only from answers the learner gave.
3. **One door to models.** Every call goes through `ai_claim_for` and `ai_settle_for` (`_shared/ai.js`): switch,
   plan, budget, rate, allowance, fair-use cap, cost. No feature calls a model any other way.
4. **The server decides who gets what.** The page only shows it. Each function refuses the wrong plan.
5. **Say where it came from.** Each answer cites a passage of the learner's material or a Gradify lesson, or says
   plainly that it is general knowledge. A citation is checked to exist before it is shown.
6. **Unchecked is labelled.** AI-written questions don't count towards mastery until checked, as `challenge` already
   works.
7. **Private by default.** Row-level security on every personal table. Uploads are never used for another learner.

Course Brain is the main new piece: a `course_sources` table and passages with page or timestamp positions, stored per
learner, searched by keyword first (the ranking exists) with embeddings added only if tests show keyword search misses
answers.

## 7. Build phases

A phase is finished when its exit test passes, and each feature has its backend, tables, permissions, screens on the
three device classes, tests and cost tracking.

| Phase | Deliverable | Exit test |
|---|---|---|
| 0. Paid only (**built**) | Free allowance 0; Pro allowance for `plus`; refusals offer the upgrade; pricing, app screens and tests updated; consent; answer reports; feature registry; learner-intelligence design | A Free account is refused by every AI function; a Pro account succeeds and is counted |
| 0b. Switch on | Anthropic key and spend cap, model comparison, testers, then on sale | Real cost and quality measured on real material |
| 1. Foundation | Course Brain, ingestion (including Word and audio), retrieval with citations, learner memory the learner can edit | A question about an uploaded lecture is answered with a citation that opens the right page |
| 2. Learning | One tutor over Course Brain and lessons; packs, exams and guides from a whole course | The loop in section 1 works end to end |
| 3. Intelligence | Cross-subject graph, prerequisite teaching, mastery and Smart Plan fed by everything | A weak prerequisite is found and taught without being asked for |
| 4. Advanced | Voice tutor, studio audio, generated visuals, code labs, research assistant | Each is usable on the devices marked in section 4 |
| 5. Ecosystem | Shared courses, widgets, extension in the store, Mac app | Work made on one device appears on the others |

Phones get each feature when its phase ships, not in a later "mobile pass".

The Mac app and published extension are Ultra features. The extension only sends selected text into the notes screen,
so putting it behind Ultra is a product choice to confirm before it is published.

## 8. What is true today

- **Phase 0 is on a branch.** Until it's merged, migrated and deployed, the live site and database behave as before.
- **Gradify AI is switched off for everyone.** There is no Anthropic key. Every AI request is refused (`docs/AI.md`).
- **Gradify Ultra is not on sale.** `PRO_ON_SALE` is `false`.
- Nothing in this document is promised to learners until it is built, switched on and tested. Public pages describe
  only what works.
- App-store purchases are coded but need the owner's store and RevenueCat setup (`docs/BILLING.md`).

## 9. Safeguards before launch

- **Age (decided 27 December 2026).** Gradify AI is for people aged 13 and over, the UK age of consent for online
  services. It's asked with consent, with nothing preselected, and the server enforces the answer. It is self-declared,
  not verified. For 13 to 17: nothing optional is on by default and there is no profiling for other purposes. Still to
  do before switch-on: under-18 answering behaviour and anti-cheating modes, checking the model provider's rules for
  products used by minors, and a proper review against the ICO Children's Code.
- **App stores.** Ask permission before sending a learner's data to a third-party AI, naming the provider, and give a
  way to report an AI answer. Check Apple's and Google's current rules at submission.
- **Subjects with real-world risk.** Keep the existing per-subject rules: law is not legal advice; nursing and
  pharmacy are not clinical advice.
- **Data protection.** Uploaded files and the learner record need retention, export and deletion covered before
  Course Brain stores them.

## 10. Open decisions for the owner

1. The allowances (section 2), and whether to offer a trial. A free AI taster is the obvious answer to Klar's free tier.
2. ~~The minimum age for Gradify AI.~~ 13.
3. Whether the browser extension is Ultra only.
4. Which speech and audio provider, once voice is costed.
