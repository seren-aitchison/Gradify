# Classes (teachers and students)

A teacher makes a class (Live quiz page → **Classes**, `#/classes`), shares its six-character code, link or QR code, and
sets one of their flashcard sets as a **task** (3 to 60 cards, optional due date). Students open the link, type a
**nickname** and do the task: they flip each card and say "I knew it" or "Not yet", and the score goes to the teacher.
The teacher sees a grid of nicknames × tasks, averages, and can download a CSV.

## What is held, and what isn't

- Students: **a nickname only**. No email, no account, no device or location data. Their secret is a random token kept on
  their own device; it reads only that student's tasks and results. "Leave this class" deletes everything held about them.
- Teachers: their own Gradify account. They see nicknames, task titles and scores, never a token.
- A task is a copy of the front and back text of the cards at the time it was set. Later edits to the teacher's set don't change it.
- Limits: 10 classes per teacher, 60 students per class, 30 tasks per class. Finishing a class stops students opening it.

## Where it lives

- Database: `supabase/migrations/20261231130000_classes.sql` (four tables with no direct access; everything goes through
  security-definer functions). Tested against real PostgreSQL in `tests/classes-db.test.mjs`.
- Client: `kit/data/classes.js`, `kit/app/class-views.js`; tests in `tests/classes.test.mjs`.
- **Owner action:** run the migration (`docs/SETUP.md`). Until then the screens say classes need the online service.

## Honest limits

- A student's score is what they report about themselves (knew it / not yet), checked only for being possible (never above the card count). It's a revision check, not an assessment.
- Anyone with the code can join until the teacher finishes the class or removes them. A teacher can remove any student.
- Under-13s: nicknames only is deliberate, but a school should still decide whether it is happy for students to use it.

## Missed-card analytics

Each submit records which cards the student marked "Not yet" (`class_submit_v2`, positions only, never content). The best attempt's list is kept. The teacher dashboard shows the five cards the class misses most per task, an overdue/due-soon chip on every task, a "Worth a word" list (overdue work, or under 50% average), and a printable QR join poster.

## Groups, quiz tasks, comments, student page
- A teacher can give each student a group ("Set 2") from the student's page, and set a task for everyone or for one group. Students outside the group never see it and it doesn't count against them.
- A task is **cards** (flip and self-mark) or **quiz** (multiple choice made from the cards, marked by Gradify; scored out of however many questions the set can make, up to 50).
- Click a student's name for their page: every task, score, the cards they missed, and a comment box per task. Comments show on the student's task list.
- Teacher tools: message to the class, lock joining, new join code, edit a task's title/note/due date. Names are checked (`kit/core/names.js`) when a student joins.
- Link tasks (an https page: a past paper, a lesson, a video): the student opens it and taps "I've done it".
- A task can be set for one student; a teacher can give one student more time (their own due date); a mark (e.g. 7/10) can go with a comment.

## Register, summaries, retention
- **Add your register:** paste names (or a spreadsheet column); each student gets a private link and QR (`#/class/me/<token>`) that opens their tasks with no code or nickname to type. "Print login slips" makes a sheet to cut up. Names go through the same filter as nicknames.
- **Print a summary for parents** on a student's page: scores, marks, comments, trend, cards worth revising. Escaped, no tokens.
- **Retention:** `select public.class_purge_old(6)` (service role only) deletes classes finished more than 6 months ago, with all students, tasks and results. Run it on a schedule, for example a Supabase scheduled function or `pg_cron` weekly: `select cron.schedule('class-purge', '0 3 * * 1', $$select public.class_purge_old(6)$$);`. It is not scheduled until you do that.
