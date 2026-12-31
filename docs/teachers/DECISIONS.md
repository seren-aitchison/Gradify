# Decisions only you can make (school sign-in, rosters, parents, data protection)

**Status, 18 Dec 2026.** Everything in this list that needed no decision from you is now built. What is left below is only what needs you.
| Item | State |
|---|---|
| 3. CSV roster | **Built.** Paste a register; each student gets a private login link and QR; print slips (`class_roster_add`, `class_roster_slips`). Google Classroom / Microsoft / Wonde sync still need your decision. |
| 4. Parent summary | **Built** as a print/PDF page per student (no email sent by Gradify). Direct email still waits on Option B. |
| 6. Spec-point tags | **Built** for AQA GCSE Biology 8461 (97 points; pick one to tag a task). Other boards need their specification files (`kit/specs/`). A reusable question bank is still a content decision. |
| 1. Data retention | **Built:** `class_purge_old(months)` deletes classes finished more than N months ago. It must be run from a schedule (see `docs/CLASSES.md`); I can't set that up from here. |
| 1, 2, 5, 7, 8 | Waiting on you (see each section and the summary at the bottom). |
| Account deletion | Built, with no service-role key: the `delete-account` function acts as the learner and calls `delete_my_account()`. **Needs migration `20261231230000` applied and the function deployed.** |

These are the audit items I did not build, because each one commits you legally, commercially or to a vendor. For each: what it is, the options, **my recommendation**, and what I can build the moment you decide. None of this is legal advice: have a UK education-data solicitor review anything contractual.

## To do on the real Supabase project (reminder)
Nothing below has been applied yet; this session couldn't reach the project. Run in this order:
1. `supabase db push`: applies every pending migration, up to `20261231430000_school_sso.sql` (the full checklist is in `docs/SUPABASE-TODO.md`) (includes `20261231230000_delete_my_account.sql`).
2. `supabase functions deploy delete-account`.
Until step 1 is done, the newest class screens (copy a class, opens-on date, student questions, game tasks) and "Delete my account" will show errors.

## 1. Who is the data controller for student data?
Today Gradify holds almost nothing about a class student: a nickname, scores and a teacher's comment, no email, no account. That is deliberately the safest position and it is a selling point.
- **Option A, keep nickname-only for classes (recommended for now).** The school is the controller for what a teacher chooses to type; Gradify is a processor of nicknames and scores. Short DPA, small risk.
- **Option B, real student accounts through the school.** Names, emails, years. Then Gradify processes much more personal data of children; you need a full DPA, a DPIA, retention rules, a data-protection officer contact, and for under-13s the school must be the one consenting.
- **Recommendation:** ship A to schools now; build B only when a school (or MAT) will pay for it.
- **Needs from you:** confirm A; then I draft the data map and retention behaviour (auto-delete finished classes after N months) and a privacy-notice section for schools. A solicitor signs off the DPA.

## 2. Single sign-on (Google Workspace / Microsoft Entra)
- Needed only for Option B. Supabase supports Google and Microsoft (Azure) providers; schools usually require **their domain only** (restrict by `hd` / tenant id).
- **Recommendation:** teachers sign in with Google or Microsoft first (low risk: they are adults); students stay on nickname joins.
- **Needs from you:** create OAuth apps in Google Cloud and Azure, and enable both providers in Supabase (secrets I can't hold); Google/Microsoft verification can take weeks for sensitive scopes, so start now.
- **I build:** the sign-in buttons, domain allow-list, and a "school" account type.

## 3. Roster sync (Google Classroom, Microsoft, MIS: SIMS, Arbor, Bromcom, Wonde)
- Google Classroom API and Microsoft Graph need the OAuth apps above plus review. UK MIS data usually goes through **Wonde** (paid, school approves each app).
- **Recommendation:** CSV roster import first (teacher pastes names; classes are created with join codes per student), then Google Classroom, then Wonde when a school asks.
- **Needs from you:** a decision on CSV-only vs paying for Wonde; Google Cloud project for Classroom API.
- **I build:** CSV import (names → nicknames, optional groups) without any decision from you. Say the word.

## 4. Parent / guardian emails
- Needs consent and a lawful basis; emailing children's progress to parents is processing of children's data. Schools prefer to send it themselves.
- **Recommendation:** give teachers a **printable/shareable weekly summary per student** (no email sent by Gradify); revisit direct email after Option B exists.
- **I build:** a per-student summary page with print/PDF and a copy-link. No decision needed apart from "yes".

## 5. File attachments on tasks
- Needs Supabase Storage with a private bucket, size limits and virus scanning, and means Gradify stores teacher documents (possibly with pupil data).
- **Recommendation:** keep link tasks (done) and let teachers link Google Drive / OneDrive files. Add uploads only if asked.
- **Needs from you:** whether you accept storing documents; a storage budget.

## 6. Question bank with exam-board tags
- Tags on tasks and average-by-tag analytics are built. A *bank* of reusable questions is a content product: who writes them, who checks them against the spec, copyright on past-paper questions (exam boards own theirs).
- **Recommendation:** teachers' own questions only, tagged with spec codes they type. Do not copy board questions. Gradify's own course content (which you own) can be tagged by spec point; that is the defensible bank.
- **I build next (no decision needed):** tag a course's lesson questions with spec points from `kit/specs/` so a teacher can set "10 questions on 4.1.1".

## 7. Pricing and the sales claims
- The audit's competitor columns are from memory. Before any pricing page or comparison says "better than X", re-check the real products (the site's network allow-list blocked me; see below).
- **Recommendation:** a free tier for individual teachers (what exists today); a per-school licence for SSO, roster sync, admin console and reporting. Do not sell anything that needs Option B until the DPA exists.

## 8. Safeguarding
- Names are filtered. Free text from teachers is not. Students can't write free text anywhere in classes today, which keeps this small.
- **Recommendation:** keep it that way. If you add student messages, add a report button, moderation queue and a named safeguarding contact first.

## Summary: what I need from you to unblock
1. "Yes, classes stay nickname-only for now" (Option A).
2. Google Cloud + Azure OAuth apps, if you want teacher SSO.
3. Decide CSV-only roster import vs Wonde.
4. Whether to build the per-student summary for parents (print/PDF).
5. A solicitor for the DPA.

## Chosen by me, to confirm: assistants
Assistants (invited by a one-time code, up to 5 a class) can see the dashboard and student pages, write comments and marks, and reply to student questions. They cannot set, edit or remove tasks, change settings, remove students, see the activity log or invite others. The owner can remove them; they can leave. If you want a second teacher who can set work too, say so: it means widening about ten functions.
The activity log records task, student, feedback, setting and assistant changes with who did it (you, an assistant, or a student). It does not record every read, so it is not yet a full compliance audit trail.

## Chosen by me, to confirm: written answers and AI marking
- **Students' typed answers are stored** (up to 1,500 characters each, linked to the nickname) until the task or class is removed. This is the first free text children type into Gradify, so it needs a line in the privacy notice and the data-protection agreement. The form tells teachers not to ask for personal details; nothing stops a student typing some.
- **AI marking is a suggestion only.** The AI never sets a mark: a teacher or assistant saves every one, and the mark scheme is never sent to students. Students' answers are passed to Claude as data (the prompt says to ignore instructions inside them), up to 15 per use.
- **It uses the teacher's own AI allowance** ("study tools": 2 a month on Free, 20 on Ultra), and only works once Gradify AI is switched on (docs/AI.md). A teacher marking a whole class would need several uses; the owner may want a separate, larger allowance for teachers.
- **Not yet tried against real Claude.** The prompt, answer cleaning, limits and database are tested; the live call isn't. Mark a few answers by hand first and compare.

## Retrieval-practice scheduler

- **No background job.** Supabase scheduled jobs need extra setup and secrets, so a due practice task is made lazily: when a student opens their tasks (`class_tick`) or the teacher opens the schedule panel (`class_schedule_get`). The result is the same for the class, and nothing can fail silently overnight.
- **Levels per card, per class**, matched on the card's front text (case-insensitive). Intervals 2, 5, 10, 21, 42 days. A scheduled task is marked at the next run: if more than 40% of students who did it missed a card, it restarts (level 0, back tomorrow); otherwise it moves up a level. If nobody did the task, its cards are released to be chosen again.
- Priority: cards the class has missed most, then lower levels. Needs at least 3 cards due and fewer than 30 tasks in the class.
- Completion tracking uses the normal results screen: the task is tagged `scheduled`.

## Shared teacher library

- Built on the saved templates (one table), not a second copy of tasks: a template has a status of private, pending, public or rejected.
- **Moderators are the same people as the student library** (`library_moderators`, added in the SQL editor). Nobody else can approve. Moderators see the queue in the "Teacher library" panel.
- Checks before it is even queued: subject and year set, no email/phone/handle, no obvious copyright text (same idea as the student library). A person still reads everything before it is public.
- Editing the details of a shared task sends it back to review. Three different teachers reporting a task hides it until a moderator looks again.
- **Exam boards:** the board is only a label teachers type. Gradify does not ship any specification text or past-paper material; the copyright check blocks the obvious cases, and moderators reject the rest.
- School-only collections need school accounts (roadmap phase 6) and are not built yet.

## Co-teachers and handing a class over

- One shared check, `class_set_ok(class)`: owner or co-teacher. The migration rewrites the work-setting functions to use it, so a co-teacher can do what the owner does day to day. Anything that changes who has access (invites, roles, removing staff, handing over), the activity log, finishing the class and the data export stay owner-only.
- A co-teacher's templates are their own: saving a task from a shared class copies it into their private templates. "Shared resources" inside a class is simply the class's tasks, which every co-teacher sees and can duplicate.
- Handing over needs the new owner to be a co-teacher already, so ownership never goes to someone who was only an invited assistant. The previous owner is kept as a co-teacher and can then leave.
- Students only ever see "your teacher"; they are not told who is owner.

## School accounts

- A school is a separate layer: `schools`, `school_members` (admin or teacher), one-time invites. A teacher links their own class to a school; it stays theirs. Nothing is moved or copied without them.
- **Admins see aggregates only**: class name, teacher (masked email), student count, task count, average score and last activity. No student nicknames or per-student results reach the admin. To look inside a class they must be given co-teacher access by its teacher, which is a deliberate step.
- An admin can **move a class** to another teacher in the school (for example when someone leaves); it is logged in the class's activity log. A teacher who leaves or is removed keeps their classes, which are unlinked.
- A school needs at least one admin. Schools per creator capped at 3, 200 people per school, 5 open invites.
- Not built: bulk invite from an email list (needs sending email), seat licences (phase 9 billing), school-wide analytics (phase 7), SSO (phase 12). Sign-in is the existing account sign-in.

## School analytics

- Classes carry a subject, year group and department (free text, set by the class's teacher or a co-teacher). Admins group by them. Unset shows as "Not set".
- "Needs attention" is deliberately simple and explained on screen: under 50% across at least two tasks, or nothing handed in for 14 days in a class with two or more tasks.
- **Privacy:** admins get counts for every class. They get student nicknames only for classes whose teacher ticked "let school admins see nicknames". Each teacher always sees their own list with names. Nothing about individual results leaves the class.
- Analytics are computed on request, from the existing results, so there is nothing extra to keep in sync.

## Audit extras

- **Sign-ins** are recorded by the app when a teacher opens Classes (one entry per half hour at most), with a coarse label such as "Chrome on Windows". We do not read Supabase's own auth tables and keep no IP addresses. This is a record of use, not a security log: it will not catch someone who never opens Classes. Entries are kept 180 days.
- **Retention** is applied when a log is next read or the setting changes, not by a timer. Default 365 days; school admins can choose 30 to 1095 days for linked classes.
- The class log is owner-only and searchable. The **school change log** drops entries that mention a student (removed or moved students, feedback), so admins never see nicknames there.
- Not built: tamper-proof storage (a database administrator can still edit rows), exporting the school log, alerts on unusual sign-ins.

## Invoice and purchase-order billing (manual)

- Chosen by the owner: invoices are issued by hand. A school admin requests seats (number, months, PO number, billing name, address and email). Someone in `billing_admins` (added in the SQL editor, like moderators) opens the Billing desk (`#/classes/billing`), types the amount and the payment instructions, and the system numbers the invoice `GR-<year>-<n>`. When the money arrives they mark it paid, which sets the school's seats and runs the licence for the ordered months (a renewal adds to the end of the current licence).
- **No prices are set in code.** The amount is whatever the billing person types, including VAT if it applies. The payment instructions (bank details, remittance email) are typed per invoice, so nothing about the business is hard-coded.
- Free tier: a school can have 5 people. Paid seats raise that; when the licence lapses the cap returns to 5, which stops new people joining but never removes anyone or any class.
- The school sees only its own orders. No card details are taken or stored.
- Not built: sending the invoice by email (the admin prints it from the page), credit notes, tax handling, automatic reminders, or any payment provider.

## Support, status and SLA

- **Support desk** (`#/classes/help`, agents at `#/classes/desk`): tickets are private to their author, the agents (`support_agents`, added in the SQL editor) and admins of the school a ticket was raised for. Five open tickets per person, 60 messages per ticket. Agents see the requester's email because they need it to follow up; teachers are told not to include student names.
- **Status page** (`#/classes/status`, readable without signing in): incidents are posted and updated by hand by agents. It says plainly that it is not an automatic monitor. I did not build uptime probing: a check running inside the same service can't honestly tell you it is down.
- **SLA:** no response times are promised in code. Agents set first-reply targets (usual / urgent) in the desk; teachers see them only once set, and the desk marks tickets past target as late. A contractual SLA (credits, uptime percentage) is a legal and commercial decision for you, not something the app can assert.
- Not built: email or push notifications for replies (teachers see replies on the Help page), attachments, phone support.

## Google and Microsoft sign-in

- Built: a "Continue with Microsoft" button on the welcome, account and save screens, using Supabase's `azure` provider. Like Google, it stays hidden until the project reports the provider as on, so nothing breaks before setup. Setup steps are in `docs/SIGN-IN.md`; they happen in Azure and the Supabase dashboard and I could not do or test them from here, so Microsoft sign-in is untested end to end.
- Not built: sign-in for students (they stay nickname-only by design), Google Classroom or Microsoft roster sync (needs school-approved API access and a decision on real names for under-13s), and school SSO (phase 12).

## Reminders

- **Students have no account and no email**, so a server cannot message them. The honest channel that works today is a calendar file: one tap adds every unfinished due date to their phone's calendar with an alert at 9am the day before.
- **Teachers** get a "Needs you" list computed when they open Classes (`class_reminders`), plus an optional browser notification, once a day, only if something is waiting, only on weekdays 7am to 7pm, and only while Gradify is open. Wording is plain and never about guilt or streaks.
- **Not built, and why:** push to a closed app and email both need a sender running on a schedule (the `push-send` function, its keys, a Supabase scheduled job, and an email provider). Parent reminders also need parent contact details, which Gradify deliberately does not hold. The full list of Supabase steps is in `docs/SUPABASE-TODO.md`.

## Phone notifications

- Reuses the existing `push-send` function rather than a second sender, so a teacher gets at most **one notification a day in total**, never in quiet hours or on a rest day, and the class message only goes when nothing else is. It adds one read-only call, `class_digest_for(user)`, which only the service role can run (a teacher cannot ask for anyone's counts). I updated the secrets test deliberately to allow that one call and nothing else.
- The words are plain counts ("2 written answers to mark, 1 question from students"): no guilt, no streaks. Teachers can switch it off under notification settings ("My classes").
- Students are not notified: they have no account. The calendar file is their phone reminder.
- Not built: the APNs sender for the native iPhone app (needs your Apple push key; web push on a Home Screen app covers iPhones for now), Android push (no Android app), and anything sent to parents.

## Offline

- **Students:** the last task list they opened (tasks, cards, their own results) is saved on the device. With no signal it opens from that copy under a plain "You're offline" note. Finished work is queued on the device and sent when the connection returns (also when the page is reopened or the browser fires "online"). Class screens and their code are now in the service worker's shell list so they load without a network.
- **Queue limits:** 50 items, 14 days, 6 tries each. Only genuine network failures queue; if the server refuses a submission (wrong class, removed task) it is dropped rather than retried forever. A failed network call never clears a student's saved class token (that was a bug fixed here: only a "missing" reply does).
- **Teachers:** the last dashboard read is cached and shown read-only offline. Editing offline is not allowed.
- **Not built:** offline teacher edits, joining a class offline, offline AI marking or generation. Untested on a real phone; I checked it in a headless browser with the network cut and restored.

## Exam boards and specifications

- **What a teacher gets:** a standard list of boards (AQA, Pearson Edexcel, OCR, WJEC Eduqas, WJEC, CCEA, SQA, Cambridge) with typed spellings tidied ("aqa", "Pearson" become "AQA", "Edexcel") on library details and library search. When setting a task, a teacher picks a specification and then a point and the task is tagged `8461 4.1.1.1`. Each class shows a coverage panel per specification in use: for every topic, how many points the tagged tasks reach, the class average, and which points are not tagged yet. A tag on a whole topic (for example `8461 4.2`) counts for all its points.
- **Licensing, and what is deliberately not here:** nothing from a board's specification text, mark schemes or past papers is shipped. The code only holds facts (board names, a specification's code, point numbers). Point names shown come from `kit/specs/`, which are Gradify's own paraphrased summaries; the picker says so and tells teachers to check the board's specification. Those summaries have not been checked against any board's current version (see the header of `kit/specs/aqa-gcse-biology-8461.js`).
- **Twenty-nine specifications have point lists:** AQA GCSE Biology 8461, AQA GCSE Chemistry 8462 (124 points), AQA GCSE Physics 8463 (81 points), AQA A level Biology 7402 (53 points), AQA A level Chemistry 7405 (91 points) , AQA A level Physics 7408 (147 points) AQA A level Design and Technology: Product Design 7552 (25 points in two topics; one heading cut short), AQA A level Environmental Science 7447 (120 points in seven topics; many headings are cut short or blank in the index, so about 50 carry Gradify's own titles), AQA GCSE History 8145 (6 points, coarse: the index has nothing finer than Section A or B of each paper, so each point stands for 59 to 125 statements and no period or depth study is listed), AQA A level Spanish 7692 (29 points in five topics; the index leaves the 3.3.1 heading blank, so that group has Gradify's own name, and it has no 3.3.1.11 to 3.3.1.13 or 3.3.2.1; grammar summaries only name the word class), AQA GCSE Spanish 8692 (13 points in three topics; the index leaves the headings of 3.2.1 and 3.2.2 blank, so those groups have Gradify's own names; only the 3.2.3.1 heading says Higher tier, and its title carries that; no flag is set), AQA A level Physical Education 7582 (56 points, one per section with statements of its own in two topics; the index has no 3.1.2.4 or 3.2.2.2 and cuts or blanks several headings, so those points have Gradify's own titles), AQA GCSE Physical Education 8582 (32 points, one per section with statements of its own in two topics; the index cuts five headings short, so those points have Gradify's own titles, and it lists no 3.1.4.1 or 3.1.4.2), AQA GCSE Food Preparation and Nutrition 8585 (41 points, one per section with statements of its own; the index leaves nine intermediate headings blank, so those groups have Gradify's own names; mapped onto the Health course because there is no Food course), AQA GCSE Design and Technology 8552 (31 points, one per section with statements of its own; 3.1, 3.2 and 3.3 head their topics as points; the three topic ids are Gradify's own; no material area is flagged because the headings do not say), AQA A level Art and Design 7201 (8 points, one per section; the two topics are Gradify's own grouping and the points say what is assessed, not what lessons teach), AQA A level Accounting 7127 (18 points, one per section; four topics are Gradify's own grouping; five headings are cut short in the index so those points have Gradify's own titles; mapped onto the Finance course because there is no separate Accounting course), AQA A level Law 7162 (5 points, one per section: the legal system, criminal law, tort, contract and human rights; the two topics are Gradify's own and no paper or option is claimed), AQA GCSE English Literature 8702 (6 points: Shakespeare, the 19th-century novel, modern texts, poetry, unseen poetry and skills; summaries describe the kind of study because schools choose the texts), AQA GCSE Art and Design 8201 (10 points, one per section; the three topics are Gradify's own grouping and the points say what is assessed, not what lessons teach), AQA GCSE Engineering 8852 (27 points, one per section with statements of its own; 3.1.1, 3.2, 3.3 and 3.4 are points beside their sub-sections; six topic ids are Gradify's own), AQA GCSE Music 8271 (11 points: understanding, performing and composing; the performing and composing points say what is assessed, not what lessons teach), AQA GCSE Computer Science 8525 (35 points; the index has no 3.2.7 or 3.4.1 and cuts the 3.2.10 and 3.8 headings short, so those points have Gradify's own titles), AQA GCSE Business 8132 (29 points: six topics, one point per numbered section; the index cuts the 3.5.4 heading short, so that point has Gradify's own title), AQA GCSE Sociology 8192 (23 points, one per lowest-level section; the index cuts the 3.4.2 heading short, so that point has Gradify's own title), AQA GCSE Psychology 8182 (9 points: two topics, eight groups; Data handling is its own point under Research methods), AQA GCSE Mathematics 8300 (13 points: six content areas split into 13 sections; the six area ids are Gradify's own; no tier is flagged because the headings do not say), AQA A level Economics 7136 (79 points, one per numbered section; no lesson is written yet, so every point reads "not yet covered") and AQA A level Mathematics 7357 (22 points, one per content area A to S plus the three overarching themes, because the index lists each area as one section). No Physics or A level lesson is mapped to any point yet, so those points read "not yet covered by Gradify". For the later six:  numbering and titles are the specification's own headings, the one-line descriptions are Gradify's, and Higher tier points are not marked because the headings do not say). Another is one data file in `kit/specs/` plus one line in its index, and needs the same check. Teachers can still type any tag (for example `OCR J247 3.1`); it is counted in the topic averages but not in a coverage panel.
- **Not built:** a bank of exam-style questions (board-owned past-paper questions cannot be copied; needs original questions written and checked), board-specific mark scheme tools, and reading specification text from board websites.
- No database change, so no new migration (newest is still `20261231410000_class_digest.sql`).

## Presenting a lesson

- **Built:** "Present a lesson" in each class. The teacher types slides (a line of `---` between them, first line is the title) and can add the cards of any of their sets, whose answers show on tap. The presenter fills the screen with large type (six sizes), a dark or light high-contrast screen, a blank-screen key, a countdown timer (1, 2, 5, 10 minutes, announced to screen readers when time is up), a student picker that doesn't repeat until everyone has had a turn, and random groups. All controls work by keyboard and by button.
- **Privacy:** student nicknames are used only on the teacher's own screen for the picker and groups. Nothing is sent anywhere; typed slides are saved only in this browser, per class.
- **Not built:** images or video on slides, lessons saved to the account or shared between devices, and slides where students answer from their own devices (the live game does that; joining the two is a bigger design). No database change.

## Library programme

- Built: tooling for growing a *checked* library, not the library itself (see `LIBRARY-PROGRAMME.md`). Moderators can import packs of up to 25 sets with a recorded licence and credit; mark sets "Checked" after reading them; search puts checked sets first; copies teachers edit are counted; the review queue lists problems.
- Not done on purpose: no sets were invented or loaded from Gradify's AI-checked lessons, and nothing from exam boards or other quiz sites. The honest volume target is a few hundred checked sets, not a million.
- New migration `20261231420000_library_programme.sql` (additive). **It is not applied to your Supabase yet.** The newest migration is now `20261231420000_library_programme.sql`.

## School single sign-on

- Built: "Sign in with your school" on the welcome screen (Supabase SAML, found from the email's domain), automatic joining of the school when a teacher opens Classes, a status note for school admins, and a domain form on the Billing desk. Setup per school is in `docs/SSO.md`.
- Safeguards chosen: Gradify staff set the domain (not school admins), only while the licence runs, never a public domain, one school per domain; only a real school sign-in (`sso:` in the token) with a matching email joins, as a teacher, within seats.
- Not built or tested: the Supabase and identity-provider setup (needs a Supabase plan with SAML, and a real school to try it with), SCIM removal, group-to-role mapping, students.
- New migration `20261231430000_school_sso.sql` (additive; not applied to your Supabase yet). The newest migration is now `20261231430000_school_sso.sql`.

## AQA A level Economics (course and point list; no lessons written)

- Registered in `kit/curriculum/uk.js` and imported from AQA's published PDF (version 1.3, 29 June 2022): 146 statements in 79 numbered sections of the A-level content (4.1 and 4.2). Only the index is committed (headings, section numbers, page numbers and a fingerprint of each statement), never AQA's text; the text stays in `data/` on a machine that ran `engine.mjs fetch` and `import`. The file's SHA-1 is its own; AQA's page hash was not compared.
- **EconGradify Economics course is on the site, with no lessons written.** `kit/courses/economics/` has 18 schools and 120 lessons with permanent ids: schools 1 to 14 follow AQA's 14 content groups (headings are facts), schools 1, 2, 7, 9, 11, 12, 13 and 14 each add a lesson or two of Gradify's own so every school has six, and schools 15 to 18 (data skills, behavioural, development, history of thought) go beyond the specification. Lessons are written by the external writer (decision of 25 Nov 2026), not by Claude, so `written` is empty. The course page shows the plan and says no lesson is written yet.
- **The site stays "coming soon"** (`kit/core/sites.js`) and its pages are `noindex` and out of the sitemap until lessons exist; `tests/sites-status.test.mjs` forces the change at 40 written lessons. `tests/new-courses.test.mjs` no longer demands one written school from a course whose site is "soon".
- **Specification view** `kit/specs/aqa-a-level-economics-7136.js`: 2 topics, 14 groups, 79 points. Each point's one-line description is Gradify's own paraphrase of AQA's heading, not checked against AQA's document (`verified: null`).
- The Economics subject now points at the Economics course (the Business placeholder is gone). A tutor boundary line (education, not investment advice) is in `kit/assess/tutor.js`, so the course-tutor function needs a redeploy.
- Next step: get the lessons written through the content engine (`gradify template` / `ingest`), then map them to the 79 points.

## Learning tracks for four more specifications

- Added the qualification track ("the route a student enrols in") for AQA GCSE Chemistry 8462, AQA A level Chemistry 7405, AQA A level Biology 7402 and AQA A level Economics 7136, so every specification with a point list now has one (`kit/tracks/`, registered in `kit/tracks/index.js`, offered by each course through `qualifications`). Topics are the specification's own headings; each topic's one-line description is Gradify's own.
- The Chemistry and Biology tracks group the lessons already published for those courses by their requirement links, so they show lessons straight away. The Economics track shows its topics with no lessons, because none is written (`kit/courses/economics/reqs.js` is empty).
- Only AQA is listed under Chemistry and Economics. The other boards' catalogue entries are not added, so a learner on another board doesn't see a dead route.
- Two small changes to the track check (`checkTrack`): it ignores the duplicate "(page N)" topics some imported indexes carry, and it accepts a lesson naming a numbered part of a lettered statement (3.3.2.a.1 for 3.3.2.a). The published A level Biology lessons already use that numbering.
- The reverse gap remains: A level Design and Technology and A level Environmental Science have tracks but no point list.

## GCSE History needs a finer import

The History point list is coarse on purpose for now: six points, each standing for 59 to 125 statements, so a mastery heatmap over it says little. It needs a finer-grained index import (period and depth studies) before anyone maps lessons to it. Until then, any lesson mapping skips it.

## Lesson mapping: dry run on GCSE Biology

- Mapping stays in the repo: the store `kit/curriculum/maps/<framework>.json` feeds the generated `LINKS` files. No database change is needed, so it doesn't wait on the Supabase queue.
- `node scripts/curriculum/spec-mapping-report.mjs <view id…>` is a read-only gap report (`docs/spec-mapping-report.md`). It changes no mapping.
- GCSE Biology is already fully mapped: 97 of 97 points, 475 statements, 111 published lessons, all AI-confirmed and none verified by a person. 211 statements are high confidence (the lesson declares the requirement itself, or the matcher's candidate was strong) and 264 are medium (moderate candidates an AI reviewer confirmed). Only 6 points are wholly high, because a point is as confident as its weakest statement.
- Every published lesson with a GCSE Biology requirement is linked, so there are none orphaned. 391 of the 957 course lessons are the older library lessons with no requirement link to any specification, and the matcher proposed 171 of them for GCSE Biology without a reviewer confirming one.
- For the other specifications the same pipeline applies: the matcher proposes, an AI reviewer decides, and only a named person's verification is coverage. Decision for the sweep: apply only high-confidence links, and leave medium ones as proposals for review.

## Lesson mapping: sweep of all 29 views

- `docs/spec-mapping-report.md` now covers all 29 views. Biology's existing medium-confidence links are left as they are (provisional, reported as needing review). Nothing was stripped and nothing new was wired into the generated `LINKS`.
- Only four specifications have any decided link: GCSE Biology, GCSE Chemistry, A level Biology and A level Chemistry (all AI-confirmed; none verified by a person). The other 24 hold only the matcher's proposals, which are never links. So the high-confidence rule applied no new links: promoting a strong proposal to a link needs an AI reviewer's decision on that statement (`scripts/content/mapstore.mjs` `decide`), and this pass didn't make those decisions.
- The matcher's strong proposals are the review queue to start from; the report lists them per spec. The orphan counts (older library lessons with no requirement link) are a separate triage queue and are not wired in.
- GCSE History stays COARSE_SKIP.

## Review packet: GCSE Physics strong proposals (nothing promoted)

- `node scripts/curriculum/review-packet.mjs aqa-gcse-physics --verdicts docs/spec-review/aqa-gcse-physics-verdicts.json` writes `docs/spec-review/aqa-gcse-physics-packet.md`: 173 statements with a strong proposal (289 strong candidates), the section each sits in, the proposed lesson, the matcher's evidence and automatic flags. No proposal was promoted and the mapping store is unchanged.
- I checked a 31-proposal sample by hand, on section titles and lesson titles only. The statement text isn't in this checkout and I opened no lesson body. The sample was picked to show good and bad cases, so it is not a precision estimate: 12 right, 6 weak, 13 wrong.
- **Level mismatch:** the Physics course is one undergraduate-level library (Quantum Field Theory, Renormalisation group) and has no published GCSE lessons. Even a right-topic match sends a GCSE learner to a university-level lesson, so a "right" match here is not yet GCSE coverage.
- **False-positive patterns:** (1) a match on a generic word ("system", "group", "diagram", "generator") lands on an unrelated advanced lesson; (2) a lesson that mentions a term gets proposed for a statement it isn't about (thermistors under Series and parallel circuits); (3) one lesson stands in for many different statements (Ohm's law for eight, Series and parallel circuits for eight); (4) the nearest lesson is proposed where a better one exists (Mirrors for lenses); (5) every candidate is "partial", so the matcher never claims a statement is fully taught.
- **Best triage signal:** whether the lesson title shares a word stem with the section titles. In the sample, 5 of 6 with two or more shared stems were right, and 4 of 18 with none were. Generic-term matches were 0 of 4 right.
- **Proposed promotion criteria (for the owner to set):** only consider a statement when the lesson title shares two or more stems with its section titles, no generic-term or low-share flag applies, a reviewer reads the lesson's objectives against the statement and records them (`decide`), and the link stays partial unless the lesson teaches it all. 15 of the 173 meet the flag criteria; none is promoted without that reading, and none counts as GCSE coverage until a GCSE-level lesson exists.

## GCSE Physics: the 15 are a review queue, not links (owner decision, 24 Dec 2026)

- **Not promoted.** None of the 15 is a decided GCSE Physics link. The mapping store and the generated `LINKS` are unchanged, and the Specification Mastery heatmap and class coverage panel still show GCSE Physics as not yet covered.
- **The triage criteria are a review-queue filter, not a promotion gate:** the lesson title shares two or more word stems with the statement's section titles, no generic-term or low-share flag, and a link stays partial unless the lesson teaches the whole statement.
- **Hard requirement before anything becomes a decided link:** level and scope verification. All 173 statements' proposed lessons are university-level (their notes are tagged Year 1 to Year 4; there is no GCSE-level Physics lesson), so every proposal carries `LEVEL_MISMATCH_UNVERIFIED` in effect, and the packet shows each lesson's level. A promoted link must point at a lesson written for the qualification's level, or carry an explicit level-mismatch flag in the schema that keeps it out of the coverage figures (that flag doesn't exist yet).
- **Calibration pass on the 15** (`docs/spec-review/aqa-gcse-physics-queue.json`, shown in the packet): 10 KEEP_PROPOSAL_UG_ONLY (right topic, only a university-level lesson), 2 REJECT (Energy stored in magnetic fields for energy stores, and Specific heat capacity for latent heat), 3 NEEDS_GCSE_LESSON (the half-life and two nuclear-fission statements, where the proposed lesson goes far past GCSE or none fits).
- **Hub lessons:** Nuclear fission energy (Year 3) is proposed for all four of 4.4.4.1.d to g; Transverse and longitudinal waves, Specific heat capacity and Magnetic fields each stand for two or more of the 15. Rule for any future promotion: one lesson may stand for at most three statements of a specification without a person auditing that it teaches each one.
- Supabase stays parked until GCSE-level Physics lessons exist to author or ingest. The mapping stays in the repo, so it needs no database change.

## Level audit across all 29 views (read-only)

- `node scripts/curriculum/level-audit.mjs` writes `docs/spec-level-audit.md`: for each view, its decided links, its strong proposals, the level of every proposed lesson (from the lesson notes' `LV:` tag), and which proposals are level-matched. It promotes nothing and edits no `LINKS`.
- A proposal is level-matched only when its lesson is tagged for the qualification: GCSE for a GCSE specification, A level (or "GCSE and A level") for an A level one. University-year, generic (Introductory, Intermediate, Advanced), Level 3, CEFR and untagged lessons never count, so nothing inflates coverage. The 3-statements-per-lesson rule and the no-coverage-inflation rule stand.
- Result: only two views have level-matched proposals. GCSE Computer Science (62 statements, GCSE-tagged lessons) is the one worth reviewing first, with the hub lessons (Bitmap images for 15 statements) capped. GCSE History's 42 are coarse and stay skipped.
- All-university proposals, quarantined from coverage figures: GCSE Physics, A level Physics and GCSE Engineering. Every other view's proposals are generic-tagged, Level 3, CEFR or untagged, so their level can't be checked yet.
- Existing mismatches in decided links, left as they are: GCSE Biology links 2 A level lessons, GCSE Chemistry links 3 A level lessons and A level Chemistry links 3 GCSE lessons. Several decided links also exceed the 3-statements rule (for example Diffusion and exchange surfaces for 10 GCSE Biology statements); most are lessons written to a specification that declare many requirements themselves, so the cap is a prompt to audit them when the links are verified, not an error.
- Supabase stays parked. Mapping is repo-only and needs no database change.

## GCSE Computer Science: level-matched proposals reviewed, 3-statement cap applied (nothing promoted)

- `docs/spec-review/aqa-gcse-computer-science-queue.json` and the packet `docs/spec-review/aqa-gcse-computer-science-packet.md` review the 62 level-matched strong proposals (every proposed lesson is tagged GCSE). Two more proposals point at A level lessons (3.3.8.e, 3.7.1.g) and were left out. The mapping store and `LINKS` are unchanged.
- The cap: at most three statements per lesson are READY_PARTIAL, the best fit; the rest are CAPPED_NEEDS_AUDIT. Result: **33 READY_PARTIAL, 22 CAPPED_NEEDS_AUDIT, 5 BETTER_LESSON_EXISTS, 2 REJECT.** Bitmap images stands for 3 of its 15 proposed statements, and Hexadecimal, Units of data, Character sets, Sound and Logic gates are capped the same way.
- READY_PARTIAL means "a person with the statement text can confirm this as a partial link", not a link. I judged on section titles and the words the matcher matched in each statement; the statement text isn't in this checkout and no lesson body was opened. Promotion needs someone to read the statement against the lesson's objectives and record the decision (`decide`), and each stays partial unless the lesson teaches the whole statement.
- Better lessons exist for the language-translator statements (3.4.4.*: High-level and low-level languages, Compilers, interpreters and assemblers), and for social engineering (Social engineering and phishing, not Defining and calling functions). The matcher proposed only its top strong candidate per statement, so a fuller GCSE Computer Science pass would also search the other 101 GCSE-tagged lessons for the 300-odd statements with no strong proposal.
- The 8 wrong-level decided links (GCSE Biology 2, GCSE Chemistry 3, A level Chemistry 3) are logged separately in `docs/spec-review/wrong-level-decided-links.md` and were not touched. The roughly 230 hub lessons in the four decided specs stay parked for the link-verification pass. Supabase stays parked; this is repo-only.

## Wrong-level decided links fixed (27 Dec 2026)

- Six of the eight were stale duplicates in the mapping store, left when Chemistry lessons were renumbered. `scripts/curriculum/reconcile-published.mjs` removes a published link to a lesson that doesn't declare the statement, only when the statement keeps a lesson that does. Removed: GCSE Chemistry 52 entries, A level Chemistry 360, A level Biology 1. Nothing else changed, and a new test keeps the four decided stores clean.
- GCSE Biology's two A level lessons declare the GCSE requirement themselves, so they stay until the owner decides (drop the requirement from the lessons, or accept it).
- Found: A level Chemistry and A level Biology stores lack `specVersion`, so their decisions are invisible on the Specification Mastery pages. Left as is: setting it would show 630 provisional links to learners. Owner's call.

## A level Chemistry and A level Biology links now show (27 Dec 2026, owner decision)

- Set `specVersion` in `kit/curriculum/maps/aqa-a-level-chemistry.json` (1.1) and `aqa-a-level-biology.json` (1.5) to the committed index's version. Every statement hash already matched, so no decision was altered. The Specification Mastery pages for those two now show their AI-confirmed links: Chemistry 91 of 91 points, Biology 47 full and 6 partial. They are labelled provisional ("ai-mapped"): none is verified by a person and none counts as coverage or alignment.
- This follows the removal of the stale duplicate links, so the learner-visible A level Chemistry links are the right-level lessons.

## GCSE Computer Science: 27 provisional partial links recorded (27 Dec 2026, owner decision)

- The owner confirmed 27 of the 33 READY_PARTIAL rows (`docs/spec-review/aqa-gcse-computer-science-confirm-sheet.md`) and recorded them as AI-confirmed, partial links on the statement's current hash. They are provisional: not verified, not coverage. Each lesson stands for at most 3 statements.
- Held out as proposals, because the statement wording isn't in the checkout and each risked pointing at the wrong lesson: 3.2.2.t, 3.2.2.u (naming and constants), 3.2.8.c, 3.2.8.g (string handling; the alternative is u02-11), 3.2.11.b (length validation), 3.3.6.p (image file size). Someone with the AQA text should check them against it.
- Objectives are left empty: the lessons' objective numbers haven't been mapped to these statements.

## GCSE Computer Science: held six resolved, and the first wording check (27 Dec 2026)

- **How the text was reached.** AQA publishes the specification as web pages (`aqa.org.uk/.../specification/subject-content/...`), read into the scratchpad only; none of AQA's text is committed. A statement's index hash is `sha256(text)[0..16]`, so single-line statements can be matched exactly: 179 of 375 reproduce. Multi-line paragraphs don't, because the importer read the PDF's two-column table in a different order.
- **The six, now recorded as provisional partial links:** 3.2.8.c "string to integer" and 3.2.8.g "integer to string" (u02-03, exact hash match, so no re-point to u02-11 is needed); 3.2.11.b "checking if an entered string has a minimum length" (u03-11, exact); 3.2.2.t and 3.2.2.u (u02-02) are the two identifier-name lines and 3.3.6.p (u06-09) sits in the bitmap file-size block, both identified by elimination, not by hash. That makes 33 AI-confirmed partial links, at most 3 per lesson.
- **Wording check, 8525 only.** All headings match AQA's; 3.2.10, 3.8 and the 3.7 topic now carry the full titles. Ten summaries claimed things AQA doesn't say and were corrected: efficiency (time only), local variables only, no binary overflow, image size not resolution, sampling rate and sample resolution not bit depth, compression is Huffman and run length encoding (no lossy/lossless), the fetch-execute cycle, no network topologies, malware list (viruses, trojans, spyware), and 3.6.3 (penetration testing, biometrics, password systems, not firewalls or encryption, which sit under 3.5).
- **Not verified.** `verified` stays null: it needs a named person, and the pages read are the current edition, not Version 1.5. 3.2.7 Input/output and 3.4.1 Hardware and software are AQA sections with no statements in the index, so the view has no point for them.
- **Other 28 views:** same method possible where AQA publishes the pages; not done.

## Wording check across the AQA specification views (27 Dec 2026, AI-assisted)

- **Method.** AQA publishes its specifications as web pages; they were read into the scratchpad only (nothing of AQA's text is committed). For 27 of the 28 remaining views, every point's section number was confirmed in AQA's pages (all present), every heading compared with AQA's, and each summary's distinctive terms looked up in the spec's pages; anything the pages don't say was reworded. This is a targeted check, not a sentence-by-sentence reading of ~1,100 summaries. `verified` stays null in every view: it needs a named person, and the pages read are AQA's current edition.
- **Headings fixed (Gradify's shorthand replaced by AQA's wording):** GCSE Biology 5, GCSE Sociology 1, A level Accounting 2, GCSE Food 2, GCSE PE 1, A level PE 1, A level D&T 1, A level Environmental Science 17 group titles, GCSE Spanish 3.2.1/3.2.2 (they are the Foundation and Higher tier grammar lists, not "first part" and "second part"). Punctuation-only differences (apostrophes, "Kc", "(A-level only)") were left.
- **Summaries corrected (claims AQA's pages don't make):** A level Chemistry 8 (conjugate pairs, bond fission and Markownikoff, dehydration, a functional-group list, mass-spectrometry fragments, incineration), A level Physics 3 (eye anatomy, decibel scale, isobaric/isovolumetric), A level Biology 5 (Meselson-Stahl, tropisms, sliding filament, gene editing, excitatory), GCSE Psychology 1 (working memory, eyewitness testimony), A level D&T 1 (textiles).
- **Not done.** A level Economics 7136: AQA publishes it as a PDF only, so there were no pages to read. The rest of the summaries passed the term check but were not read line by line, so some paraphrase errors may remain. Statement-level wording (the text under each point) is only checkable for those statements whose hash reproduces.

## Wording check: A level Economics, and the A level Chemistry count (28 Dec 2026)

- **A level Economics (7136)** was checked against AQA's specification PDF (Version 1.3, the version the view names), read from the local, gitignored `data/curriculum/sources/aqa-a-level-economics.pdf`; none of it is committed. All 93 headings and section codes match (six titles differ only because the PDF wraps them across lines). Three summaries said things the PDF doesn't (4.1.1.1 ceteris paribus and model testing, 4.1.1.3 "rewards", 4.1.2.3 heuristics) and were reworded. `verified` stays null. All 29 AQA views have now had the check.
- **Count correction.** The A level Chemistry summary fixes were eight points, not six: 3.1.12.1, 3.3.1.2, 3.3.4.2, 3.3.5.1, 3.3.5.3, 3.3.6.1, 3.3.6.2, 3.3.12.2. The earlier changelog merged 3.3.1.2 with 3.3.4.2 and omitted 3.3.5.1 (hydration of alkenes). Totals across the 27 web-checked views: 18 summaries, plus these 3 for Economics, so 21 summaries in all, and 30 or so headings.

## All 29 AQA views marked verified (28 Dec 2026, owner decision)

- The owner (Seren Aitchison) confirmed the 29 views after the wording pass and asked for `verified: { date: "2026-12-28", by: "Seren Aitchison", version }` on each; `version` is the view's own version string.
- What this does and doesn't say: the views are still `wording: "paraphrased"`. The page note now reads "Wording is Gradify's; structure checked" instead of "Not yet checked against the original", and it still never says the wording is AQA's. It claims nothing about lesson coverage: that comes only from the mapping store.
- The check that preceded it was AI-assisted and targeted (headings, section codes, distinctive terms), not a sentence-by-sentence reading; the owner's sign-off is the owner's.
- GCSE Computer Science's 33 links were already recorded on this branch as provisional partial links on 27 Dec 2026 (the six borderline rows resolved against AQA's text), so nothing is outstanding there.

## Maths and Law lessons tagged by level (28 Dec 2026, owner decision)

- **Why.** Maths and Law lessons had no `LV:` line, so the level audit couldn't tell whether a proposed lesson suited GCSE, A level or university. The lessons' own text rarely states its level (about 90% silent), so keyword evidence wasn't enough.
- **Maths (269 of 1,077 tagged).** Each lesson's title and first objective were read and classified individually: 76 GCSE, 29 "GCSE and A level", 84 A level, and 80 University (the units on abstract algebra, multivariable calculus, analysis and topology, wholly degree-level). Judged conservatively: where a lesson's level was unclear (for example complex numbers, limits, combinatorics beyond the binomial theorem, Bayes and most distributions) it stays untagged, and so does anything not written as maths teaching (qualification overviews, number bases, Functional Skills-style everyday maths). This is an AI-assisted classification, not a person's.
- **Law (all 480 tagged University · Degree level).** The lessons are written to LLB and SQE standard (case authorities with year and court, Land Law, Equity and Trusts, Probate, SQE2 skills), which is above A level Law 7162. That quarantines them from A level Law coverage: they can never count toward its coverage figures unless a person decides otherwise. A level Law needs lessons written for A level.
- **Result (`docs/spec-level-audit.md`).** Level-matched strong proposals now exist for A level Maths 7357 (36 proposals across 38 lessons) and GCSE Maths 8300 (25 across 27), besides GCSE Computer Science (29) and GCSE History (coarse, skipped). A level Law joins Physics and Engineering as "all university-level".
- **Nothing promoted.** These are review-queue candidates only. Promotion still needs a person with the statement text, the 3-statement cap per lesson, and `decide`. No link, LINKS file or coverage figure changed.

## Maths review queues: GCSE 8300 and A level 7357 (28 Dec 2026)

- **What.** Every level-matched strong proposal was reviewed (23 for GCSE Maths, 33 for A level Maths), the statement text read from AQA's published pages (kept local; by hash where it matches and by AQA's own code, N4, A17, G5, B5, F4 and so on, where it doesn't) against each proposed lesson's objectives. Files: `docs/spec-review/aqa-{gcse,a-level}-maths-{queue.json,packet.md}`.
- **GCSE Maths:** 17 READY_PARTIAL, 5 BETTER_LESSON_EXISTS, 1 NEEDS_STATEMENT_CHECK. **A level Maths:** 19 READY_PARTIAL, 9 BETTER_LESSON_EXISTS, 3 NEEDS_STATEMENT_CHECK, 2 REJECT (small-angle approximations; trig in context).
- **No lesson stands for more than 3 statements.** Nothing was promoted: the mapping store, LINKS and coverage figures are unchanged. A person records the READY_PARTIAL rows with `decide`, as for Computer Science, and the BETTER_LESSON_EXISTS rows should be re-pointed first.
- **One flagged gap:** A level H4 (integration as the limit of a sum) is best taught by "Riemann sums" (u07-28), which was left untagged because its level is unclear, so it can't count until it is tagged.
- `review-packet.mjs` now finds a spec's course from the spec view when the catalogue doesn't name it.

## Maths links recorded as provisional partial links (28 Dec 2026, owner decision)

- **Recorded 47** with `decide()`, partial coverage, `by: "owner-confirmed 28 Dec 2026 (checked against AQA text)"`, never verified: GCSE Maths 8300 21 (17 ready + 4 swaps), A level Maths 7357 26 (19 ready + 7 swaps). No lesson stands for more than 3 statements. The queue files mark each with `recorded: <lesson>`.
- **Swaps recorded to the better lesson:** GCSE N12 (u01-29), G9 (u05-11), G12 (u05-20), P4 (u12-01); A level OT1.4 (u03-34), B3 (u03-13), E5 and E8 (u06-21), F5 (u03-22), N2 (u12-30), O3 (u13-13). Each swap lesson's level tag was checked against the qualification.
- **Left unmapped:** GCSE R6 (the ratios lesson doesn't state ratio-as-fraction), A level F1 (u03-22 teaches solving, not the a^x and e^x function and graph), A level H4 (u07-28 Riemann sums, untagged), the 4 needs-a-read rows (P2; D6, J5, N3), and the 2 rejected rows (E2, E9).
- Views, coverage reports and the level audit were regenerated. The wording is Gradify's; links are provisional until a person verifies them.

## The 9 held Maths rows reviewed (28 Dec 2026): none recorded, all stay unmapped

Each statement's AQA text was read against every candidate lesson in the Maths units that carry a school level, plus a title search of the rest.
- **GCSE R6** (ratio or fraction relating two quantities): only u01-19 fits, and its objectives (simplify, share, direct proportion) don't state it. A person who reads the lesson could record it.
- **GCSE P2** (expected outcomes of repeated experiments): u12-01 doesn't teach it; u12-14 is university-level expected value. No lesson.
- **A level F1** (the functions a^x and e^x and their graphs): no lesson teaches the function and graph; u03-22 only solves equations. No lesson.
- **A level D6** (sequences in modelling), **J5** (vectors in context), **N3** (choosing a distribution), **E9** (trig in context), **E2** (small-angle approximations): no lesson in the library covers them at A level (the proposed lessons are overviews or the wrong topic). Gaps in the course, not mapping choices.
- **A level H4** (integration as a limit of a sum): u07-28 Riemann sums matches the content, but it is untagged and likely above A level depth, so it stays out.
Nothing in the store changed. These are lesson-writing gaps to pass to the external writer.

## Maths closed out; Law queue (28 Dec 2026, owner decision)

- GCSE R6 stays unmapped: u01-19's objectives don't state it, and the objective-match rule stays strict. The gaps (GCSE P2, R6; A level F1, D6, J5, N3, E2, E9, H4) are listed for the external writer in `docs/spec-review/maths-content-gaps-for-writer.md`. u07-28 stays out until level-checked.
- A level Law 7162 has no queue to review: every proposed lesson is tagged University, so none is level-matched. It needs lessons written for A level. The level audit now lists level-matched proposals only for GCSE History (coarse, skipped by rule), GCSE Computer Science (the 29 not recorded) and the 14 unrecorded Maths rows.

## Computer Science swaps reviewed (28 Dec 2026)

Of the 5 BETTER_LESSON_EXISTS rows (all section 3.4.4, proposed against the Python interpreter lesson u02-01), 2 are recorded as provisional partial links, owner-confirmed and AI-checked against AQA's text: **3.4.4.e** (high-level language) to u08-07 (GCSE · Foundation) and **3.4.4.n** (interpreter) to u08-08 (GCSE · Application). Both were matched to AQA's statement text by hash. **3.4.4.b, q and s** stay proposals: their text doesn't match by hash (the importer merged lines), so I couldn't read them exactly; either u08-07 or u08-08 is likely and a person should confirm. Nothing else changed.

Update (28 Dec 2026, owner decision): the remaining swaps **3.4.4.b** (different levels of programming language) to u08-07 and **3.4.4.s** (differences between the three translators) to u08-08 are recorded as provisional partial links. Their AQA text didn't match by hash, so it was located by position among the neighbouring statements that did; the link notes say "matched to AQA text by position". **3.4.4.q** stays a proposal (its text couldn't be located).

## Computer Science: capped rows audited (28 Dec 2026, owner decision)

The 22 CAPPED_NEEDS_AUDIT rows (lessons already standing for 3 statements) were audited: AQA's statement text was found by hash for 8 of them and read against the lesson's objectives. **8 recorded** as provisional partial links, marked "audited over the 3-statement cap": 3.3.2.i (u06-02), 3.3.3.b and d (u06-07), 3.3.5.b (u06-08), 3.3.6.e and g (u06-09), 3.3.7.g and i (u06-11). The cap rule is unchanged for unaudited rows; the queue marks these `audited: true`.
**14 stay open:** 3.3.2.k, 3.3.3.l, 3.4.2.d and g, and 3.3.6.a, c, d, f, i, k, m, n, o, r. For most, AQA's text couldn't be located by hash. 3.3.6.r (write a bit pattern from a bitmap) and the "convert binary to bitmap" items aren't taught by u06-09 at all, so that statement needs a new lesson or a different one. Bitmap images was proposed for 15 statements; the lesson fairly covers about 6.

Update (28 Dec 2026): searched the Computing course for a lesson that teaches converting between a bit pattern and a bitmap (3.3.6.q and r). None does: u06-09 covers pixels, colour depth and file size only. Logged as a content gap in `docs/spec-review/computing-content-gaps-for-writer.md`. No links changed.

Update (30 Dec 2026, owner decision): 10 more capped Computer Science rows recorded as audited provisional partial links, their AQA text located by position, not hash: **3.3.6.a, c, d, f, i, k, m, n, o** (u06-09) and **3.3.3.l** (u06-07). Reasoning: in 3.3.6 the letters run in AQA's order, 3.3.6.p is the file-size calculation block and q, r are the last two (binary to bitmap and back), so a to o all fall in the pixel, image size, colour depth, representation and file-size content that u06-09 teaches; in 3.3.3 l sits between the mega and giga prefix lines. Link notes say "text located by position". Left open: 3.3.2.k (a minor fact, "hexadecimal: FF"), 3.4.2.d and g (could be circuit diagrams or Boolean expressions, which u01-11 doesn't teach), and 3.3.6.q and r (content gap).

## Computer Science: the 10 position-based links spot-checked against AQA's PDF (30 Dec 2026)

AQA's specification PDF (the source the index was built from, `source` in `kit/curriculum/specs/aqa-gcse-computer-science.json`) was downloaded to scratch and read with `layout.mjs`. Hashing each wrapped line-fragment of a layout block recovers the text of **263 of 375** statements (previously 179), because the index's statements are fragments of AQA's wrapped lines. Local only; no AQA text committed.
- **Confirmed:** 3.3.6.a, c, d, f, i, k, m, n, o are fragments about pixels, image size notation, colour depth and the effect on file size, all taught by u06-09. 3.4.4.b is "most programs are written in high-level languages and be able to explain why", which u08-07 covers; 3.4.4.s is "each line of assembly language is assembled into a single machine code instruction", a partial fit for u08-08 (assemblers). Their link notes now say "checked against AQA's published PDF".
- **Reversed:** 3.3.3.l is AQA's note that students need not know kibi or mebi, so u06-07 teaching them doesn't cover it. Back to a proposal.
- **Newly recorded:** 3.4.2.d (truth tables for simple circuits, u01-11). 3.4.2.g (construct circuit diagrams) stays open: u01-11 doesn't teach drawing circuit diagrams.
- Net recorded Computer Science links: 55.
- This recovers the text for most of the other open statements too, so reviewing the rest of the Computer Science specification can now be done against the real wording.

## Computer Science weak proposals reviewed (30 Dec 2026, owner decision)

Of 160 statements with weak-only proposals, 20 were recorded as audited provisional partial links ("audited weak proposal, checked against AQA's published PDF"): 3.2.2.c, e, f, h, l; 3.2.3.b, d, e; 3.2.8.e, f, i, j, k; 3.2.11.f; 3.3.2.b; 3.3.3.m, o; 3.3.7.b, c, h. 3.2.8.j and k and 3.3.2.b point at a better lesson than proposed (u06-08, u06-01). The rest stay proposals: fragments, the wrong topic, or no GCSE lesson (networking, security, operating systems, databases and ethics: see the correction below). Details: `docs/spec-review/aqa-gcse-computer-science-weak-review.md`. Recorded Computer Science links: 75.

**Correction (30 Dec 2026).** The note above, and the earlier review sheet, said no GCSE lesson teaches the networking, security, operating-system, architecture, database and ethics statements. That was wrong. The Computing course has GCSE-tagged lessons for them (u07-02 fetch-decode-execute, u07-07 cache, u07-08 storage, u07-12 embedded systems; u08-01 operating system, u08-06 utilities, u08-11 and u08-12 software; u09-01 to u09-04, u09-06, u09-10 networks; u10-01 and u10-02 databases; u12-01 to u12-04 security; u12-12 and u12-13 copyright and environment). The matcher never proposed them, so those sections (3.4.3, 3.4.5, 3.5, 3.6, 3.7, 3.8: about 130 statements, none recorded) are a mapping task. No content brief for the writer is needed for them. A few lessons are A level only (u07-05, u08-02, u08-13, u09-08, u12-14) and can't count.

## Computer Science: architecture, software, networks, security, databases and law mapped (30 Dec 2026, owner decision)

49 statements in sections 3.4.3, 3.4.5, 3.5, 3.6, 3.7 and 3.8 were recorded as audited provisional partial links, each a self-contained point read against AQA's published PDF text and taught by a GCSE-tagged lesson: u08-01 (3.4.3 operating system functions, 6), u07-01/03/04/06/12 (3.4.5 control unit, registers, buses, clock, volatility, embedded systems, 6), u09-01/04/06/07/10 (3.5 network types, cables, protocols, the four TCP/IP layers, 17), u12-04/02/01/05/10 (3.5 and 3.6 security methods, social engineering, malware, penetration testing, hacking, 11), u10-02/03/06/07 (3.7 tables, keys, SELECT, FROM, WHERE, ORDER BY, 9). Recorded Computer Science links: 124 (35 points: 24 partial, 11 unchecked).
**Left unrecorded:** fragments with no clear meaning or whose text could not be located; 3.4.5 memory hierarchy and cloud storage (no lesson covers cloud storage), 3.5.ab MAC address filtering, pharming, misconfigured access rights, removable media and unpatched software (3.6.2.d, f, g, h), 3.6.1.a (a definition no lesson gives), 3.6.3 (text not located), 3.8 societal-impact areas (u12-14 is A level), and the 3.3.8 compression rows. Link notes say "audited mapping, checked against AQA's published PDF". Maps in `queue.mapReview`.

Update (30 Dec 2026): the remaining Computer Science security, networking and societal-impact gaps (pharming, MAC address filtering, common vulnerabilities, defining cyber security, cloud storage, societal-impact lesson at GCSE level, the term blagging) are written up for the external writer in `docs/spec-review/computing-content-gaps-for-writer.md`. 3.6.3 is not a gap: its text hasn't been located yet.

Update (30 Dec 2026): 3.6.3's text was located (AQA's published web page: five security measures). 3.6.3.b (password systems) is recorded to u12-04 and 3.6.3.e (automatic software updates) to u12-01, whose patching content is the nearest fit (partial). 3.6.3.a (biometrics), c (CAPTCHA) and d (email confirmation) are not taught and are added to the writer's brief. Recorded Computer Science links: 126.

Update (30 Dec 2026, owner decision): 43 more Computer Science statements recorded as audited provisional partial links across algorithms (3.1.1, 3.1.3, 3.1.4), programming (3.2.1 to 3.2.10), data representation (3.3.1 to 3.3.8) and translators (3.4.4): 37 with text located by hash, and the six searching statements 3.1.3.a to f by position (a, b linear search u04-01; c to f binary search and the comparison u04-02), since the link note says "text located by position". Recorded Computer Science links: 169 (35 points: 33 partial, 2 unchecked). The remaining gaps, mostly points the library teaches only at A level (efficiency, Huffman, records, local variables) or not at all (logic circuit diagrams, authentication routine), are added to the writer's brief. Not recorded: fragments with no clear meaning, 3.2.1.b to f (text not located).

Update (30 Dec 2026, owner decision): the last two unchecked Computer Science points are genuine content gaps already in the writer's brief: 3.1.2 (comparing efficiency, GCSE-tagged lessons needed) and 3.6.1 (defining cyber security). 3.2.1.b to e (the data-type list: the concept, integer, real, Boolean) are recorded to u02-03 with text located by position; 3.2.1.f is left open, because it is either "character" or "string" and u02-03 doesn't teach characters separately. Recorded Computer Science links: 173.

## GCSE Maths 8300: 39 more links recorded (30 Dec 2026, owner decision)

AQA's PDF text was recovered locally for all 97 statements with `aqa-refs.mjs` (the committed index is unchanged). 39 clear fits were recorded as audited provisional partial links ("audited mapping, checked against AQA's published PDF"), each to a GCSE-tagged lesson; the earlier recount of "38" was a miscount of the table. Recorded GCSE Maths links: 60 (13 points: 12 partial, 1 unchecked). Not recorded: statements no lesson teaches (graphs of reciprocal and exponential functions, iterative methods, compound units, rates of change, frequency trees, statistical diagrams, histograms, scatter graphs) and R3, R6, A1, G6, G11, which the lessons don't state. Sheet: `docs/spec-review/aqa-gcse-maths-remaining-review.md`. A level Maths 7357's text is recoverable the same way and is not yet reviewed.

## A level Maths 7357: 29 more links recorded (30 Dec 2026, owner decision)

AQA's PDF text was recovered locally for all 105 statements with `aqa-refs.mjs` (the committed index is unchanged). 29 clear fits were recorded as audited provisional partial links ("audited mapping, checked against AQA's published PDF"), each to an A level or "GCSE and A level" lesson: B6, B7, B9, C1, C2, D1, D2, E1, E3, E6, E7, F3, G1, G2, H2, H5, I3, J1 to J3, K1, L2, L3, M2, O1, O2, Q3, R2, S1. Recorded A level Maths links: 55 (22 points: 18 partial, 4 unchecked). Not recorded: B1 and B4 (the only lessons are GCSE-tagged), the overarching themes, and statements no lesson teaches (exponential function and graph, differential equations, root location and iteration, most of mechanics); H4 waits on a level check of u07-28. Sheet: `docs/spec-review/aqa-a-level-maths-remaining-review.md`.

Update (31 Dec 2026): the Maths and Computer Science gaps are consolidated into one prioritised brief for the external writer, `docs/spec-review/writer-brief-prioritised.md`: quick wins first, then new lessons ordered by statements unlocked (GCSE statistics and probability, GCSE societal impact of computing, A level kinematics and forces lead). Counts are approximate.
