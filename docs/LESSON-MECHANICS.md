# Lesson mechanics

How a lesson helps you learn, separate from how it looks. A lesson already had a lot of this: an outline, a
reading rail, section folding, a key-points view, focus mode, term definitions, the lesson panel and its next steps.
Step 9 joined those into one persistent action strip, and added your own layer on the lesson: highlights, notes, cards
and questions from what you read, section bookmarks, an exact place to come back to, formulas in one place, and
Listen.

- `kit/course/course.js` draws the lesson and its strip.
- `kit/course/reading-ui.js` is your layer on the page: highlights, the selection toolbar, section tools, diagram
  notes, the Notes drawer and Listen.
- `kit/course/reading.js` holds the pure parts: anchoring a highlight to its words, merging across devices, the
  formula list and the reading position. They're tested in `tests/reading.test.mjs`.

## The action strip

One strip stays at the top while you read. It doesn't grow or move. It holds:

- **Where you are.** The course outline, then the lesson's breadcrumb. Once you've scrolled into the notes, the
  section you're reading replaces the breadcrumb ("Genes without a nucleus").
- **The lesson's actions,** labelled: **Notes · Flashcards · Questions · Bookmark · Create · Related.** Notes shows
  how many highlights, notes and bookmarked sections you have here.
- **Reading** (Aa), a menu in three groups, with each option's key shown as in the ••• menu:
  - **Read it another way:** Key points only, Listen (L), Focus mode (F), Split screen (S).
  - **Look something up:** Summary (R), Definitions and formulas (P), Search the course (/).
  - **Text and reading settings.**
- **•••**, the lesson's own menu: pin, save to a folder, tags, connections, schedule, note, share, history, report.

When the strip is narrower, it gives up space in order. First the previous and next arrows go (they're also at the
end of the lesson, in the rail and on ← →). Then the Outline label goes, then the labels of Bookmark, Create and
Related, then every label. On a phone, Questions (a scroll away, and in Create) and Related move into the menus.
Create (docs/WORKFLOWS.md) makes anything from the lesson, already set up for it. Every button keeps its tooltip and
accessible name. The strip is nearly opaque, so the page never shows through its labels. It replaced the floating bar
at the bottom, which repeated the same tools. On a phone, the dock's Tools button still opens that list.

## Your layer on the lesson

**Highlights.** Select any words in the lesson and a small toolbar appears above them:
- four colours;
- Note;
- Flashcard;
- Question;
- Save (to a folder);
- Listen.

Tap a highlight for the same tools, plus Remove (with Undo). **H** highlights the selected words in yellow straight
away.

A highlight is kept as its words and a few words on each side, not as a position on the page. So it survives the
lesson being edited or rewrapped, and lands on the right occurrence when the same words appear twice. Highlights sync
with your account like the rest of your course progress. Removing one on one device removes it everywhere.

**Annotations.** A highlight with a note gets a small note mark beside the passage. Hovering shows the note and
tapping opens it; it doesn't break up the sentence. Each section's menu adds a
note on the whole section. A diagram's own buttons add "Your note", shown under the diagram.

**From a passage:**
- **a flashcard:** "What is …?" for a term, or the section's key point;
- **a practice question:** "Explain …, and why it matters";
- **a folder:** the passage itself, which opens the lesson at that place.

Both cards go into one set of your own for the lesson ("Prokaryotic cells: your cards"), reviewed with your other
flashcards. Your own questions also appear under Check yourself, with "Show what a good answer includes".

**Notes (M)** opens everything you've added to this lesson in one drawer:
- your note on the lesson as a whole (the same note its ••• menu edits);
- every highlight and note, by section;
- every bookmarked section.

Highlights are listed in reading order. Each one jumps back to its place and flashes it. "Make flashcards from every highlight" turns them all into cards at
once.

## The features (201–230)

| # | Feature | Where |
| --- | --- | --- |
| 201 | Sticky lesson navigation | The action strip, and the reading rail's "On this page" |
| 202 | Section jump navigation | The rail's section list, the outline, and links to any section (`#/lesson/u02-02/co-s3`) |
| 203 | Section completion | Sections tick off in the rail as you read past them; the reading ring and "Read · Check · Recall · Complete" steps |
| 204 | Section-level bookmarking | A bookmark on every section heading (it appears when the section is pointed at) and in the section's menu; on a phone, the heading shows only the menu unless the section is bookmarked. Listed in Notes and synced across devices |
| 205 | Lesson bookmarking | Bookmark in the strip (or **B**) |
| 206 | Resume position | The exact place: the section and how far into it, kept as you settle (not on every scroll), synced; "Continue where you stopped" lands on the same lines |
| 207 | Lesson notes | Your note on the lesson, in Notes; longer notes in Gradify Notes, linked to the lesson |
| 208 | Inline annotations | A note on any highlighted passage, shown beside it; a note on a whole section; a note on a diagram |
| 209 | Highlighting | Select, then choose a colour (or press **H**) |
| 210 | Highlight-to-note | Note, in the selection toolbar |
| 211 | Highlight-to-flashcard | Flashcard, in the selection toolbar; or every highlight at once from Notes |
| 212 | Highlight-to-question | Question, in the selection toolbar: a practice question in your cards and under Check yourself |
| 213 | Highlight-to-collection | Save, in the selection toolbar: the passage in a folder, opening the lesson at that place |
| 214 | Contextual glossary | Key terms underlined where they're used, with the definition on hover, focus or tap; Definitions in the lesson panel |
| 215 | Contextual formula reference | Formulas in the lesson panel (Reading › Definitions, formulas and specification, or **P**), each linked to where the lesson explains it |
| 216 | Contextual specification | Specification in the lesson panel: the points this lesson covers, with your mastery of each |
| 217 | Related content panel | Related in the strip (or **E**): what it builds on, lessons sharing its key terms, the rest of the topic, each with a preview |
| 218 | Expandable diagrams | Expand on every diagram; later diagrams fold to one line until opened |
| 219 | Interactive diagrams | Label it, Talk it through, and the lesson's interactives (Try it yourself) |
| 220 | Diagram annotations | Label it reveals and tests the labels; Your note adds your own note under the diagram |
| 221 | Lesson density control | Full lesson or Key points, in the lesson and in the Reading menu; sections fold, and Collapse all sections |
| 222 | Focus mode | Reading › Focus mode (or **F**) |
| 223 | Read-aloud controls | Listen (Reading menu, a section's menu, the selection toolbar, or **L**): a section at a time, with pause, back, next and speed; the section being read is marked |
| 224 | Reading controls | Reading › Text and reading settings: size, font, spacing, line length, tint, line focus |
| 225 | Section feedback | A section's menu › Report a problem: the report names the section |
| 226 | Lesson feedback | ••• › Report a problem |
| 227 | Lesson-to-practice CTA | Questions in the strip; Practise this lesson (check yourself, flashcards, interactives, the unit quiz, a target test) |
| 228 | Lesson-to-revision CTA | Create › Revision task in the strip: put revising it in your plan, ticked off when you complete the lesson (also Study plan block, and a pathway: docs/WORKFLOWS.md) |
| 229 | Lesson-to-summary CTA | Reading › Summary (or **R**): the key ideas, terms and sections on one page |
| 230 | Lesson completion action | Complete in the rail and at the end of the lesson, once the final check has been tried; it leads straight to what's next |

## Limits

- Highlights sit in the lesson's notes (its sections). Questions, the recap and the tutor aren't highlighted.
- A highlight whose words have been rewritten out of the lesson isn't shown, but it's still listed in Notes with
  its words.
- Listen uses the browser's own voices, so how it sounds depends on the device.
