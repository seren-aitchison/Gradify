# Teacher and institution features: what we must have

**How this was made, and its limits.** Written from working knowledge of Google Classroom, Microsoft Teams for Education / Assignments, Canvas, Moodle, Schoology, Seesaw, ClassDojo, Kahoot!, Quizizz, Blooket, Quizlet (teacher plans), Educake, Seneca, Satchel One (Show My Homework), Sparx, Century, Carousel and Edulink. I could not fetch those sites from this environment (its network allows only a short list of hosts), so **nothing here is a live audit**: before it drives pricing or sales claims, someone should re-check the competitor columns against the real products.

**Status key:** ✅ built · 🟡 partly · ❌ not yet. **Tier:** P0 = a school won't adopt without it, P1 = wins comparisons, P2 = delight.

## 1. Classes and rosters
| Feature | Status | Tier |
|---|---|---|
| Create a class, join with a code and a nickname (no student email) | ✅ | P0 |
| Class settings: rename, message to the class, lock joining, new code | ✅ | P0 |
| Printable QR join poster | ✅ | P1 |
| Remove a student, finish a class | ✅ | P0 |
| Join through Google Classroom / Microsoft sign-in so real names appear | ❌ | P0 for schools |
| Roster import (CSV, Google Classroom, Microsoft, Wonde / ClassCharts / SIMS / Arbor via MIS) | ❌ | P0 for schools |
| Co-teachers and teaching assistants, with roles | ❌ | P0 |
| Several classes in one view, year groups, subjects, archive and restore | 🟡 | P1 |
| Duplicate a class for next term; carry the work over | ❌ | P1 |
| Student groups / sets inside a class (differentiated work) | ✅ (group per student; task for everyone or one group) | P1 |
| Seating plan | ❌ | P2 |
| Parent/guardian view and weekly email | ❌ | P1 |

## 2. Setting work
| Feature | Status | Tier |
|---|---|---|
| Set a flashcard set as a task with a due date | ✅ | P0 |
| Note/instructions on a task, editable after setting | ✅ | P0 |
| Set a quiz (multiple choice from a set) as a task | 🟡 (mock exam, lesson, unit, past paper still missing) | P0 |
| Set a live game as homework (self-paced mode of the live quiz) | ❌ | P1 |
| Assign to the whole class, a group or one student | ✅ | P0 |
| Schedule a task to open later; repeat weekly | ❌ | P1 |
| Set a link (lesson, past paper, video) as a task | ✅ (file upload not yet) | P1 |
| Question bank: tag questions by topic and exam-board spec point; build a quiz from the bank | ❌ | P0 |
| AI: make a task from a topic, a spec point or an uploaded page; AI-generated variants for differentiation | 🟡 (AI study tools exist, not wired to tasks) | P1 |
| Templates and a shared library of teacher-made sets (school-wide) | ❌ | P1 |
| Exam-board alignment: AQA, Edexcel, OCR, WJEC/Eduqas, CCEA, SQA tags on every task | ❌ | P0 UK |
| Retrieval-practice scheduler (spaced, interleaved homework set automatically) | ❌ | P1 (our edge: FSRS) |

## 3. Marking, feedback and results
| Feature | Status | Tier |
|---|---|---|
| Score per student per task, class grid, CSV export | ✅ | P0 |
| Hardest cards per task, who needs a word, overdue/due-soon | ✅ | P0 |
| Per-student page: every task, score, cards missed, group | 🟡 (trend and time spent not yet) | P0 |
| Per-question analysis across the class and wrong-answer breakdown | 🟡 (cards only) | P0 |
| Teacher comment and mark per student per task, shown to the student | ✅ | P0 |
| Extended-answer marking with AI assist and teacher override (mark scheme aware) | ❌ | P1 |
| Predicted-grade view from mock exams and boundaries | 🟡 (student-side grades exist) | P1 |
| Gradebook export to Google Sheets / Excel / MIS | 🟡 (CSV only) | P0 |
| Late work flagged; extensions per student | ✅ ("excused" not yet) | P1 |
| Cheating / integrity signals (very fast finish, copy-paste) | ❌ | P2 |

## 4. Live teaching
| Feature | Status | Tier |
|---|---|---|
| Live quiz with join code, QR, teams, podium, results CSV | ✅ | P0 |
| Names filter (no inappropriate names), kick a player | ✅ | P0 |
| Quiz from any set; true/false and mixed | ✅ | P1 |
| Pause, skip, show-the-answer-explanation, re-ask missed questions at the end | ❌ | P1 |
| Question types: type-in answer, order, match, image-based | ❌ | P1 |
| Self-paced "game" mode and assign it as homework | ❌ | P1 |
| Exit tickets / polls / word cloud / "show me you get it" with no scores | ❌ | P1 |
| Present mode for a whiteboard, large type, colour-blind safe, screen-reader friendly | 🟡 | P0 |
| Accounts-free for students under 13, COPPA/UK-GDPR safe | ✅ (nickname only) | P0 |

## 5. Communication
| Feature | Status | Tier |
|---|---|---|
| Message to the class | ✅ | P0 |
| Per-student private comment; student can ask a question | ❌ | P1 |
| Push and email reminders for due work (student and parent) | ❌ | P0 |
| Class stream / announcements history | ❌ | P2 |

## 6. School and trust (what a head of IT / DPO asks)
| Feature | Status | Tier |
|---|---|---|
| Single sign-on: Google Workspace, Microsoft Entra, Clever/ClassLink-style, Apple School Manager | ❌ | P0 |
| School accounts, admin console, bulk invite, licences by seat | ❌ | P0 |
| Data protection: DPA, data map, retention, delete on request, UK-GDPR / Age-Appropriate Design Code statement | 🟡 (nothing stored beyond nickname) | P0 |
| DfE filtering and monitoring compatibility; no third-party trackers on student pages | 🟡 | P0 |
| Safeguarding: report a concern from a student name/message; profanity filter on all free text | 🟡 (names only) | P0 |
| Accessibility statement (WCAG 2.2 AA), VPAT | 🟡 (docs/ACCESSIBILITY.md) | P0 |
| School-wide analytics: department, year group, subject, intervention lists | ❌ | P1 |
| Audit log; export all data | ❌ | P1 |
| Uptime/status page; SLA; support route | ❌ | P1 |
| Invoice / purchase-order billing and a quote page | ❌ | P0 sales |

## 7. Student side of homework
| Feature | Status | Tier |
|---|---|---|
| "My tasks" with due chips and progress | ✅ | P0 |
| Streaks and rewards for completing set work (not just individual study) | ❌ | P1 |
| Offline: do set work on the bus, sync later | ❌ | P1 |
| Notifications on the phone | ❌ | P0 |

## 8. The order we should build
1. **Per-student page + teacher comments + more task types** (set a quiz/mock/lesson, not only cards). This is the biggest gap to Educake/Sparx/Seneca.
2. **Groups, assign-to-student, extensions.**
3. **Google Classroom and Microsoft sign-in with roster sync; school accounts and an admin console.** Needs a decision on accounts for under-13s with the school as controller.
4. **Reminders** (push once the app has it, email now) for students and parents.
5. **Exam-board tagging and the question bank**, plus the retrieval-practice scheduler.
6. **Reporting for heads of department and a school dashboard.**

Do 1 and 2 before selling to schools: everything in 3 onward needs a legal/commercial decision from you (DPA, pricing, who is data controller).
