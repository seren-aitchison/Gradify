# The planner's calendar

Planning should be quick, and nobody should need to become a project manager to revise. Smart Plan's **Calendar**
tab shows the plan as a day, a week, a month or an agenda. In any of these views you can drag a session to a new
day, edit it where it is, or type one in. Gradify suggests what to do and explains why, and it never rearranges
anything without showing you first.

- `kit/intel/planner.js` is the pure part. It covers:
  - what a session is: its type, subject, source, link, priority, routine and the reason it's there;
  - the views, filters and clashes;
  - moving and resizing;
  - routines;
  - recovering missed sessions;
  - rebuilding a plan as a preview;
  - revision before a deadline;
  - whether the calendar you exported is up to date;
  - quick add.

  It's tested in `tests/study-planner.test.mjs`.
- `kit/app/calendar-view.js` is the page. It has the toolbar, the four views, drag and drop, the editor, quick add,
  the notices and the proposals.
- `kit/intel/schedule.js` is the existing engine for free time, `planDay` and `reschedule`. It now has rest days.
- `kit/intel/ical.js` builds the export. Every session keeps the same ID in every export, so re-importing updates
  events instead of duplicating them, and removed sessions are sent as cancelled.

## Principles

These are kept by the code, not just the copy:

- **Missing a session is never a failure.**
  - Missed sessions show as "2 sessions didn't happen. That's fine.", in calm colours with no red.
  - The options are *Find new times*, *Tomorrow* or *Let them go*.
  - Letting a session go keeps it in your history, and nothing is counted against you.
- **Nothing is rearranged without your say.**
  - Recovering missed sessions, rebuilding the plan and adding revision before a deadline are all *proposals*. A
    list shows exactly what would change, and nothing changes until you confirm.
  - Every change can be undone.
  - The existing Adaptive and Autopilot modes only ever move Gradify's own sessions, and they log each move.
- **What you place stays placed.**
  - Gradify never moves your own sessions, priorities, routines or calendar events.
  - If you drag one of Gradify's sessions, it becomes pinned where you put it.
- **Every session says why it's there.** The editor opens with "Why it's here". The reason is one of these:
  - planned by Gradify, with its reason;
  - one you added;
  - part of a routine;
  - revision before a deadline;
  - busy time from your calendar.
- **No day has to be full.**
  - Rest days have no study time, and nothing is planned on them.
  - An empty day reads "Free: add something, or leave it".
  - No day is planned past your own daily minutes, or past 125% of them when recovering missed work.
- **No duplicates.**
  - Quick add won't add the same thing at the same time twice.
  - A routine makes one session a day, and a day you delete from a routine stays deleted.
  - Exports update existing events rather than adding copies.
- **You choose how much structure you want.**
  - You can use it as a plain calendar of your own sessions.
  - You can add routines.
  - With Gradify Pro, you can let Gradify suggest or rebuild its sessions, choosing Copilot, Adaptive or Autopilot
    in Intelligence.

## Where things are stored

`plan_blocks` keeps what every calendar has: day, start, end, title, type of entry (`cal`), done, and whether
Gradify made it. A session's extras live in the learner's planning settings (`intel`), which sync with their
account like the rest of them:

- `intel.bmeta[id]`: `prio`, `pinned`, `type`, `subject`, `link` (`{ href, title }`), `rule` (a routine's id), `why`,
  `letgo` and `d` (its day, so entries older than 90 days are dropped).
- `intel.routines`: `{ id, title, days: [0–6], start_min, mins, type, link, from, until, skip: [days] }`.
- `intel.rest`: the rest days, as weekdays where 0 is Sunday.
- `intel.calExport`: `{ at, sig: { id: "day|start|end|title" } }`, saved at each export.

No database change was needed.

## Features

| # | Feature | Where |
|---|---|---|
| 246 | Calendar drag and drop | Drag a session onto another day (week, month, agenda) or a time (day view). Alt + arrow keys move it by a day or 15 minutes. Undo is in the toast |
| 247 | Rescheduling | Change the day or time in the editor, or use Move: *Later today*, *Tomorrow*, *Next free time*. The session keeps its title, link, priority and routine |
| 248 | Smart rescheduling | Missed sessions: *Find new times* proposes free slots that keep each day within your time and skip rest days. The existing Adaptive mode still moves Gradify's own missed sessions, with a log and undo |
| 249 | Task completion | A tick on every session in the calendar, Done in the editor, and a tick on each of today's sessions in Today's *Your upcoming learning* widget |
| 250 | Calendar quick add | Type a line ("Biology flashcards tomorrow 5pm 30m") and the preview shows what's understood. You can also use + on a day, or click a time in the day view |
| 251 | Contextual linking | *Linked to* in the editor: a lesson or course you've opened recently, Flashcards due or the Revision Centre. The session shows a link icon and an Open link |
| 252 | Calendar views | Day (a timeline with your study hours shaded and a line at the current time), Week (the seven days from the day shown), Month and Agenda |
| 253 | Agenda view | Four weeks in order, listing only days that have something on |
| 254 | Calendar filtering | Filter by subject, task (study, flashcards, questions, past paper, reading, task, exams and deadlines), whose it is (yours, Gradify's, your calendar, exams and deadlines) and whether to show done sessions. Only options present in your calendar are offered |
| 255 | Calendar event editing | The editor opens over the calendar, covering everything: what, day, time, length, task, link, priority, repeat, done and delete |
| 256 | Recurring tasks | *Repeat*: every day, weekdays or every week on that day. The next two weeks are always in the plan. *Stop the routine* keeps the sessions already done |
| 257 | Time estimates | Every session shows its length. Each day shows the minutes planned and the free time left |
| 258 | Flexible task duration | *How long* (15 minutes to 1½ hours), and *Fit it to the free time*, which shortens a session to the time before the next thing (at least 10 minutes) |
| 259 | Task priority | *Priority* in the editor puts a flag on the session. Gradify plans around it and never moves it. Revision before a deadline is added as a priority |
| 260 | Deadline visibility | Cards for upcoming exams and deadlines (your exam date, goals, and dates from notes and calendar files) show the days left and the study planned before each one. They're also on the month view |
| 261 | Deadline-aware planning | *Plan revision for it* proposes two to four spaced sessions before the date, in free time. Gradify's own priorities already weigh deadlines |
| 262 | Availability awareness | Your study hours (in Intelligence) and rest days. Each day shows its free time, and the day view shades your hours |
| 263 | Missed-task recovery | "That's fine" notices with *Find new times*, *Tomorrow* or *Let them go*. No overdue counts, no red |
| 264 | Plan flexibility | Drag, edit, resize or delete anything. A Gradify session you move becomes yours and stays put |
| 265 | Plan regeneration | *Rebuild plan* (Pro): Gradify's unpinned sessions are planned again for 3, 7 or 14 days. Your own sessions, priorities, routines, pins, calendar and done work are kept, as are your hours, daily minutes and rest days |
| 266 | Plan preview | Every proposal (rebuild, recover, revision before a deadline) lists each change (New, Move, Replaced) with its reason before anything is saved |
| 267 | Plan explanation | "Why it's here" at the top of the editor, and each proposed session's reason in the preview |
| 268 | Calendar integration | Import a calendar file (busy time, plus the exams and deadlines you tick) and export your plan as `.ics`. Exports update rather than duplicate, and removed sessions are cancelled |
| 269 | Calendar sync status | Calendars tab: "Not exported yet", "Up to date" or "3 changes since you last exported: 1 new, 1 moved, 1 removed". Once you've exported, a pill in the calendar's toolbar shows the same and exports again in one click |
| 270 | Calendar conflict awareness | Overlapping sessions show a warning icon. A line says how many overlap, and the editor names what it overlaps. Moving or adding into a clash says so in the toast. Two events from your own calendar overlapping each other don't count |

## Limits

- **Sync is by file, not live.**
  - Gradify stopped taking calendar links in November 2026, because a feed link works like a password.
  - Changes reach your calendar when you export again, which the sync status prompts you to do.
  - Google Calendar's file import ignores cancelled events, so a session you remove has to be deleted there by hand.
    Apple Calendar and Outlook remove it.
- Drag and drop needs a mouse or trackpad.
  - On touch screens, use the editor's Move buttons, or its day and time fields.
  - With a keyboard, use Alt + arrow keys.
- *Rebuild plan* and Gradify's suggestions are part of Gradify Pro. Everything else in the calendar is free.
- A session's subject comes from your choice, its link, or a known subject or course named in its title. A session
  with none of these isn't listed under any subject.
