# Cross-tool workflows

How Gradify's tools lead into each other. Every activity suggests one next step, and a **pathway** strings
steps together for one learning goal, for example Learn → Check understanding → Find the gaps → Targeted revision →
Re-test. A pathway is optional and only ever suggested. You can skip, reorder, pause, schedule or leave it, and the
tools all work the same without one.

- `kit/learning/workflow.js` is the pure part: the steps, the templates, where each step happens, completing steps
  from what you did, the outcome, the schedule and the one suggested next step. It's tested in
  `tests/workflow.test.mjs`.
- `kit/ui/workflow.js` is the page part: the pathway bar, the start and edit dialog, the Today panel and the toasts.
- `kit/ui/create.js` is contextual creation: it hands the lesson's context to a tool, and shows the "From …"
  banner in the tool.

## Contextual creation

Inside a lesson, **Create** in the action strip opens a tool already set up for the lesson. The tool knows the
subject, course, exam board, topic, lesson and specification points.

- **Make from this lesson**
  - **Flashcards:** a new deck named after the lesson, starting with its key facts as cards, ready to edit.
  - **Mind map:** the lesson's ideas on a map, ready to arrange.
  - **Notes:** a page linked to the lesson.
  - **Summary:** the key ideas on one page.
- **Practise**
  - **Question set:** the lesson's questions, at your own pace.
  - **Timed quiz:** the lesson's questions against the clock.
- **Organise**
  - **Revision task:** revise it on a day you choose.
  - **Study plan block:** the plan composer, with the block named after the lesson.
  - **Collection:** keep it in a folder.
- **A pathway:** see below.

The tool shows where it came from in one line, for example "From Prokaryotic cells · Biology · Cells and cell types",
with **← Back to the lesson**. A deck or map keeps that line, so it's still there when you open it later. The context
expires after two hours, so a tool opened later on its own starts empty as before.

## Pathways

Start a pathway from **Master it** in the lesson's practice kit, from **Create › A pathway**, from the next step at
the end of a lesson, or from the chips on Today. There are four templates:

| Template | Steps |
|---|---|
| Master this lesson | Learn, Check understanding, Find the gaps, Targeted revision, Re-test |
| Quick revision | Targeted revision, Re-test |
| Exam practice | Re-test, Find the gaps, Targeted revision, Re-test |
| Make it my own | Learn, Make flashcards, Make a mind map, Targeted revision |

Before you start, you can reorder the steps, remove them or add others (timed quiz, notes, and so on).

Once started, a small bar at the bottom of every page (course and app) shows the pathway, how far you are, and the
next step.

- **Go** takes you to the next step. On the step's own page, it becomes **Done**.
- Open the bar to see every step, then skip one, edit the steps, schedule the rest or leave the pathway.
- **×** pauses the pathway. You can undo that, or pick it up again from Today.

Steps complete themselves when you do them, in whichever tool. Reading the lesson completes Learn, the lesson's
questions complete Check, the weak topics complete Find the gaps, a card review completes Targeted revision, a target
test that covers the lesson completes Re-test, and making the deck or map completes those steps. A toast then names
the next step, with a Go button.

A signal counts only for its own course and lesson. A target test counts for the lessons it covered.

When a pathway finishes, it shows the before and after: the first check's score against the re-test's.

## Features

| # | Feature | Where |
|---|---|---|
| 231 | One-click transitions | Go on the pathway bar, the Go in each step toast, and every Create item open the next tool already set up |
| 232 | Activity chaining | Each finished step names the next one, with Go; the lesson-complete summary suggests one next step |
| 233 | Study workflow templates | Master this lesson, Quick revision, Exam practice, Make it my own |
| 234 | Context preservation | The lesson's context goes with you into the tool; decks and maps keep it; the "From" banner leads back |
| 235 | Context-aware creation | Create in the lesson strip: flashcards, mind map, notes, summary, question set, timed quiz, revision task, study plan block, collection, pathway |
| 236 | Suggested next action | One suggestion, not twenty: learn, then check, then the gaps if there are mistakes, then revise if cards are due, then re-test |
| 237 | Workflow progress | The bar's ring and "2 of 5 · Find the gaps"; the step list with each step's score; the Today panel |
| 238 | Cross-tool completion | Steps complete from what you do in the course, the card and map makers, the quiz and notes |
| 239 | Interruption recovery | Pathways are saved as you go; the bar and Today pick up at the next step, in any tab |
| 240 | Customisation | Reorder, remove and add steps, before starting or from the bar's Edit the steps |
| 241 | Shortcuts | Quick-start chips on Today for the last lesson; Create and Master it in the lesson; the next step at the end of a lesson |
| 242 | Duplication | Do again on a finished pathway: the same steps, fresh |
| 243 | Scheduling | Schedule it / Schedule the rest: the steps left go into the plan on spaced days (the re-test a few days after revising) |
| 244 | Outcome tracking | Before → after on a finished pathway, in its toast and on Today |
| 245 | Exit without losing progress | Pause (×, with undo) and Leave keep the steps done; a paused pathway waits on Today |

## Limits

- Pathways are kept on this device (`gradify.flows` in local storage), not in your account. Signing out removes them,
  with any lesson hand-off, so the next person on a shared browser doesn't see them. Syncing them would need
  a new learner-state kind, and so a database migration.
- The timed quiz is part of Gradify Pro. Without Pro, Create › Timed quiz shows what Pro includes, still with the
  "From" line.
- Only the course's own activities are signals: something done outside Gradify can be marked done from the bar.
