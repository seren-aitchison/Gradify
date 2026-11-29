# Forms, input and setup

Forms are where needless friction builds up, so Gradify's forms share one kit and one rule. Ask only for what can't
already be worked out, keep what's typed, and say plainly what to fix.

- `kit/ui/forms.js` holds the behaviours every form can use: drafts, friendly validation, conditional fields, quick
  dates and times, searchable dropdowns, chips and templates.
- `kit/data/context.js` holds what the learner is studying, worked out once and used everywhere.
- `kit/data/importer.js` and `kit/app/import-view.js` import flashcards.
- The pure parts are tested in `tests/forms.test.mjs`.

## Onboarding without a questionnaire

Set-up asks only what Gradify can't tell.

The questions read as a conversation, not a survey. Each picks up what's known ("What level are you studying Chemistry
at?", "Got it. Is there a Chemistry exam coming up?"), and is asked by the mascot in a speech bubble. A date answer
has quick picks (In a month, End of term) and is said back: "That's 4 weeks away."

**Not asked:**
- **Subject**, when the learner is on a subject's site or has opened a course. The course they opened last is
  used, and the screen says so: "Starting with Chemistry, the course you opened last". It can be changed later.
- **Level**, when the site says it (Junior, Youth, Post, Pro) or the learner has answered before.
- **Study time.** It starts at a sensible 25 minutes a day.

**Asked:**
- **The exam or deadline.** It changes the plan.

Every question can be skipped on its own ("Skip this question"), or all together ("Skip set-up"). Every answer can be
changed in Settings › Your learning, which now saves itself and shows that it has ("Saving…", then "Saved").

After set-up, what's still unknown is asked one question at a time on Today, as the design system's action card ("One
quick question: When's your Chemistry exam?", "Which board is your Chemistry exam with?"), answered in place. Each question is asked only when the answer would change something. Each has a one-tap answer, a "Not now",
and is never asked again once answered or skipped (`nextQuestion` in `kit/data/context.js`).

## Context that follows the learner

`learningContext(profile)` gives each of these, saying for each whether it is known or inferred:
- the site and subject;
- the course (the one open now, or the one studied last);
- the qualification (from My curriculum, or the level);
- the exam board;
- the level;
- the exam date;
- the daily time.

Forms start from it instead of asking again:
- **A new plan block** is suggested as "Chemistry revision", for as long as the learner usually studies.
- **A new goal** starts on the course being studied.
- **New notes** say which subject and level the questions will be pitched to.
- **Imported cards without a topic** take the course.

## How it looks

Step 8 adds no visual language of its own. It uses Gradify's existing pieces:
- **Choices** use the segmented control (`.gx-seg`): the plan block's day and length, and where imported cards go.
- **Suggestions** (quick dates and times, exam boards) are one row of small pills (`.gx-sugg`), the chosen one filled.
- **Questions on Today** use the action card (`actionCard`).
- **Drafts are invisible until needed.** They're kept without any indicator, and put back by themselves. A single
  quiet line says so: "Picked up where you left off at 10:42 · Start fresh". Only Settings, which saves for real, shows
  "Saving…" and "Saved".
- **The plan block is a sentence to fill in**: "What will you study? On Today at 18:15 for 45 min", then Add to my week.
- **Import** has three steps (Choose · Check · Import). Once a file is chosen, the drop zone folds into one line. The
  file is shown as a table whose column headings say what each column becomes (Question, Answer, Topic, Leave out), so
  the mapping and the preview are one thing. Then the first three cards are shown as they'll look.
- **Selecting several cards** starts from a Select button beside "+ Add a card"; the selection bar appears only then.

## The features (176–200)

| # | Feature | Where |
| --- | --- | --- |
| 176 | Smart defaults | Plan blocks start at the next quarter hour and last as long as the learner's usual study time. Scheduling starts at the next quarter hour. Study time starts at 25 minutes. A new goal starts on the course being studied |
| 177 | Minimal forms | Onboarding asks one or two questions, not four; a plan block is a name, a day, a time and a length, in one sentence |
| 178 | Inline validation | `validate()`: a field is checked as it's left, and again as it's corrected; on submit the first problem gets focus |
| 179 | Friendly validation | Messages say what to do ("Choose today or a later date", "Use 1 or more", "Shorter, please: 120 characters at most (this is 130)"), and a field can say it in its own words ("Say what you'll study, e.g. Physiology reading") |
| 180 | Autosave forms | `autosave()` on the plan block, goal, new notes and import forms: a draft is kept on this device as the learner types, without a word |
| 181 | Save-state feedback | Settings, which saves for real, shows "Saving…", then "Saved", or "Couldn't save: try again". A draft says so only when it's put back. A form can still ask for the full state ("Unsaved changes", "Saving draft…", "Draft saved") with `{ status }` |
| 182 | Form recovery | Leaving the page, closing the tab or reloading keeps the draft. The form puts it back by itself ("Picked up where you left off at 10:42 · Start fresh"), and Today has one quiet line for a form left part-way ("You left a study block part-way. Carry on · Discard") |
| 183 | Conditional fields | `data-show-if`: an exam date only for an exam or qualification goal, an exam board only at school; the goal form shows only the fields of its kind |
| 184 | Pre-populated fields | From the learner's context (above) |
| 185 | Reusable form templates | `templates()`: quick picks on the plan block ("Evening chemistry · 19:00 · 45 min"). One tap fills the form. "Remember as a quick pick" appears once there's something to remember. Kept on this device |
| 186 | Inline editing | Already in place: set and folder names (F2, or Rename), card questions and answers, and folder descriptions in the folder editor |
| 187 | Date shortcuts | Today · Tomorrow · Saturday · Next Monday · In a week, for plans and scheduling; In a week · In 2 weeks · In a month · End of term · In 3 months, for exams and goals |
| 188 | Time shortcuts | Now (the next quarter hour) · Morning · Lunch · After school · Evening · Late, leaving out times already past today; and a block's length as 15 min · 25 min · 45 min · 1 hr · 1½ hr |
| 189 | Accessible dropdowns | `combobox()`: type to filter, ↑↓, Enter, Escape. Used for the Search scope, the goal's course, the subject in Settings, a folder's parent, the course for a template, and the set to move or import cards into |
| 190 | Multi-select controls | `chipSelect()`: the learner's subjects in Settings; selecting many in lists (step 5); tags and folders in the Organise dialog (step 7) |
| 191 | Smart import | `#/import` (Library › Import flashcards, or quick search): CSV, TSV, Anki and Quizlet exports, JSON, and "question - answer" or "Q: / A:" lines, recognised from the file itself |
| 192 | Import previews | The file's first lines, the first cards exactly as they'll look, the number of cards, and why lines are left out (no question, no answer) |
| 193 | Import mapping | Each column's heading says what it becomes (Question, Answer, Topic, Leave out), changed in place; a column has one role and a role one column. "The first line is column names" |
| 194 | Duplicate import detection | Cards in the file twice (only the first is imported); cards already in the learner's sets (skipped unless chosen); the same file imported before ("You imported this same file on 3 November, into …"); and in Add notes, the same notes already made into a set |
| 195 | Import recovery | The job is kept on this device as it goes. If it stops (offline, a closed tab), the import screen offers "Carry on" from the card where it stopped, or "Leave it as it is" |
| 196 | Import progress | A progress bar and "300 of 1,240 cards", advancing by real batches of 100 |
| 197 | Import confirmation | "Imported 1,240 cards into Biology", with what was left out and why, and Study them now · See and edit the set · Import another file |
| 198 | Bulk editing | In a flashcard set, select several cards and then set their topic, move them to another set (their progress goes with them), mark them checked, or delete them (with Undo); and in the Library, tag several sets at once |
| 199 | Draft mode | Forms keep their drafts for 14 days without anything being created. Today mentions the latest in one line, which opens its form to finish, or discards it |
| 200 | Contextual setup | What the learner is studying configures the tools they open (above). After set-up, the plan, new notes and search start from it |

## Limits

- Drafts, form templates and the import job are kept on the device where they were made.
- Import reads files up to 10 MB in the browser. A larger export should be split.
- The exam board answer is kept with the learner's profile. Lessons are not yet filtered by board, because their
  mapping to specifications isn't verified (docs/SEARCH.md).
