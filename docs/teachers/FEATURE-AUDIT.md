# Teacher and institution features: what we must have

**How this was made, and its limits.** Written from working knowledge of Google Classroom, Microsoft Teams for Education / Assignments, Canvas, Moodle, Schoology, Seesaw, ClassDojo, Kahoot!, Quizizz, Blooket, Quizlet (teacher plans), Educake, Seneca, Satchel One (Show My Homework), Sparx, Century, Carousel and Edulink. I could not fetch those sites from this environment (its network allows only a short list of hosts), so **nothing here is a live audit**: before it drives pricing or sales claims, someone should re-check the competitor columns against the real products.

**Verification status (17 Dec 2026).** After the first version I got the network opened for five competitor sites and tried each:
- **Kahoot! (kahoot.com/schools-u): read and checked.** Its teacher claims are listed in section 9 below, each with our status.
- **Google Classroom, ClassCharts, Educake, Quizizz (now Wayground): could not be read.** Classroom's page returned 404, Educake returned 403 to automated requests, ClassCharts and Quizizz redirect to hosts this environment doesn't allow. Their rows above are still from memory and **unverified**. Someone should look at each product (or its public feature pages) by hand before any claim about them is published.
- Nothing here has been checked against Seneca, Sparx, Satchel One, Canvas, Moodle, Seesaw or Quizlet.

**Status key:** ✅ built · 🟡 partly · ❌ not yet. **Tier:** P0 = a school won't adopt without it, P1 = wins comparisons, P2 = delight.

## 1. Classes and rosters
| Feature | Status | Tier |
|---|---|---|
| Create a class, join with a code and a nickname (no student email) | ✅ | P0 |
| Class settings: rename, message to the class, lock joining, new code | ✅ | P0 |
| Printable QR join poster | ✅ | P1 |
| Remove a student, finish a class | ✅ | P0 |
| Join through Google Classroom / Microsoft sign-in so real names appear | 🟡 (teachers can sign in with Google or Microsoft; the Microsoft button is built and appears once the provider is switched on in Supabase, steps in docs/SIGN-IN.md. Students stay nickname-only, so no real names and no Classroom roster sync) | P0 for schools |
| Roster import: paste a register, per-student login slips | ✅ (Google Classroom, Microsoft, Wonde/MIS sync: need decisions) | P0 for schools |
| Co-teachers and teaching assistants, with roles | ✅ (three roles: owner, co-teacher, assistant. Co-teachers set, edit and remove work, mark, manage students, seating and the practice schedule, and use templates like the owner; assistants see results and comment. Only the owner invites or removes staff, changes roles, sees the activity log, finishes the class, or hands it over to a co-teacher, staying on as a co-teacher) | P1 |
| Several classes in one view, year groups, subjects, archive and restore | 🟡 | P1 |
| Duplicate a class for next term; carry the work over | ✅ (tasks copy over; students, results and dates stay behind) | P1 |
| Student groups / sets inside a class (differentiated work) | ✅ (group per student; task for everyone or one group) | P1 |
| Seating plan | ✅ (several saved plans per class; room size and layout: rows, pairs, tables of 3, 4 or 6; desks switched off for aisles and pillars; drag and drop; random seating that keeps pins; pinned students; private note per student; print and CSV) | P2 |
| Parent/guardian: printable summary per student | ✅ (email/portal need decisions) | P1 |

## 2. Setting work
| Feature | Status | Tier |
|---|---|---|
| Set a flashcard set as a task with a due date | ✅ | P0 |
| Note/instructions on a task, editable after setting | ✅ | P0 |
| Set a quiz (multiple choice from a set) or an AI-made practice exam as a task | ✅ (past paper as a link task; course lesson/unit not yet) | P0 |
| Set a live game as homework (self-paced mode of the live quiz) | ✅ ("Game" style: choice, true or false, type-in, put in order, with points) | P1 |
| Assign to the whole class, a group or one student | ✅ | P0 |
| Schedule a task to open later; repeat weekly | 🟡 (opens on a date; weekly repeat not built) | P1 |
| Set a link (lesson, past paper, video) as a task | ✅ (file upload not yet) | P1 |
| Tags (topic / spec point) on tasks, with average by tag | ✅ (spec picker for every specification Gradify has a point list for, plus a per-class coverage panel; a reusable question bank: see DECISIONS.md) | P0 |
| AI: make a task from a topic, a spec point or an uploaded page; AI-generated variants for differentiation | 🟡 (AI study tools exist, not wired to tasks) | P1 |
| Templates and a shared library of teacher-made sets (school-wide) | ✅ for all teachers (save any task as a template; add subject, year, topic, exam board and a description; offer it to every teacher after a moderator approves it; search and filter; set it in a class and edit there, or save a copy; report; three reports hide it for re-review). school-only collections are in the school page | P1 |
| Exam-board alignment: AQA, Edexcel, OCR, WJEC/Eduqas, CCEA, SQA tags on every task | ❌ | P0 UK |
| Retrieval-practice scheduler (spaced, interleaved homework set automatically) | ✅ (switch on per class: frequency, size, style and days to do it; cards return after 2, 5, 10, 21 then 42 days; cards most of the class missed start again; most-missed come first; made the first time the teacher or a student opens the class once due, so no timer is needed; "Make one now" button) | P1 (our edge: FSRS) |

## 3. Marking, feedback and results
| Feature | Status | Tier |
|---|---|---|
| Score per student per task, class grid, CSV export | ✅ | P0 |
| Hardest cards per task, who needs a word, overdue/due-soon | ✅ | P0 |
| Per-student page: every task, score, cards missed, group, trend, attempts, time spent | ✅ | P0 |
| Per-question analysis: hardest cards and exam questions per task | 🟡 (no wrong-answer breakdown) | P0 |
| Teacher comment and mark per student per task, shown to the student | ✅ | P0 |
| Extended-answer marking with AI assist and teacher override (mark scheme aware) | ✅ (written-question tasks: criterion-by-criterion suggestions with reasons, improvement tips, model answer, whole-class batches, answers pasted from paper, approval and mark history, class summary; the AI call is untested against real Claude: see DECISIONS.md) | P1 |
| Predicted-grade view from mock exams and boundaries | 🟡 (student-side grades exist) | P1 |
| Gradebook export to Google Sheets / Excel / MIS | 🟡 (CSV only) | P0 |
| Late work flagged; extensions per student; excused | ✅ | P1 |
| Cheating / integrity signals (very fast finish, copy-paste) | 🟡 (very fast finish flagged on the student page; copy-paste not detectable) | P2 |

## 4. Live teaching
| Feature | Status | Tier |
|---|---|---|
| Live quiz with join code, QR, teams, podium, results CSV | ✅ | P0 |
| Names filter (no inappropriate names), kick a player | ✅ | P0 |
| Quiz from any set; true/false and mixed | ✅ | P1 |
| Pause, skip, show-the-answer-explanation, re-ask missed questions at the end | 🟡 (self-paced Game: shows the answer after each question and offers the missed ones again; live-game pause and skip not built) | P1 |
| Question types: type-in answer, order, match, image-based | 🟡 (type-in and ordering built; match and image questions not) | P1 |
| Self-paced "game" mode and assign it as homework | ✅ | P1 |
| Exit tickets / polls / word cloud / "show me you get it" with no scores | 🟡 (a poll question with no points; word cloud not built) | P1 |
| Present mode for a whiteboard, large type, colour-blind safe, screen-reader friendly | ✅ (full-screen presenter: large type in six sizes, dark or light screen with high contrast, no red/green reliance, keyboard and button controls, screen-reader announcements, focus returns when you leave) | P0 |
| Accounts-free for students under 13, COPPA/UK-GDPR safe | ✅ (nickname only) | P0 |

## 5. Communication
| Feature | Status | Tier |
|---|---|---|
| Message to the class | ✅ | P0 |
| Per-student private comment; student can ask a question | ✅ (teacher comment; student asks per task, teacher replies) | P1 |
| Push and email reminders for due work (student and parent) | 🟡 (students: "Add due dates to my calendar" downloads a calendar file with a reminder at 9am the day before, so it works on any phone with no account. Teachers: a "Needs you" list on Classes (answers to mark, questions waiting, work due soon that under half the class has done) with an optional once-a-day browser notification while Gradify is open, weekdays 7am to 7pm. Not built: push to a closed app, email, parent reminders; they need a sender and a schedule) | P0 |
| Class stream / announcements history | ✅ (every new message is kept; students see the latest five) | P2 |

## 6. School and trust (what a head of IT / DPO asks)
| Feature | Status | Tier |
|---|---|---|
| Single sign-on: Google Workspace, Microsoft Entra, Clever/ClassLink-style, Apple School Manager | 🟡 (school login by SAML through Supabase for Microsoft Entra, Google Workspace or any SAML provider, with automatic joining; set up by hand per school, see docs/SSO.md. Not built: Clever/ClassLink, Apple School Manager, SCIM, role mapping. Untested against a real school) | P0 |
| School accounts, admin console, bulk invite, licences by seat | 🟡 (school accounts with admin and teacher roles; one-time invite codes; admin overview of every linked class with counts and averages, never individual students; move a class to another teacher; school-only shared templates. Not built: bulk invite by email list, licences by seat are in (see invoice billing), school-wide policies) | P0 |
| Data protection: DPA, data map, retention, delete on request, UK-GDPR / Age-Appropriate Design Code statement | 🟡 (nothing stored beyond nickname) | P0 |
| DfE filtering and monitoring compatibility; no third-party trackers on student pages | 🟡 | P0 |
| Safeguarding: report a concern from a student name/message; profanity filter on all free text | 🟡 (names only) | P0 |
| Accessibility statement (WCAG 2.2 AA), VPAT | 🟡 (docs/ACCESSIBILITY.md) | P0 |
| School-wide analytics: department, year group, subject, intervention lists | ✅ (admin tables by department, year group and subject with classes, students, average, share active in 14 days and number needing attention; 8-week trend; intervention list: counts for every class, nicknames only where the teacher opts in; each teacher also gets their own list across classes) | P1 |
| Audit log; export all data | ✅ (log of task, student, feedback, setting and staff changes; search by text, date and person; CSV download; kept 365 days, or the school's choice from 30 days to 3 years; staff sign-in history for each teacher and, for school admins, last sign-in per teacher; school-wide change log for admins that leaves out entries naming students; one-click JSON export of everything a teacher holds) | P1 |
| Uptime/status page; SLA; support route | 🟡 (support tickets with replies, school admins can see their school's tickets, a support desk with urgent flag and late marking; a public status page of incidents posted by hand. Reply-time targets are set by you in the desk and shown only once set. Not built: automatic uptime monitoring, a contractual SLA, email notifications, phone support) | P1 |
| Invoice / purchase-order billing and a quote page | 🟡 (schools request seats with a PO number and billing details; a billing person issues numbered invoices by hand and marks them paid, which switches the seats on; printable invoice. No public quote page, no email sending, no VAT handling, no payment provider) | P0 sales |

## 7. Student side of homework
| Feature | Status | Tier |
|---|---|---|
| "My tasks" with due chips and progress | ✅ | P0 |
| Streaks and rewards for completing set work (not just individual study) | 🟡 (a plain "days of set work this week" count, deliberately not a streak: Gradify has no streak-pressure copy; rewards not built) | P1 |
| Offline: do set work on the bus, sync later | ✅ | P1 |
| Notifications on the phone | 🟡 (built and tested up to the sender: a teacher who has turned notifications on gets one plain message on a weekday between 7am and 7pm when answers wait to be marked, student questions wait, or work is due soon, as part of the existing push-send function and its one-a-day limit; "My classes" is a switch in notification settings. It reaches phones once push-send is deployed with its keys and scheduled (docs/SUPABASE-TODO.md); the iPhone app's own token needs your Apple push key. The calendar-file reminder for students already works on phones) | P0 |

## 8. The order we should build
1. **Per-student page + teacher comments + more task types** (set a quiz/mock/lesson, not only cards). This is the biggest gap to Educake/Sparx/Seneca.
2. **Groups, assign-to-student, extensions.**
3. **Google Classroom and Microsoft sign-in with roster sync; school accounts and an admin console.** Needs a decision on accounts for under-13s with the school as controller.
4. **Reminders** (push once the app has it, email now) for students and parents.
5. **Exam-board tagging and the question bank**, plus the retrieval-practice scheduler.
6. **Reporting for heads of department and a school dashboard.**

Items 1 and 2 are built. Everything in 3 onward needs a decision from you: see `DECISIONS.md` for options, a recommendation for each, and what I build the moment you decide.

## 9. Verified: what Kahoot! says it gives teachers (kahoot.com/schools-u, 17 Dec 2026)
Kahoot!'s own page; marketing claims, not a test of the product.
| Kahoot! claims | Gradify now | Tier |
|---|---|---|
| Live games with every student joining | ✅ | P0 |
| Real-time class reporting; reports showing where each student needs support | 🟡 (class dashboard, hardest cards, worth-a-word list, per-student page; not real-time during a live game) | P0 |
| Create with AI from any topic or existing material | 🟡 (AI exam from material for class tasks; AI quiz-from-topic for live games not built) | P1 |
| Import slides (Canva, Google, PowerPoint) into a quiz | 🟡 (PowerPoint, PDF and Google links turn into flashcards, which make live games and tasks; slides themselves are not imported) | P1 |
| More question types: type-answer, puzzle (ordering), poll, scale, drop-pin | 🟡 (type-answer, ordering and poll built; scale and drop-pin not) | P1 |
| Assign independent practice (self-paced) | ✅ (class tasks: cards, quiz, exam, link) | P0 |
| Flashcards with spaced repetition for independent study | ✅ (FSRS, a stronger scheduler than a plain flashcard mode) | P0 |
| Accessibility: read aloud, extended time, dynamic font sizes, WCAG 2.2 AA | 🟡 (read-aloud exists in the app for cards; per-student extended time on due dates is built, not extra time inside a timed live question; no host-set "more time" per player) | P0 |
| Low-stakes mode where students can show what they know at their own pace | 🟡 (class tasks are untimed; live games always timed) | P1 |
| Students create their own quizzes | ✅ (students make their own flashcard sets and can play them as a live game as host) | P2 |
| Presentation tools for whole lessons (slides with interactive questions) | 🟡 (slides you type plus cards from any set, with reveal, a timer, a no-repeat student picker and random groups. Not built: images, saving lessons across devices, questions that students answer from their own devices inside a slide; use the live game for that) | P2 |
| A library of millions of teacher-made, verified quizzes; remix and customise | 🟡 (the library has remix counts, a "Checked" mark set by a moderator, licence and credit, moderator pack import with checks, and problems shown in the review queue. Content volume is still the gap and cannot be built by code: see LIBRARY-PROGRAMME.md) | P1 |
| Group/team games | ✅ (teams of 2 to 4) | P2 |

**What this says about priorities:** the clearest gaps against Kahoot! are more question types, a self-paced low-stakes live-game mode, extra time inside timed questions for students who need it, and library volume. Those are now on the list below.

## 10. Updated build order
1. Question types in live games and tasks: type-in answer, ordering, poll (no score). (Needs code only.)
2. Accessibility timing: a host setting that gives named players longer per question; self-paced mode of the same game. (Code only.)
3. CSV roster import and a per-student summary page for parents. (See DECISIONS.md items 3 and 4.)
4. Spec-point tagging of Gradify's own course questions for the question bank. (Code only.)
5. Everything else needs a decision from you (DECISIONS.md).
