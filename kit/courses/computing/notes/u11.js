// TechGradify Software Engineering and Object-Oriented Programming (content standard 2). Added by scripts/new-course.mjs add-notes.
export default `
## The software development life cycle
LV: GCSE · Foundation
S: Software is built in stages, from finding out what users need to keeping the finished program running for years. The software development life cycle (SDLC) names those stages and what each produces, and shows why skipping one usually costs more later.
O: Describe the stages of the software development life cycle
O: State what each stage produces and who is involved
O: Explain why faults found late cost more to fix than faults found early
H: The stages
P: The **software development life cycle** (SDLC) is the sequence of activities that takes a program from an idea to a working system and keeps it useful. Names vary between textbooks and exam boards, but most describe the same stages. The running example for this unit is a school that wants a library loans system to record which student has which book and to chase overdue loans.
- **Analysis**: investigate the problem and the current system, talk to the stakeholders and agree a requirements specification. A **feasibility study** may first check whether the project is worth doing at all (cost, time, technology, law).
- **Design**: plan how the system will work: its modules, data structures, algorithms, user interface and test plan.
- **Implementation**: write the code, following the design.
- **Testing**: check that the system works and meets the requirements.
- **Deployment** (installation): put the system into use, transfer existing data and train the users.
- **Evaluation**: judge the finished system against the requirements and collect user feedback.
- **Maintenance**: fix faults, adapt to changes and add features for the rest of the system's life.
X: Follow the library system through the cycle.
> Analysis: interviewing the librarian shows that loans are written on paper cards and overdue books are found by hand once a term. One requirement: "the system lists every overdue loan on demand".
> Design: a loans table with the fields student_id, book_id, date_out and date_due; a function that compares date_due with today's date; a sketch of the overdue-list screen.
> Implementation: the programmer writes the function and the screens in Python.
> Testing: a loan due yesterday appears in the list; a loan due today doesn't.
> Deployment and evaluation: the paper cards are entered, the staff are trained, and a month later the librarian confirms that overdue books are now chased every week.
K: Each stage produces something the next depends on: requirements feed the design, the design guides the code, and testing and evaluation check the result against the original requirements.
H: Why the order matters
P: A mistake made early spreads into everything built on it. A misunderstood requirement found during analysis costs a conversation to fix; the same misunderstanding found after deployment may mean changing the data, rewriting code, retesting and retraining users. That is why analysis and design are worth the time, and why many teams now test and collect feedback throughout development rather than only at the end.
P: It is called a *cycle* because evaluation and maintenance produce new requirements, which start a fresh round of analysis for the next version.
!: Thinking testing starts only after all the code is written. Test planning begins during design and code is tested as it is written; final testing then checks the complete system.
EV: established | Faults found late in development are generally more expensive to fix than those found early, which is the main argument for careful analysis and early testing.
EV: contested | The size of the late-fix penalty (often quoted as 10 or 100 times) is disputed, because much of the original data is old and comes from large, document-heavy projects.
T: Software development life cycle | The stages a software system passes through: analysis, design, implementation, testing, deployment, evaluation and maintenance
T: Feasibility study | An early investigation of whether a project is technically, economically, legally and practically worth doing
T: Stakeholder | Anyone with an interest in a system, such as its users, its client, its developers or people affected by it
SUM: The SDLC stages are analysis, design, implementation, testing, deployment, evaluation and maintenance.
SUM: Each stage produces what the next needs, and faults found late cost more to fix, so the early stages deserve care.
SRC: AQA, A-level Computer Science 7517 specification, section 4.13 "Systematic approach to problem solving" | standard | 2015
SRC: Sommerville I., Software Engineering, 10th edition, Pearson, chapter 2 "Software processes" | secondary | 2016
Q: What does the analysis stage produce? | A requirements specification: an agreed statement of what the system must do and the constraints it must meet.
Q: Why is the software development life cycle described as a cycle? | Evaluation and maintenance produce new requirements, which lead back into analysis for the next version.
Q: What does a feasibility study decide? | Whether a project is worth starting, given its cost, time, technology and legal constraints.
M1#computing-u11-01-q1@1: In which stage are the system's data structures, algorithms and user interface planned? | Design | Analysis | Implementation | Evaluation | Design decides how the system will work; analysis decides what it must do, and implementation writes the code.
M2#computing-u11-01-q2@2: Before work starts, a team checks whether a project can be built within budget, with available technology and within the law. What is this? | A feasibility study | An acceptance test | Corrective maintenance | A user guide review | A feasibility study, at the start of analysis, decides whether the project is worth starting at all.
TF1#computing-u11-01-q3@2: Evaluation compares the finished system with the requirements agreed during analysis. | true | Evaluation judges how well the system meets its original requirements and gathers feedback from users.
M3#computing-u11-01-q4@3: After deployment, staff find the library system mixes up students who share a name, a case nobody raised in analysis. Why is this costly now? | The data design, code, tests and training may all need to change | Only one sentence of the user guide needs rewriting | Deployed systems can never be changed, so it must be rebuilt | The compiler will now refuse to run the program at all | A fault rooted in the requirements runs through every later stage, so fixing it after deployment means reworking each of them.
SA3#computing-u11-01-q5@2,3: Describe what happens in the analysis, design and testing stages of developing the school library system, and explain why skipping analysis is risky. | Analysis: the developer interviews the librarian and observes the paper system, identifies stakeholders (librarian, students, staff) and agrees a requirements specification, such as "list every overdue loan on demand". Design: the developer plans the modules, the loans table and its fields, the algorithm for finding overdue loans, the screens and a test plan. Testing: the code is checked against the test plan and the requirements, for example that a loan due yesterday is listed and one due today isn't. Without analysis the developer guesses what is needed; misunderstandings are then found only after the system is built or deployed, when changing the data, code and tests costs far more than an early conversation would have. | Analysis activities and output ; Design contents ; Testing against requirements with an example ; Explains the risk of guessing requirements ; Links late discovery to higher cost

## Waterfall and agile methods
LV: A level · Evaluation
S: A development methodology decides how the stages of the life cycle are organised: once each in order, or repeatedly in short cycles. Waterfall and agile are the two main families, and the right choice depends on how well the requirements are known and how much they are likely to change.
O: Describe the waterfall model and its strengths and weaknesses
O: Describe agile methods, including Scrum and extreme programming, and the spiral and RAD models
O: Evaluate which methodology suits a given project
H: Waterfall
P: In the **waterfall** model each stage is completed and signed off before the next begins: requirements, design, implementation, testing, deployment, maintenance. Documents pass from one stage to the next, and going back is expensive. It gives clear milestones, predictable plans and thorough documentation, and suits projects whose requirements are stable and well understood, or safety-critical work where every stage must be verified and recorded. Its weakness is that users see working software only near the end, so misunderstood requirements surface late.
P: The model is usually traced to Winston Royce's 1970 paper. Royce drew the sequential diagram but warned that a single pass through it was risky, and recommended feedback between stages, building a pilot version first and involving the customer throughout.
H: Agile methods
P: The **Agile Manifesto** (2001) values "individuals and interactions over processes and tools, working software over comprehensive documentation, customer collaboration over contract negotiation, responding to change over following a plan". Agile methods deliver software in short **iterations**, each producing a working increment that users can try, so requirements can change between iterations.
- **Scrum**: work is done in **sprints** of a month or less. A product owner orders the **product backlog**; the developers choose items for each sprint, meet briefly every day, show the result at a sprint review and reflect on how they worked in a retrospective.
- **Extreme programming** (XP): pair programming, test-driven development, continuous integration, small frequent releases and a customer working alongside the team.
- **Spiral model** (Boehm, 1988): repeated loops of planning, risk analysis, building and evaluation, each loop tackling the biggest remaining risk first; suited to large, high-risk projects.
- **Rapid application development** (RAD): build prototypes quickly, let users try them and refine them; useful when the interface matters and users can't specify everything in advance.
X: Choose a methodology for two projects.
> Project A: control software for a hospital infusion pump. The requirements are fixed by regulation, and every stage must be documented and verified.
> Waterfall, or a heavily documented variant such as the V-model, fits: the requirements are stable, and evidence for the regulator matters more than early releases.
> Project B: the school library app, where the librarian isn't sure which reports she wants and students will use it on their phones.
> Agile fits: two-week sprints deliver the loan screen first, the librarian tries it and reorders the backlog, and the final system matches what she actually needs.
K: Waterfall suits stable, well-understood requirements and heavily regulated work; agile suits requirements that are uncertain or likely to change, where users can give frequent feedback.
!: Thinking agile means no planning and no documentation. Agile teams plan every sprint and document what is needed; the manifesto values working software more than documentation, not instead of it.
EV: established | The Agile Manifesto was written by 17 software practitioners in February 2001 and set out four values and twelve principles.
EV: contested | Industry surveys report that agile projects succeed more often than waterfall ones, but they rely on self-reported definitions of success and can't control for the kind of project.
T: Waterfall model | A methodology in which each development stage is completed and signed off before the next begins
T: Agile | A family of methodologies that build software in short iterations, with frequent user feedback and changing requirements
T: Sprint | In Scrum, a fixed period of a month or less in which a usable increment of the product is produced
SUM: Waterfall runs the stages once in sequence: predictable and well documented, but changes are costly and users see the product late.
SUM: Agile methods (Scrum, XP) and the spiral and RAD models iterate, building feedback and change in; the choice depends on how stable the requirements are.
SRC: Royce W. W., "Managing the development of large software systems", Proceedings of IEEE WESCON, 1–9 | primary | 1970
SRC: Beck K. et al., Manifesto for Agile Software Development | primary | 2001 | https://agilemanifesto.org/
SRC: Schwaber K. and Sutherland J., The Scrum Guide | guidance | 2020 | https://scrumguides.org/scrum-guide.html
SRC: OCR, A Level Computer Science H446 specification, section 1.2.3 "Software development" | standard | 2015
Q: What does each Scrum sprint produce? | A usable increment of working software, shown to stakeholders at the sprint review.
Q: Which methodology puts risk analysis at the centre of each loop? | The spiral model (Boehm, 1988).
Q: Name two practices of extreme programming. | Any two of: pair programming, test-driven development, continuous integration, small frequent releases, an on-site customer.
M1#computing-u11-02-q1@1: In the waterfall model, when does each stage begin? | When the previous stage is complete and signed off | As soon as the client asks for a new feature | At the start of every two-week sprint | Whenever users reject the latest prototype | Waterfall is sequential: a stage starts only once the one before it has been completed and approved.
M2#computing-u11-02-q2@2: Which practice belongs to extreme programming? | Two programmers writing code together at one computer | Approving the full design before any code is written | Releasing the software only once, at the very end | Writing every document before requirements are gathered | Pair programming is a core XP practice, alongside test-driven development and continuous integration.
TF1#computing-u11-02-q3@1: Royce's 1970 paper recommended a strict single pass through the stages with no feedback. | false | Royce described the single-pass approach as risky and recommended feedback, a pilot version and customer involvement.
M3#computing-u11-02-q4@3: A start-up is building an app but doesn't yet know which features customers will pay for. Which approach suits it best? | An agile method with short releases tested on real users | Waterfall, fixing every requirement before any design | Waterfall, with all testing left until the final release | No methodology, coding features as they occur to staff | With uncertain requirements, short iterations let the team learn what customers want before investing heavily.
SA3#computing-u11-02-q5@2,3: Evaluate waterfall and agile methods for a bank's new mobile app, which must meet strict security regulations but whose features will change with customer demand. | Waterfall gives a full, signed-off specification and documentation at every stage, which helps show regulators that security requirements were designed and tested; but the features are expected to change, and in waterfall changes are costly and customers would see the app only at the end. Agile delivers working increments every few weeks, so features can follow customer feedback and the riskiest parts can be tried early; but documentation and compliance evidence must be deliberately maintained, which pure agile teams can neglect. A sensible choice is agile development (such as Scrum) with security requirements kept as fixed, non-negotiable items in every sprint, security testing in each iteration and enough documentation to satisfy the regulator. | Waterfall strength for regulation ; Waterfall weakness for changing features ; Agile strength for changing features ; Agile risk for compliance ; Justified conclusion, possibly a hybrid

## Requirements and analysis
LV: A level · Application
S: Analysis turns a vague problem into a precise list of requirements that the finished system can be tested against. It means finding the stakeholders, investigating how things work now, and writing requirements that are clear, measurable and agreed with the client.
O: Describe methods of gathering requirements from stakeholders
O: Distinguish functional and non-functional requirements and write measurable success criteria
O: Prioritise requirements and use abstraction to decide what a system needs to model
H: Finding out what is needed
- **Interviews**: detailed, and answers can be followed up; time-consuming, so only a few people are asked.
- **Questionnaires**: reach many users quickly and give comparable answers; there is no follow-up, and response rates can be low.
- **Observation**: watching the current system in use reveals steps people forget to mention; people may behave differently while watched.
- **Document analysis**: existing forms, reports and records show what data is really stored and produced.
P: The analyst also identifies the **stakeholders**; the **inputs, processes, outputs and storage** of the current system and its problems; and the **constraints** on the new one, such as budget, deadline, hardware and law (for example data protection).
H: Writing requirements
P: A **functional requirement** says what the system must do: "the system shall record the date each book is borrowed". A **non-functional requirement** says how well, or under what constraints: performance, security, usability, reliability or compatibility. Every requirement should be **unambiguous**, **testable** and agreed by the client. Agile teams often write **user stories**: "As a librarian, I want a list of overdue loans so that I can send reminders."
X: Turn the librarian's wish "the system should be fast and easy to use" into requirements.
> As written, it can't be tested: "fast" and "easy" mean different things to different people.
> Performance: "a search of the 20,000-book catalogue returns results within 2 seconds".
> Usability: "after a 10-minute demonstration, a new member of staff can issue a loan in under 30 seconds".
> Each now has a measurable success criterion that a test can clearly pass or fail.
K: A good requirement is specific and testable: if you can't describe a test that would show whether it has been met, rewrite it.
H: Priorities and abstraction
P: Not every requirement can be built at once. **MoSCoW** prioritisation sorts them into Must have, Should have, Could have and Won't have (this time). Analysis also uses **abstraction**: the library system needs each student's ID, name and form, but not their height or favourite colour. Modelling only the relevant details keeps the system simple.
!: Writing a design decision as a requirement, such as "use a MySQL database". Requirements say what is needed; the design decides how, unless the client genuinely imposes the technology as a constraint.
EV: established | ISO/IEC/IEEE 29148 states that individual requirements should be necessary, unambiguous, feasible, verifiable and consistent with one another.
EV: established | Incomplete or changing requirements are among the most commonly reported causes of late or failed software projects.
T: Functional requirement | A statement of something the system must do
T: Non-functional requirement | A statement of a quality or constraint the system must meet, such as speed, security or usability
T: Success criterion | A measurable condition used to judge whether a requirement has been met
SUM: Requirements are gathered from every stakeholder group by interviews, questionnaires, observation and document analysis.
SUM: Functional requirements say what the system does and non-functional ones how well; both must be measurable, prioritised and agreed.
SRC: ISO/IEC/IEEE 29148:2018 Systems and software engineering, Life cycle processes, Requirements engineering | standard | 2018
SRC: AQA, A-level Computer Science 7517 specification, section 4.13.1 "Aspects of software development": analysis | standard | 2015
Q: What is the difference between a functional and a non-functional requirement? | A functional requirement says what the system does; a non-functional one says how well or under what constraints, such as speed or security.
Q: What do the letters of MoSCoW stand for? | Must have, Should have, Could have, Won't have (this time).
Q: What makes a requirement testable? | It is specific and measurable, so a test can clearly show whether it has been met.
M1#computing-u11-03-q1@1: Which fact-finding method is most likely to reveal steps that users forget to mention? | Observation | Questionnaires | Document analysis | A feasibility study | Watching the current system in use shows what people actually do, including habits they no longer notice.
M2#computing-u11-03-q2@2: Which of these is a non-functional requirement? | Search results appear within 2 seconds | The system records each loan's due date | Librarians can add a new book to stock | The system prints a list of overdue loans | The time limit describes how well the system performs; the others describe what it does.
TF1#computing-u11-03-q3@2: "The system should be user-friendly" is a good, testable requirement. | false | "User-friendly" is vague; it needs a measurable criterion, such as a task time for a new user.
M3#computing-u11-03-q4@3: Using MoSCoW, how should a feature be classed if the client agrees to leave it out of this release but may want it later? | Won't have (this time) | Could have | Should have | Must have (later) | Won't have records features deliberately excluded from this release; Could have means included only if time allows.
SA3#computing-u11-03-q5@2,3: A librarian says: "I want the new system to be quick and to tell me about late books." Write two functional and two non-functional requirements for the library system, and explain why each must be measurable. | Functional: the system lists all loans whose due date has passed, with student name and book title; the system records the date each book is issued and returned. Non-functional: the overdue list appears within 3 seconds for up to 5,000 loans; the system is available during school hours with no more than one hour of unplanned downtime a term. Each must be measurable because the finished system is tested and evaluated against the requirements: a vague one such as "quick" can't be shown to pass or fail, which leads to disputes with the client and to missed expectations. | Two valid functional requirements ; Two valid non-functional requirements ; Non-functional ones have numbers or criteria ; Explains testing and evaluation against requirements ; Notes vagueness causes disputes or missed needs

## Designing software
LV: GCSE · Application
S: Design decides how a system will meet its requirements before any code is written. It breaks the problem into modules, chooses data structures and algorithms, plans the interface and tests, and aims for parts that can be built, tested and changed separately.
O: Use decomposition and structure charts to break a system into modules
O: Describe the parts of a design: data, algorithms, interface and test plan
O: Evaluate a design using cohesion and coupling
H: Decomposition
P: **Top-down design** (stepwise refinement) breaks the whole problem into sub-problems, then breaks each of those down again, until every part is small enough to write as one subroutine. A **structure chart** draws the result as a hierarchy of modules, with arrows showing the data passed between them.
X: Decompose the library system.
> Top level: Library system.
> Second level: Manage members, Manage books, Manage loans, Reports.
> Manage loans splits into Issue loan, Return book and Renew loan.
> Issue loan splits into: find member (input a student ID, output a member record), check the member's loan limit, find the book, and record the loan with its due date. Each is now one function that can be written and tested on its own, possibly by a different programmer.
K: Decompose until each module does one clear job; modules can then be written, tested and reused independently.
H: What a design contains
- **Data**: the data structures, files or database tables, with their fields, data types and validation rules.
- **Algorithms**: written in pseudocode or as flowcharts, independent of any programming language.
- **User interface**: sketches or wireframes of the screens, inputs and outputs, designed for the users identified in analysis.
- **Test plan**: the tests and their expected results, drawn up from the requirements before any code is written.
- For object-oriented systems, **class diagrams** show the classes, their attributes and methods and how they relate (later in this unit).
H: Judging a design
P: Two measures judge how well a system is divided into modules. **Cohesion** is how closely the contents of one module belong together: high cohesion is good, as in a function that only calculates a due date. **Coupling** is how much modules depend on each other: low coupling is good, as when modules communicate only through parameters and return values rather than shared global variables. Parnas (1972) argued that each module should hide one design decision that is likely to change, such as how loans are stored, so that changing it affects only that module.
!: Starting to code before designing "to save time". Without a design, modules overlap, the parts written by different programmers don't fit together, and the rework usually costs more than the design would have.
EV: established | High cohesion and low coupling are long-standing design principles associated with modules that are easier to understand, test and change.
EV: established | Parnas showed in 1972 that dividing a system around design decisions likely to change produced more adaptable modules than dividing it by processing steps.
T: Decomposition | Breaking a problem into smaller sub-problems that are easier to solve
T: Structure chart | A diagram showing a system's modules as a hierarchy, with the data passed between them
T: Cohesion | How closely the parts of one module work towards a single purpose; high cohesion is preferred
T: Coupling | How much modules depend on each other; low coupling is preferred
SUM: Top-down design decomposes a system into modules, shown on a structure chart.
SUM: A design covers data, algorithms, interface and tests; good designs have high cohesion and low coupling.
SRC: Parnas D. L., "On the criteria to be used in decomposing systems into modules", Communications of the ACM 15(12), 1053–1058 | primary | 1972 | https://doi.org/10.1145/361598.361623
SRC: OCR, GCSE Computer Science J277 specification, section 2.1.2 "Designing, creating and refining algorithms" | standard | 2020
Q: What does a structure chart show? | A system's modules arranged as a hierarchy, with the data passed between them.
Q: Is high or low coupling preferred, and why? | Low coupling, because modules that depend little on each other can be changed and tested without breaking others.
Q: When should the test plan be written? | During design, from the requirements, before the code is written.
M1#computing-u11-04-q1@1: What is decomposition? | Breaking a problem into smaller sub-problems | Converting a design into program code | Removing unnecessary detail from a model | Testing each module once it is written | Decomposition splits a problem into parts small enough to solve one at a time; removing detail is abstraction.
M2#computing-u11-04-q2@2: Which design shows the lowest coupling? | Modules that share data only through parameters and return values | Modules that all read and write the same global variables | One module that changes another module's internal data | Modules that must always be changed together | Passing data explicitly keeps modules independent, so one can change without breaking the others.
TF1#computing-u11-04-q3@3: A module that calculates fines, prints membership cards and backs up the database has high cohesion. | false | It does three unrelated jobs, so its cohesion is low; each job belongs in its own module.
M3#computing-u11-04-q4@2: Which item belongs in the design of the library system rather than in its analysis? | Pseudocode for finding overdue loans | Interview notes from the librarian | The list of agreed requirements | A description of the paper card system | Analysis records what is needed and how things work now; pseudocode plans how the new system will do it.
SA3#computing-u11-04-q5@1,3: Use decomposition to break the "Return book" part of the library system into modules, and explain how your design keeps coupling low. | Return book splits into: find the loan from the book ID (input book ID, output loan record); calculate any fine from the due date and today's date (input dates, output fine); update the member's fines (input member ID and fine); mark the loan as returned and the book as available. Each module does one job, so cohesion is high. Coupling stays low because each module receives what it needs as parameters and returns its result, rather than reading or changing global variables or another module's data; for example, the fine calculation knows nothing about how loans are stored, so the storage can change without touching it. | Sensible decomposition into several modules ; States inputs and outputs ; Each module has one job ; Explains parameters and return values instead of globals ; Explains the benefit when something changes

## Version control with Git
LV: GCSE · Application
S: Version control records every change to a project's files: who made it, when and why. Git, the most widely used system, lets a programmer return to any earlier version, build features on separate branches and combine a whole team's work safely.
O: Explain the purpose of version control
O: Use the basic Git workflow: init, add, commit, log, branch, merge, push and pull
O: Explain how branches, merges and conflicts support team development
H: Why version control?
- A complete **history**: any earlier version can be inspected or restored.
- **Accountability**: each change records its author, time and a message saying why it was made.
- **Parallel work**: several people can change the same project without overwriting each other's work.
- **Backup**: in a distributed system every copy of the repository holds the full history.
P: Git is a **distributed** version control system, created by Linus Torvalds in 2005 for developing the Linux kernel. A **repository** (repo) holds a project's files and their history. A **commit** is a snapshot of the project at one moment, identified by a hash, usually shown shortened, such as 3f2a9c1.
H: The basic workflow
X: Start tracking the library project and record a change.
> git init creates an empty repository in the project folder.
> After editing loans.py, git status shows it as modified, and git diff shows exactly which lines changed.
> git add loans.py puts the change in the **staging area**: the set of changes that will form the next commit.
> git commit -m "Add overdue loans report" records the snapshot with its message, and git log lists the commits, newest first, with author, date and message.
K: Edit, stage with git add, then record with git commit: each commit is a labelled snapshot you can return to.
H: Branches and teams
P: A **branch** is an independent line of development. git switch -c renewals creates a branch and moves onto it, so a feature can be built without disturbing the working main branch. When the feature is finished and tested, git switch main followed by git merge renewals combines the work. If both branches changed the same lines, Git can't decide which to keep and reports a **merge conflict**: it marks the clashing lines in the file, a person edits them into the correct version, then adds and commits the result.
- git clone copies a remote repository, for example one on GitHub, with its full history.
- git push sends local commits to the remote; git pull fetches other people's commits and merges them in.
- Teams often merge through a **pull request**, in which colleagues review a change before it joins the main branch.
!: Writing commit messages like "stuff" or "fixed". A message should say what changed and why, so the history is still useful months later.
EV: established | Git is the version control system used by the large majority of professional developers in recent industry surveys.
EV: established | Each Git commit is identified by a cryptographic hash of its contents and history, so any alteration of past commits can be detected.
T: Repository | A store of a project's files together with the complete history of their changes
T: Commit | A recorded snapshot of a project's tracked files, with an author, a date and a message
T: Branch | An independent line of development that can later be merged with others
T: Merge conflict | A clash where two branches change the same lines, so a person must decide the correct result
SUM: Version control records who changed what, when and why, and lets any earlier version be restored.
SUM: In Git, stage changes with add and record them with commit; build features on branches, merge them, and resolve conflicts by hand.
SRC: Chacon S. and Straub B., Pro Git, 2nd edition, Apress | secondary | 2014 | https://git-scm.com/book/en/v2
SRC: Git project, Git reference documentation | standard | 2024 | https://git-scm.com/docs
Q: What is the staging area in Git? | The set of changes chosen with git add that will be recorded in the next commit.
Q: What is the difference between git push and git pull? | Push sends your local commits to the remote repository; pull fetches others' commits and merges them into yours.
Q: When does a merge conflict happen? | When two branches have changed the same lines, so Git can't choose automatically and a person must resolve it.
M1#computing-u11-05-q1@1: What does a commit record? | A snapshot of the project with an author, a date and a message | Only the single line that was most recently edited | A compiled copy of the program that is ready to run | The list of people allowed to change the files | A commit is a snapshot of all tracked files, labelled with who made it, when and why.
M2#computing-u11-05-q2@2: Which command puts a changed file into the staging area? | git add | git commit | git log | git init | git add stages the change; git commit then records everything staged as a new snapshot.
TF1#computing-u11-05-q3@3: Merging two branches that changed different files causes a merge conflict. | false | Git combines changes to different files, or different parts of a file, automatically; conflicts arise only when the same lines clash.
M3#computing-u11-05-q4@3: Two developers edit line 12 of loans.py differently on separate branches. What happens when the second branch is merged? | Git reports a conflict for a person to resolve | Git keeps the newer commit and discards the other | Git keeps both lines in random order, silently | Git deletes loans.py from both branches | Git can't know which edit is right, so it marks the clash and stops the merge until someone chooses.
SA3#computing-u11-05-q5@2,3: Explain how a team of three should use Git to add a renewals feature to the library system, including what happens if two of them change the same code. | The team clones the shared repository so each member has the full history. One developer creates a branch, such as renewals, and works there, making small commits with clear messages (add, then commit) so the main branch stays working. Others pull regularly to stay up to date and push their own branches. When the feature is finished and tested, it is merged into main, often through a pull request so a colleague reviews it first. If two people changed the same lines, Git reports a merge conflict and marks the lines; a developer edits the file to the correct combined version, tests it, then adds and commits the resolution. | Clone or shared remote ; Feature branch keeps main working ; Small commits with clear messages ; Merge or pull request with review ; Conflict marked and resolved by hand then committed

## Testing strategies
LV: A level · Application
S: Professional testing is planned at several levels, from single functions to the whole system in the client's hands, and uses both black-box and white-box techniques. Test-driven development reverses the usual order, writing each test before the code it checks.
O: Describe unit, integration, system and acceptance testing, including alpha and beta testing
O: Distinguish black-box and white-box testing and apply statement and branch coverage
O: Explain test-driven development and evaluate a testing strategy
H: Levels of testing
- **Unit testing**: each function or class on its own, usually by the developer who wrote it.
- **Integration testing**: units combined, checking that they work together and pass data correctly. **Stubs** stand in for modules not yet written, returning fixed values; **drivers** call a module that has no real caller yet.
- **System testing**: the complete system against its requirements, including non-functional ones such as performance and security, often by a separate test team.
- **Acceptance testing**: the client or users check that the system meets their needs in realistic use. **Alpha testing** is done in-house by people outside the development team; **beta testing** gives a nearly finished version to a limited group of real users outside the company, who report the faults they find.
P: Units can pass alone yet fail together. In the library system, the loans module might pass dates as text while the reports module expects date objects: each passes its own unit tests, and the fault shows only in integration testing.
H: Black box and white box
P: **Black-box** testing designs tests from the specification alone, without looking at the code: inputs and expected outputs, chosen by techniques such as equivalence partitioning and boundary values. **White-box** (structural) testing designs tests from the code itself so that its paths are exercised. **Statement coverage** requires every statement to run at least once; **branch coverage** requires every outcome of every decision, true and false, to be taken, which is the stronger measure.
X: White-box test def fine(days_late): whose body is charge = 0, then if days_late > 0: charge = days_late * 10, then return charge (in pence).
> One test, fine(3) giving 30, runs every statement: 100% statement coverage.
> But the false outcome of the if is never taken, so branch coverage is only 50%.
> Adding fine(0) giving 0 takes the false branch, reaching 100% branch coverage.
> A black-box tester, working only from the rule "10p per day late, nothing if on time", would choose 0, 1 and a large value without seeing the code.
K: Black-box tests check behaviour against the specification; white-box tests check that every path through the code has been exercised. A good strategy uses both.
H: Test-driven development
P: In **test-driven development** (TDD) the cycle is **red, green, refactor**: write a small test for the next piece of behaviour and watch it fail (red); write the simplest code that makes it pass (green); then tidy the code while all the tests keep passing (refactor). The tests become an executable specification and a safety net, and the code is designed to be testable from the start.
!: Thinking 100% statement coverage proves code correct. Coverage shows which code ran, not whether its results were right, nor whether a requirement was missed altogether.
EV: established | Branch coverage subsumes statement coverage: a test set with full branch coverage also has full statement coverage, but not the other way round.
EV: contested | Controlled studies of test-driven development give mixed results on defect rates and productivity, partly because teams apply it in different ways.
T: Integration testing | Testing combined modules to check that they work together and pass data correctly
T: Acceptance testing | Testing by the client or users to confirm the system meets their requirements before they accept it
T: Black-box testing | Designing tests from the specification without reference to the code's internal structure
T: White-box testing | Designing tests from the code's structure so that its statements and branches are exercised
SUM: Software is tested at unit, integration, system and acceptance levels; alpha and beta testing are forms of acceptance testing.
SUM: Black-box tests come from the specification and white-box tests from the code; TDD writes a failing test before each piece of code.
SRC: ISO/IEC/IEEE 29119-1:2022 Software and systems engineering, Software testing, Part 1: General concepts | standard | 2022
SRC: Beck K., Test-Driven Development: By Example, Addison-Wesley | secondary | 2002
SRC: OCR, A Level Computer Science H446 specification, section 1.2.3 "Software development": testing strategies | standard | 2015
Q: What is the difference between alpha and beta testing? | Alpha testing is done in-house by people outside the development team; beta testing gives a near-final version to real users outside the company.
Q: What is a stub? | A simple placeholder for a module not yet written, returning fixed values so that other modules can be tested.
Q: What are the three steps of the TDD cycle? | Red (write a failing test), green (write code to pass it), refactor (tidy the code with tests still passing).
M1#computing-u11-06-q1@1: Which level of testing checks that separately tested modules work together? | Integration testing | Unit testing | Acceptance testing | Beta testing | Integration testing combines units and checks the data passed between them.
M2#computing-u11-06-q2@1: What is beta testing? | Giving a near-final version to real users outside the company | Testing each function on its own as it is written | In-house testing by staff outside the development team | Checking that every branch of the code is executed | Beta testers use the product in real conditions and report faults before the full release.
TF1#computing-u11-06-q3@2: A test set that achieves full branch coverage also achieves full statement coverage. | true | Taking both outcomes of every decision necessarily runs every statement, but the reverse doesn't hold.
M3#computing-u11-06-q4@2: Code reads if x > 5: y = 1 with no else. Which test set gives 100% branch coverage? | x = 7 and x = 2 | x = 7 only | x = 6 and x = 9 | x = 5 only | Branch coverage needs both the true outcome (x = 7) and the false outcome (x = 2) of the decision.
SA3#computing-u11-06-q5@1,3: Describe a testing strategy for the school library system that uses all four levels of testing and both black-box and white-box techniques, and justify it. | Unit tests check each function, such as the fine calculation, using white-box tests to cover every branch and black-box boundary values from the rules (0, 1 and many days late). Integration tests combine modules, such as loans and reports, to check data such as dates passes correctly, using stubs for unfinished parts. System tests check the whole system against the requirements, including performance (the overdue list within 3 seconds) and security (students can't see others' loans). Acceptance testing has the librarian use the system with real loans before it goes live, possibly with a beta period in one year group. Each level finds different faults: units can pass alone but fail together, and only users can confirm it meets their needs. | Unit testing with an example ; Integration testing with stubs or data flow ; System testing including non-functional ; Acceptance testing by the librarian or beta ; Justifies combining levels and techniques

## Maintenance and documentation
LV: GCSE · Evaluation
S: Most of a program's life comes after its first release: faults are fixed, it is adapted to new platforms and rules, and features are added. Good documentation, for the people who maintain the system and for the people who use it, is what makes that work affordable.
O: Describe corrective, adaptive, perfective and preventive maintenance
O: Distinguish technical documentation from user documentation and state what each contains
O: Evaluate how documentation and design choices affect the cost of maintenance
H: Types of maintenance
- **Corrective**: fixing faults found after release, such as a due date miscalculated in a leap year.
- **Adaptive**: changing the system so it works in a changed environment: a new operating system, a new database version, or new law such as data protection rules.
- **Perfective**: adding features users ask for or improving performance: a renewals screen, or text-message reminders.
- **Preventive**: restructuring code to head off future problems, such as replacing three copies of the date code with one tested function (refactoring).
P: Lientz and Swanson's 1980 survey found that most maintenance effort went on enhancements and adaptation rather than on fixing faults, a pattern later studies have broadly repeated. Lehman's laws of software evolution add that a system in use must keep changing or become steadily less useful, and that its complexity grows unless work is done to reduce it.
X: Classify four change requests for the library system.
> The overdue report crashes when a member has no form group: corrective.
> The school replaces its Windows PCs with Chromebooks, so the system must run in a browser: adaptive.
> The librarian wants a chart of loans per month: perfective.
> A developer merges three copies of the fine calculation into one function before anyone reports a bug: preventive.
K: Maintenance is far more than bug fixing: most of the effort goes into adapting and improving systems that already work.
H: Documentation
P: **Technical documentation** is for developers and maintainers: the requirements and design, data dictionaries, structure charts and class diagrams, commented code and docstrings, test plans and results, installation and build instructions, and a log of changes. **User documentation** is for the people who use the system: a user guide or help pages, tutorials, FAQs, troubleshooting advice and the hardware and software needed.
- In a Git project, a README explains what the project is and how to run it, and the commit history records why each change was made.
- Out-of-date documentation can be worse than none, because it misleads: update it together with the code.
- **Technical debt** is the future cost of shortcuts taken now, such as missing tests or a quick fix copied into several places; like a loan, it gathers "interest" in the form of slower, riskier changes.
!: Writing user documentation in developers' terms. A librarian needs "How to renew a loan", with screenshots, not a description of the Loan class and its methods.
EV: established | Studies since Lientz and Swanson (1980) have found that maintenance accounts for most of the lifetime cost of long-lived software, with enhancements the largest share.
EV: established | Ward Cunningham introduced the technical debt metaphor in 1992 to describe how expedient code makes later change more expensive.
T: Corrective maintenance | Changing a system to fix faults discovered after it has been released
T: Adaptive maintenance | Changing a system so it keeps working when its environment changes, such as new hardware, software or law
T: Perfective maintenance | Changing a system to improve its performance or add features requested by users
T: Technical documentation | Documentation for developers and maintainers describing how the system is designed, built and tested
SUM: Maintenance is corrective, adaptive, perfective or preventive, and accounts for most of a system's lifetime cost.
SUM: Technical documentation helps maintainers change the system safely; user documentation helps people use it.
SRC: Lientz B. P. and Swanson E. B., Software Maintenance Management, Addison-Wesley | primary | 1980
SRC: Lehman M. M., "Programs, life cycles, and laws of software evolution", Proceedings of the IEEE 68(9), 1060–1076 | primary | 1980
SRC: ISO/IEC/IEEE 14764:2022 Software engineering, Software life cycle processes, Maintenance | standard | 2022
Q: What is perfective maintenance? | Changing a working system to add features users request or to improve its performance.
Q: Name three things found in technical documentation. | Any three of: design documents, data dictionary, structure charts or class diagrams, commented code, test plans and results, installation or build instructions.
Q: What is technical debt? | The extra future cost of changing software caused by shortcuts taken earlier, such as missing tests or duplicated code.
M1#computing-u11-07-q1@1: Updating a system so it runs on a new operating system is which type of maintenance? | Adaptive | Corrective | Perfective | Preventive | Adaptive maintenance keeps a system working when its environment, such as the operating system, changes.
M2#computing-u11-07-q2@2: Which document belongs in user documentation? | A guide explaining how to issue and renew loans | A class diagram of the loans module | A data dictionary for the loans table | The test plan with its expected results | Users need task-based help; the other three are technical documents for developers.
TF1#computing-u11-07-q3@1: Most maintenance effort is spent fixing faults in the original code. | false | Surveys since 1980 find that most effort goes on enhancements and adaptation, not on corrective work.
M3#computing-u11-07-q4@3: A company skipped tests and copied quick fixes into several modules to hit a deadline. Two years later, every small change takes weeks. What does this illustrate? | Technical debt | Adaptive maintenance | Beta testing | A feasibility study | The shortcuts saved time once, but each later change now pays "interest" in extra effort and risk.
SA3#computing-u11-07-q5@2,3: Evaluate the claim that "documentation is a waste of time for a small team that already knows its own code". | The claim has some truth: a small team can share knowledge by talking, and documentation takes time to write and can go out of date. But the team won't stay the same: people leave or forget, and a new developer without design documents, comments or test plans must work out the code from scratch, making maintenance slow and error-prone. Most of a system's cost is maintenance, so documentation that speeds up future changes usually repays its cost. Users also need user documentation, which the team's own knowledge doesn't provide. A sensible approach is lightweight documentation kept with the code: docstrings, a README, clear commit messages and automated tests. | Acknowledges the time cost ; Staff change or memory fades ; Links to maintenance cost ; Notes users need user documentation ; Reaches a justified judgement

## Classes and objects
LV: A level · Application
S: Object-oriented programming (OOP) organises a program around objects that combine data with the code that works on it. A class is the template and each object made from it is an instance with its own data. The rest of this unit builds a library system in Python 3 to show every idea.
O: Explain the difference between a class and an object
O: Define a class with a constructor in Python and create instances of it
O: Explain how variables refer to objects, and identify suitable classes in a problem
H: Classes and instances
P: A **class** defines a type of object: the data each object holds (its **attributes**) and the operations it can carry out (its **methods**). An **object** is one **instance** of a class, with its own values; making one is called **instantiation**. One Book class can produce thousands of book objects, each with a different title.
P: In Python a class definition starts with class Book:. The **constructor**, __init__, runs automatically whenever an object is created and sets the object's starting attributes. Its first parameter, self, refers to the new object itself.
X: Define and use a Book class.
> class Book:, then indented inside it def __init__(self, title, author):.
> The constructor's body sets self.title = title, self.author = author and self.on_loan = False.
> b1 = Book("Dune", "Frank Herbert") creates an instance; Python passes the new object in as self.
> b2 = Book("Emma", "Jane Austen") creates a second, separate object: b1.title is "Dune" and b2.title is "Emma".
K: A class is the blueprint and an object is one thing built from it; each object has its own copy of the attributes set in the constructor.
H: Variables refer to objects
P: A variable such as b1 holds a **reference** to an object, not the object itself. After b3 = b1, both names refer to the same book, so b3.on_loan = True also changes what b1 shows. b1 is b3 is True, while b1 is b2 is False. When nothing refers to an object any more, Python reclaims its memory automatically (garbage collection).
- To find classes in a problem, look for nouns in the requirements ("member", "book", "loan"); verbs ("borrow", "return") suggest methods.
- isinstance(b1, Book) is True, and type(b1) reports the Book class.
- OOP grew from Simula 67 and Smalltalk; Python, Java, C# and C++ all support it.
!: Forgetting self. Writing title = title in the constructor creates a local variable that vanishes when __init__ ends, so the object never gets a title attribute.
EV: established | In Python every value, including numbers and functions, is an object with a type, and variables are names bound to objects.
EV: established | Simula 67, developed by Dahl and Nygaard in Norway, introduced classes and objects, and Smalltalk developed the idea of programs built entirely from interacting objects.
T: Class | A template defining the attributes and methods shared by one type of object
T: Object | An instance of a class, with its own attribute values
T: Constructor | A method run automatically when an object is created, setting its initial state; in Python it is called __init__
T: Instantiation | Creating an object from a class
SUM: A class defines attributes and methods; objects are instances of it with their own data, created by calling the class.
SUM: The constructor sets each new object's attributes through self, and variables hold references to objects, not copies.
SRC: Python Software Foundation, The Python Tutorial, section 9 "Classes" | standard | 2024 | https://docs.python.org/3/tutorial/classes.html
SRC: AQA, A-level Computer Science 7517 specification, section 4.1.2.3 "Object-oriented programming" | standard | 2015
Q: What is the difference between a class and an object? | A class is a template for a type of object; an object is one instance made from it, with its own attribute values.
Q: What does self refer to in a constructor? | The new object being created, so that its attributes can be set.
Q: What does b3 = b1 do when b1 refers to an object? | Makes b3 refer to the same object; no copy is made.
M1#computing-u11-08-q1@1: What is an object? | An instance of a class with its own attribute values | The template that describes a type of data | A function that runs when a program starts | A variable that can only ever store text | An object is one instance made from a class; the class itself is the template.
M2#computing-u11-08-q2@2: Which line creates a new Book object? | b = Book("Dune", "Frank Herbert") | class Book("Dune", "Frank Herbert"): | def Book(self, "Dune", "Herbert"): | Book = b("Dune", "Frank Herbert") | Calling the class like a function creates an instance and runs its constructor.
TF1#computing-u11-08-q3@3: After b3 = b1, setting b3.on_loan = True also changes b1.on_loan. | true | Both names refer to the same object, so a change made through either is seen through both.
M3#computing-u11-08-q4@2: A constructor contains title = title instead of self.title = title. What happens when b1.title is then used? | An AttributeError, as no title was stored on the object | The title prints correctly, since Python adds self | The value None is printed instead of the title | A syntax error is reported when the class is defined | Without self, title is a local variable that disappears when the constructor ends.
SA3#computing-u11-08-q5@1,3: Explain the difference between a class and an object using the library system, and identify suitable classes, attributes and methods from the requirement "Members borrow books; each loan has a due date and can be renewed once." | A class is a template defining what data and behaviour a type of thing has; an object is one instance with its own values. Book is a class; the copy of Dune with ID B001 is an object, and a second copy is another object with its own on_loan value. Nouns suggest classes: Member, Book and Loan. Attributes: Member has a name and ID; Book has a title, author and on_loan; Loan has a member, a book, a due date and a renewed flag. Verbs suggest methods: borrow (or issue) creates a Loan, and Loan has a renew method that extends the due date if it hasn't been renewed already. | Defines class as template ; Defines object as instance with own data ; Example of class and object from the library ; Identifies Member, Book and Loan ; Suitable attributes and methods

## Attributes and methods
LV: A level · Application
S: Attributes hold an object's state and methods define its behaviour. Python distinguishes instance attributes, which belong to one object, from class attributes shared by every instance, and lets classes customise built-in behaviour such as printing through special methods.
O: Write methods that read and change an object's attributes
O: Distinguish instance attributes from class attributes
O: Use special methods to control how objects are printed and compared
H: State and behaviour
P: An object's **state** is the current values of its attributes; its **behaviour** is its methods. A **method** is a function defined inside a class. Its first parameter, self, is the object the method is called on: b1.check_out() is shorthand for Book.check_out(b1).
X: Give Book some behaviour.
> def check_out(self): with the body if self.on_loan: return False, then self.on_loan = True and return True.
> def return_book(self): sets self.on_loan = False.
> b1.check_out() returns True and b1 is now on loan; calling it again returns False, so a book can't be lent twice.
> b2 is unaffected: each call works on the attributes of the object it was made on.
K: A method works on the object it is called on through self, so the same method gives each object behaviour based on its own state.
H: Instance and class attributes
P: **Instance attributes** are set through self, usually in the constructor, and each object has its own. A **class attribute** is assigned in the class body, outside any method, and is shared by every instance: loan_days = 21 inside class Book: gives every book a 21-day loan period, read as Book.loan_days or b1.loan_days. A class attribute count = 0, increased in the constructor with Book.count += 1, records how many books have been created.
- Assigning b1.loan_days = 7 creates a new instance attribute on b1 that **shadows** the class attribute; every other book still has 21.
- Methods that change state, like check_out, are often called **mutators**; methods that only return information are **accessors**.
- **Special methods** (dunder methods) hook into Python's syntax: __str__ returns the text that print(b1) shows, so return self.title + " by " + self.author makes it print "Dune by Frank Herbert".
- __eq__ defines what == means for two objects; without it, == is True only for the very same object.
!: Using a mutable class attribute for per-object data, such as reservations = [] in the class body. Every book then shares one list; create it in the constructor with self.reservations = [] instead.
EV: established | Python looks up an attribute on the instance first and then on its class, which is why an instance attribute hides a class attribute with the same name.
EV: established | Python's data model documents special methods such as __init__, __str__ and __eq__, which let classes customise built-in operations.
T: Attribute | A variable that belongs to an object (instance attribute) or to a class (class attribute)
T: Method | A function defined in a class that describes the behaviour of its objects
T: Class attribute | An attribute defined in the class body and shared by all instances of the class
SUM: Attributes are an object's state and methods are its behaviour, acting on the object through self.
SUM: Instance attributes belong to one object and class attributes are shared; special methods such as __str__ customise built-in behaviour.
SRC: Python Software Foundation, The Python Tutorial, section 9.3 "A First Look at Classes" | standard | 2024 | https://docs.python.org/3/tutorial/classes.html
SRC: Python Software Foundation, The Python Language Reference, section 3.3 "Special method names" | standard | 2024 | https://docs.python.org/3/reference/datamodel.html
Q: What is the difference between an instance attribute and a class attribute? | An instance attribute belongs to one object; a class attribute is defined in the class body and shared by all instances.
Q: What does the __str__ method control? | The text produced when an object is printed or passed to str().
Q: What is a mutator method? | A method that changes the state (attributes) of the object it is called on.
M1#computing-u11-09-q1@1: Inside a method, what does self refer to? | The object the method was called on | The first attribute defined in the class | The module that contains the class | The most recently created instance | self is bound to the object before the dot, so the method works on that object's own attributes.
M2#computing-u11-09-q2@2: class Book: sets loan_days = 21 in its body. After b1.loan_days = 7, what is b2.loan_days? | 21 | 7 | 28 | An AttributeError | The assignment created an instance attribute on b1 only; b2 still reads the shared class attribute.
TF1#computing-u11-09-q3@3: Without a __str__ method, print(b1) shows the book's title. | false | Python prints a default description naming the class and a memory address; __str__ must be written to show the title.
M3#computing-u11-09-q4@2: The Book class body contains reservations = []. A student reserves b1 with b1.reservations.append("Ali"). What goes wrong? | The reservation appears on every Book, since all share one list | Only b1 can be reserved, and only twice | Python raises a TypeError because lists can't be attributes | Nothing, because each object gets its own copy of the list | A class attribute is shared, and append changes that one shared list rather than creating a new one.
SA3#computing-u11-09-q5@1,2: Write a renew method for the Book class that extends a loan by the book's loan period only if the book is on loan, and explain where loan_days should be stored and why. | def renew(self): then if not self.on_loan: return False, then self.due_day = self.due_day + self.loan_days and return True (assuming due_day stores the due date as a day number). The method reads and changes the object's own attributes through self, so renewing b1 doesn't affect other books. loan_days suits a class attribute, loan_days = 21 in the class body, because every book has the same loan period: it is stored once, and changing Book.loan_days updates the rule for every book. A particular book that needs a different period could be given an instance attribute that shadows it. | Method defined with self ; Checks on_loan before renewing ; Updates the due date using loan_days ; Explains class attribute is shared ; Notes shadowing or single point of change

## Encapsulation
LV: A level · Application
S: Encapsulation bundles an object's data with the methods that work on it and hides the data from outside code, which must go through those methods. It keeps objects in a valid state and lets the inside of a class change without breaking the code that uses it.
O: Explain encapsulation and information hiding, and why they are used
O: Use Python's conventions for private attributes, with getters and setters
O: Use properties to validate data while keeping simple attribute syntax
H: Hiding the data
P: **Encapsulation** means an object's attributes are changed only through its own methods. Other code uses the object's **interface** (its public methods) and doesn't depend on how the data is stored inside. This is **information hiding**: if the library later stores fines in pence rather than pounds, only the class has to change.
P: Java and C++ enforce this with **private** and **public** keywords. Python relies on convention: a name beginning with one underscore, such as _fines, means "internal: don't use from outside". A name beginning with two underscores, such as __fines, is **name-mangled** to _Member__fines, so it can't be reached by accident as m.__fines, although a determined programmer still can.
X: Protect a member's fines.
> class Member: with a constructor def __init__(self, name): that sets self.name = name and self.__fines = 0.
> A getter: def get_fines(self): return self.__fines.
> A method that validates: def pay(self, amount): with if amount <= 0 or amount > self.__fines: raise ValueError("invalid payment"), followed by self.__fines -= amount.
> Outside code can't set the fines to −50 by mistake: m.__fines = -50 just creates an unrelated new attribute, and m.get_fines() still returns the true value.
K: Encapsulation keeps each object valid: outside code can change its data only through methods that check the change first.
H: Getters, setters and properties
P: A **getter** (accessor) returns an attribute's value; a **setter** (mutator) changes it after validating the new value. In Python the @property decorator turns a getter into something that reads like a plain attribute, and a matching @fines.setter adds validation, so m.fines calls the getter and m.fines = 5 calls the setter. Code written for a public attribute keeps working if it is later replaced by a property.
- Provide only the setters that are needed: a book's ID can be read but should never change after creation.
- Validation lives in one place, the class, rather than being repeated wherever the data is changed.
- Hidden internals (a list replaced by a dictionary, pounds by pence) can change without breaking other modules: low coupling.
!: Thinking double-underscore attributes are secret or secure. Name mangling only prevents accidental access and name clashes in subclasses; it isn't a security feature.
EV: established | Python has no access modifiers; its documentation describes a leading underscore as a convention and name mangling as a way to avoid name clashes, not to enforce privacy.
EV: established | Information hiding, set out by Parnas in 1972, underlies encapsulation: modules hide design decisions behind stable interfaces.
T: Encapsulation | Bundling data with the methods that act on it and restricting direct access to the data
T: Getter | A method that returns the value of an attribute; an accessor
T: Setter | A method that changes the value of an attribute, usually after validating it; a mutator
T: Interface | The public methods through which other code uses an object
SUM: Encapsulation hides an object's data behind methods, keeping it valid and letting the internals change freely.
SUM: Python marks private names with underscores (two trigger name mangling) and uses properties for validated access.
SRC: Python Software Foundation, The Python Tutorial, section 9.6 "Private Variables" | standard | 2024 | https://docs.python.org/3/tutorial/classes.html
SRC: Python Software Foundation, The Python Standard Library, "Built-in Functions": property() | standard | 2024 | https://docs.python.org/3/library/functions.html
SRC: OCR, A Level Computer Science H446 specification, section 1.2.4 "Types of programming language": object-oriented languages | standard | 2015
Q: What is a setter? | A method that changes an attribute's value, normally after checking the new value is valid.
Q: What does Python do to an attribute named __fines inside class Member? | Name mangling: it is stored as _Member__fines, so it can't be reached accidentally as __fines from outside.
Q: Why does encapsulation reduce coupling? | Other code depends only on the public methods, so the hidden data can change without affecting it.
M1#computing-u11-10-q1@1: What is encapsulation? | Hiding an object's data so it is changed only through its methods | Creating a new class by extending an existing class | Using one method name in many different classes | Storing several objects together inside a single list | Encapsulation bundles data with its methods and restricts direct access, protecting the object's state.
M2#computing-u11-10-q2@2: Inside class Member, under what name is self.__fines actually stored? | _Member__fines | __fines | Member.fines | _fines | Two leading underscores trigger name mangling, which prefixes the attribute with an underscore and the class name.
TF1#computing-u11-10-q3@3: A property's setter can reject an invalid value before it is stored. | true | The setter runs whenever the attribute is assigned, so it can check the value and raise an error instead of storing it.
M3#computing-u11-10-q4@1: The library decides to store fines in pence instead of pounds. Why does encapsulating fines make this easier? | Only Member's methods change; outside code keeps the same interface | Private attributes are converted to pence automatically | Python forbids changing private attributes once they exist | Outside code runs faster when attributes are private | Other modules use only get_fines and pay, so the change stays inside the class.
SA3#computing-u11-10-q5@1,3: Explain how encapsulation could stop a member's fines from becoming negative, and evaluate Python's approach to private data compared with languages such as Java. | Store the fines in a private attribute, self.__fines, and change it only through methods such as add_fine and pay, which validate the amount: pay raises an error if the amount is zero, negative or more than is owed. Outside code can't assign a negative value directly, so the object always holds a valid balance, and the rule is written once, in the class. Java enforces privacy: the compiler rejects access to private fields from other classes. Python relies on convention and name mangling, so a programmer can still reach _Member__fines deliberately. That is simpler and flexible (useful for testing), but relies on discipline; it protects against accidents, not against deliberate misuse, and neither approach is a security measure. | Private attribute for fines ; Validating methods reject bad values ; Explains the object stays valid ; Contrasts Java enforcement with Python convention ; Evaluates trade-off of Python's approach

## Inheritance
LV: A level · Application
S: Inheritance lets a new class (a subclass) be defined as a specialised version of an existing class (its superclass), reusing its attributes and methods and adding or changing only what differs. It models "is a" relationships, such as "a DVD is a library item".
O: Explain inheritance and the terms superclass and subclass
O: Write a subclass in Python that calls the superclass constructor and overrides a method
O: Draw and interpret an inheritance diagram, and judge when inheritance is appropriate
H: Reusing a class
P: The library now lends DVDs as well as books. Both have a title, an ID and an on_loan flag, and both can be checked out, but a DVD has a running time where a book has an author. Rather than copying the shared code into two classes, it goes in a **superclass** (also called a parent or base class), LibraryItem, and Book and DVD become **subclasses** (child or derived classes) that **inherit** from it.
X: Build the hierarchy.
> class LibraryItem: has a constructor def __init__(self, title, item_id): that sets title, item_id and self.on_loan = False, plus the methods check_out, return_item and def loan_days(self): return 21.
> class DVD(LibraryItem): names the superclass in brackets. Its constructor def __init__(self, title, item_id, minutes): first calls super().__init__(title, item_id), then sets self.minutes = minutes.
> DVD **overrides** loan_days with its own def loan_days(self): return 7.
> For d = DVD("Up", "D017", 96), d.check_out() runs the inherited method, while d.loan_days() returns 7, not 21.
K: A subclass inherits its superclass's attributes and methods, adds its own and can override inherited methods; super() reaches the superclass's version.
H: Hierarchies and diagrams
P: On a UML class diagram, each class is a box listing its attributes and methods, and inheritance is drawn as a line from the subclass with a hollow triangle arrowhead pointing at the superclass. Inheritance is **transitive**: if AudioBook inherits from Book, an audiobook is also a LibraryItem, so isinstance(ab, LibraryItem) is True.
- Use the "is a" test: a DVD *is a* library item, so inheritance fits; a member *is not* a library item, so Member shouldn't inherit from it.
- **Multiple inheritance**, where a class has more than one superclass, is allowed in Python, which searches the classes in a fixed method resolution order; Java allows a class only one superclass.
- Deep hierarchies are hard to follow, because a method may be defined several levels up, and a change to a superclass affects every subclass beneath it.
!: Forgetting to call super().__init__ in a subclass constructor. The superclass's attributes (title, item_id, on_loan) are then never set, and inherited methods fail with an AttributeError.
EV: established | Python finds a method by searching the object's class, then its superclasses in the method resolution order, which it computes with the C3 linearisation algorithm.
EV: contested | How much to use inheritance is debated: many designers advise keeping hierarchies shallow and preferring composition, because subclasses are tightly coupled to their superclasses.
T: Inheritance | A relationship in which a subclass acquires the attributes and methods of a superclass
T: Superclass | A class whose attributes and methods are inherited by another class; also called a parent or base class
T: Subclass | A class that inherits from another class and may add to or override what it inherits; also called a child or derived class
T: Overriding | Redefining an inherited method in a subclass so that it behaves differently
SUM: A subclass inherits a superclass's attributes and methods, adds its own and can override inherited ones.
SUM: Use super() to run the superclass constructor, and use inheritance only for genuine "is a" relationships.
SRC: Python Software Foundation, The Python Tutorial, section 9.5 "Inheritance" | standard | 2024 | https://docs.python.org/3/tutorial/classes.html
SRC: AQA, A-level Computer Science 7517 specification, section 4.1.2.3 "Object-oriented programming": inheritance | standard | 2015
SRC: Object Management Group, OMG Unified Modeling Language (UML), version 2.5.1 | standard | 2017
Q: What does super().__init__(title, item_id) do in a subclass constructor? | Runs the superclass's constructor, so the inherited attributes are set up before the subclass adds its own.
Q: What test decides whether inheritance is appropriate? | The "is a" test: the subclass must genuinely be a kind of the superclass.
Q: How is inheritance shown on a UML class diagram? | A line from the subclass with a hollow triangle arrowhead pointing to the superclass.
M1#computing-u11-11-q1@1: In class DVD(LibraryItem):, which class is the superclass? | LibraryItem | DVD | The object d created from DVD | The loan_days method | The class named in brackets is the superclass that DVD inherits from.
M2#computing-u11-11-q2@2: LibraryItem's loan_days returns 21, and DVD overrides it to return 7. What does DVD("Up", "D017", 96).loan_days() return? | 7 | 21 | 28 | The pair (7, 21) | Python uses the most specific version, so the DVD's overriding method runs.
TF1#computing-u11-11-q3@3: Member should inherit from LibraryItem, because both are used in the library system. | false | A member is not a library item, so the "is a" test fails; being used together suggests an association, not inheritance.
M3#computing-u11-11-q4@2: A DVD constructor sets only self.minutes and never calls super().__init__. What happens on d.check_out()? | An AttributeError, because on_loan was never set | It works, as attributes are inherited automatically | It returns 21, the superclass's loan period | Python runs the superclass constructor first anyway | Methods are inherited, but attributes are created only when a constructor runs; the superclass's was skipped.
SA3#computing-u11-11-q5@1,3: Explain how inheritance reduces repetition in the library system, and evaluate a proposal to make Member a subclass of Book "because members have names just as books have titles". | Shared attributes (title, ID, on_loan) and methods (check_out, return_item) are written once in LibraryItem, and Book and DVD inherit them, adding only their own attributes (author, running time) and overriding loan_days where the rule differs. A fix to check_out is then made in one place and applies to every item type, and new types such as Magazine can be added with little code. The Member proposal fails the "is a" test: a member is not a kind of book. Member would inherit check_out and on_loan, which make no sense for a person, and any change to Book would affect Member. Sharing a similar attribute is not a reason to inherit; Member should be a separate class linked to items through loans. | Shared code written once in the superclass ; Subclasses add or override ; Benefit for fixes or new types ; Applies the is-a test to reject the proposal ; Explains the inappropriate inherited members or coupling

## Polymorphism
LV: A level · Evaluation
S: Polymorphism lets code treat objects of different classes through one shared interface, with each object responding in its own way. A loop can ask every library item for its loan period without knowing whether it holds a book, a DVD or a type of item that hasn't been invented yet.
O: Explain polymorphism and how method overriding provides it
O: Use abstract classes and duck typing in Python to write polymorphic code
O: Evaluate how polymorphism makes programs easier to extend
H: One interface, many forms
P: **Polymorphism** ("many forms") means one call can run different code depending on the class of the object it is made on. When Book and DVD each provide loan_days, the call item.loan_days() runs the version belonging to whatever class item actually is. The choice is made while the program runs, from the object's class (**dynamic binding**).
X: Show the loan period of a mixed collection of items.
> items = [Book("Dune", "B001", "Frank Herbert"), DVD("Up", "D017", 96)].
> for item in items: print(item.title, item.loan_days()).
> The output is "Dune 21", then "Up 7". The loop contains no if statements testing the type.
> Adding class Magazine(LibraryItem) whose loan_days returns 3 needs no change to the loop at all.
K: Polymorphic code calls a method through a shared interface and lets each class supply its own behaviour, so new classes can be added without editing the code that uses them.
H: Abstract classes and duck typing
P: An **abstract class** defines an interface that its subclasses must complete, and can't itself be instantiated. In Python: from abc import ABC, abstractmethod, then class LibraryItem(ABC): with @abstractmethod on the line above def loan_days(self):. Creating a LibraryItem directly, or a subclass that forgets to define loan_days, raises a TypeError, so the mistake shows up at once.
- **Duck typing**: Python needs an object only to have the method being called, not to share a superclass ("if it walks like a duck and quacks like a duck…"). Any object with a loan_days method works in the loop above.
- **Overriding** replaces an inherited method in a subclass. **Overloading**, several methods with one name but different parameter lists as in Java, isn't supported in Python: a second def with the same name replaces the first, so default or variable numbers of arguments are used instead.
- **Operator overloading**: special methods give operators a meaning for a class, so __lt__ lets sorted(items) put items in order, and + calls __add__.
H: Why it matters
P: Without polymorphism, code tests types everywhere: if type(item) == Book: days = 21, elif type(item) == DVD: days = 7, and so on. Every new item type means finding and editing every such chain. With polymorphism the behaviour lives in each class, and the rest of the program is *open for extension but closed for modification*. The costs are that reading a call no longer shows which code will run, and that a subclass which overrides a method in a surprising way can break code relying on the superclass's behaviour; the Liskov substitution principle says a subclass object should work anywhere its superclass is expected.
!: Confusing overriding with overloading. Overriding redefines an inherited method in a subclass; overloading offers several versions of one method name with different parameters.
EV: established | Python's abc module lets a class declare abstract methods, and a class with unimplemented abstract methods can't be instantiated.
EV: established | Liskov and Wing's substitution principle (1994) states that objects of a subtype should be usable wherever the supertype is expected without changing the program's correctness.
T: Polymorphism | The ability of one call or interface to work with objects of different classes, each responding in its own way
T: Abstract class | A class that can't be instantiated and declares methods that its subclasses must implement
T: Dynamic binding | Choosing which method implementation to run at run time, from the object's actual class
SUM: Polymorphism lets one call run each class's own version of a method, chosen at run time.
SUM: Abstract classes fix an interface; overriding and duck typing let new classes plug in without changing existing code.
SRC: Python Software Foundation, The Python Standard Library, "abc: Abstract Base Classes" | standard | 2024 | https://docs.python.org/3/library/abc.html
SRC: Liskov B. H. and Wing J. M., "A behavioral notion of subtyping", ACM Transactions on Programming Languages and Systems 16(6), 1811–1841 | primary | 1994
SRC: OCR, A Level Computer Science H446 specification, section 1.2.4 "Types of programming language": polymorphism | standard | 2015
Q: What is the difference between overriding and overloading? | Overriding redefines an inherited method in a subclass; overloading gives one method name several versions with different parameters.
Q: What happens if you try to instantiate a Python class that still has an abstract method? | A TypeError is raised.
Q: What is duck typing? | Treating any object that has the required methods as suitable, whatever its class.
M1#computing-u11-12-q1@1: What does polymorphism allow? | One method call to behave differently depending on the object's class | A class to hide its attributes from all other code in the program | A program to run unchanged on many different operating systems | One object to belong to several unrelated classes at the same time | Each class supplies its own version of the method, and the object's class decides which one runs.
M2#computing-u11-12-q2@2: LibraryItem is an abstract class with the abstract method loan_days. What does LibraryItem("X", "X01") do? | Raises a TypeError, as abstract classes can't be instantiated | Creates an item that uses a default 21-day loan | Creates an item that simply has no loan_days method | Causes a SyntaxError as soon as the class is defined | The abc module blocks instantiation of any class whose abstract methods haven't all been implemented.
TF1#computing-u11-12-q3@1: Python supports method overloading: defining a method name twice with different parameters keeps both versions. | false | The second definition replaces the first; Python uses default or variable arguments instead.
M3#computing-u11-12-q4@3: A fines function uses an if/elif chain testing whether each item is a Book, DVD or Magazine. What is the best redesign? | Give each class a fine method and call item.fine(days) | Add another elif branch whenever a new item type appears | Keep fine rates in global variables named after each class | Convert every item into a Book before calculating its fine | Moving the rule into each class lets polymorphism choose it, so new types need no edits to the calling code.
SA3#computing-u11-12-q5@1,3: Evaluate the use of polymorphism in the library system, including what happens when a new e-book item type is added, and one drawback. | Each item class (Book, DVD, Magazine) overrides methods such as loan_days and fine, and other code calls item.loan_days() without checking types. To add an e-book, a programmer writes class EBook(LibraryItem) with its own loan_days (say 14) and fine (perhaps zero, since it expires automatically); the loops, reports and loan code need no change, which avoids hunting through if/elif chains and the bugs that come from missing one. Declaring LibraryItem as an abstract class makes Python refuse an EBook that forgets loan_days. A drawback is that reading item.fine(days) doesn't show which code runs, making tracing harder, and a subclass that breaks the expected behaviour (for example a fine method that returns text) could break every caller. | Explains overriding and calls through a shared interface ; New class added without changing callers ; Mentions abstract class enforcing the interface ; Gives a valid drawback ; Reaches a balanced judgement

## Composition and aggregation
LV: A level · Evaluation
S: Objects are often built from other objects. Composition and aggregation are two "has a" relationships: in composition the parts live and die with the whole, while in aggregation they exist independently. Choosing between them, and between either and inheritance, shapes how flexible a design is.
O: Distinguish association, aggregation and composition
O: Implement composition and aggregation in Python and show them on a UML class diagram
O: Evaluate when to use composition instead of inheritance
H: Has-a relationships
P: **Association** is any link between objects of two classes that use or refer to each other, such as a Loan linking a Member to an item. **Aggregation** is a "has a" association in which the whole holds parts that can exist without it: the Library has members, but a member exists before joining and still exists if the library object is deleted. **Composition** is a stronger "owns a" relationship in which the part is created by the whole and ends with it: a member's LibraryCard is created inside the Member constructor and means nothing without that member.
X: Code both relationships.
> Composition: in class Member:, the constructor runs self.card = LibraryCard(member_id). The card is created inside Member, and nothing else holds a reference to it.
> Aggregation: class Library: sets self.members = [] and has def add_member(self, m): self.members.append(m). The Member object m was created elsewhere and is passed in.
> Deleting the library object leaves m in existence, since other code still refers to it.
> When a Member is no longer referenced, its card is unreachable too and Python reclaims both: the card's lifetime was tied to its owner.
K: Composition: the whole creates and owns its parts, which share its lifetime. Aggregation: the whole refers to parts that exist independently and may be shared.
H: On a class diagram
- Composition: a line with a **filled diamond** at the whole's end, from Member to LibraryCard.
- Aggregation: a line with a **hollow diamond** at the whole's end, from Library to Member.
- Inheritance, for comparison: a hollow triangle arrowhead pointing at the superclass.
- Numbers at each end of a line (multiplicities) show how many objects take part, such as one library to many members.
H: Composition or inheritance?
P: Inheritance fixes a relationship when the class is written and couples a subclass tightly to its superclass. Composition builds behaviour by combining objects, which can even be swapped while the program runs. The 1994 *Design Patterns* book advised "favour object composition over class inheritance". For example, rather than creating StudentMember and StaffMember subclasses only because fines differ, give Member a fine_policy object; a student who joins the staff gets a new policy object instead of having to become a different class.
!: Using inheritance for "has a". A library is not a list of members: making Library inherit from list exposes every list method (sort, pop, clear) as part of the library's interface. Hold the list in an attribute instead.
EV: established | UML distinguishes shared aggregation (hollow diamond) from composite aggregation, or composition (filled diamond), in which parts are owned by the whole and deleted with it.
EV: contested | "Favour composition over inheritance" is widely accepted guidance, but how strictly to apply it is debated; inheritance remains the natural choice for genuine "is a" hierarchies.
T: Association | A general relationship in which objects of one class use or refer to objects of another
T: Aggregation | A "has a" relationship in which the parts can exist independently of the whole
T: Composition | A strong "has a" relationship in which the parts are owned by the whole and share its lifetime
SUM: Aggregation means the whole refers to independent parts (hollow diamond); composition means the whole owns parts that share its lifetime (filled diamond).
SUM: Composition is often more flexible than inheritance for reusing behaviour; inheritance is best kept for true "is a" relationships.
SRC: Gamma E., Helm R., Johnson R. and Vlissides J., Design Patterns: Elements of Reusable Object-Oriented Software, Addison-Wesley | secondary | 1994
SRC: Object Management Group, OMG Unified Modeling Language (UML), version 2.5.1: associations and aggregation | standard | 2017
SRC: AQA, A-level Computer Science 7517 specification, section 4.1.2.3 "Object-oriented programming": aggregation, composition and design principles | standard | 2015
Q: What is the key difference between composition and aggregation? | In composition the parts are owned by the whole and share its lifetime; in aggregation the parts exist independently of it.
Q: Which UML symbol shows composition? | A filled diamond at the whole's end of the line.
Q: What does "favour composition over inheritance" mean? | Build behaviour by holding and combining objects rather than by subclassing, because it is more flexible and less tightly coupled.
M1#computing-u11-13-q1@1: In which relationship can the parts exist independently of the whole? | Aggregation | Composition | Inheritance | Encapsulation | In aggregation the whole only refers to parts created elsewhere, so they survive without it.
M2#computing-u11-13-q2@2: On a UML class diagram, what does a filled diamond at one end of a line show? | Composition | Aggregation | Inheritance | Polymorphism | A filled diamond marks the owning whole in composition; a hollow diamond marks aggregation.
TF1#computing-u11-13-q3@3: Making Library inherit from list is a good way to give a library its members. | false | A library isn't a list; inheriting would expose list methods such as clear and pop, so the list belongs in an attribute.
M3#computing-u11-13-q4@2: Which code shows composition? | self.card = LibraryCard(member_id) in a constructor | A method that appends a member passed in as a parameter | The class header class DVD(LibraryItem): | A loop that calls item.loan_days() on every item | The Member creates and owns the card, so the card's lifetime is tied to the member.
SA3#computing-u11-13-q5@1,3: Explain the difference between aggregation and composition using the library system, and evaluate using a fine-policy object rather than separate subclasses for student and staff members. | Aggregation: the Library holds a list of Member objects created elsewhere and passed in; members exist independently and would survive if the library object were removed (hollow diamond). Composition: each Member creates its own LibraryCard in its constructor; the card belongs to one member and ends with it (filled diamond). For fines, StudentMember and StaffMember subclasses would fix a member's type when the object is created, so a student who becomes staff needs a new object, and each new rule means another subclass. Giving Member a fine_policy object (composition) lets the rule be swapped at run time and new policies added without touching Member. The cost is an extra class and one more step to follow, but the design is more flexible and less coupled, so composition is the better choice here. | Aggregation explained with library example ; Composition explained with card example ; Identifies limits of the subclass approach ; Explains flexibility of a policy object ; Justified conclusion with a cost noted

## Programming paradigms
LV: A level · Evaluation
S: A programming paradigm is a style of organising programs. Procedural, object-oriented, functional and declarative programming each suit different problems, and Python supports the first three, so one task can be written in several styles and the results compared.
O: Describe the procedural, object-oriented, functional and declarative paradigms
O: Recognise each paradigm in code and express a small task in more than one paradigm
O: Evaluate which paradigm suits a given problem
H: The main paradigms
- **Procedural**: a sequence of statements that change variables, organised into procedures and functions. Python, C and Pascal.
- **Object-oriented**: data and behaviour bundled into interacting objects, using encapsulation, inheritance and polymorphism. Python, Java and C#.
- **Functional**: programs built from functions that return values without changing anything else (no side effects); functions are values that can be passed to other functions. Haskell is purely functional; Python supports the style with lambda, map, filter and comprehensions.
- **Declarative**: state *what* result is wanted, not the steps to get it, and the system works out how. SQL for databases and Prolog for logic programming are examples. Functional programming is often also classed as declarative.
P: Procedural and object-oriented programming are both **imperative**: they describe how to compute by changing the program's state step by step. Assembly language is imperative too, with each instruction matching an operation of the processor.
X: Total the fines on overdue loans (10p per day late) in four styles.
> Procedural: total = 0, then for loan in loans: if loan.days_late > 0: total += loan.days_late * 10.
> Object-oriented: each Loan has a fine method, and library.total_fines() adds up loan.fine() for every loan it holds.
> Functional: total = sum(map(lambda x: x.days_late * 10, filter(lambda x: x.days_late > 0, loans))), with no variable changed along the way.
> Declarative (SQL): SELECT SUM(days_late * 10) FROM loans WHERE days_late > 0; states the result wanted and leaves the method to the database.
K: Imperative code (procedural, object-oriented) says how to change state step by step; functional code combines functions without side effects; declarative code such as SQL states the result required.
H: Choosing a paradigm
- **Procedural** suits short scripts and simple, linear tasks and is easy to follow, but large programs sharing data become hard to manage.
- **Object-oriented** suits large systems that model many interacting things (a library, a game, a graphical interface) and supports reuse and teamwork; it can be over-engineered for small tasks.
- **Functional** suits transforming data and parallel processing, because functions without side effects are easy to test and safe to run at the same time; it can feel unfamiliar and awkward for programs that are mostly about changing state.
- **Declarative** suits querying data and rule-based problems; the programmer gives up control over how efficiently the answer is found.
!: Thinking each language belongs to one paradigm. Python, C++, JavaScript and Scala are multi-paradigm; the paradigm describes how a piece of code is written.
EV: established | Many widely used languages, including Python, JavaScript and C++, are multi-paradigm, supporting procedural, object-oriented and functional styles.
EV: established | Pure functions, which depend only on their inputs and have no side effects, can be tested in isolation and evaluated in parallel without interfering with each other.
T: Programming paradigm | A style or approach to organising and writing programs
T: Imperative programming | Programming with a sequence of commands that change the program's state
T: Declarative programming | Programming by stating the result required rather than the steps to compute it
T: Side effect | A change a function makes beyond returning a value, such as altering a global variable or writing to a file
SUM: Procedural and object-oriented programs change state step by step; functional programs combine side-effect-free functions; declarative programs state the result wanted.
SUM: Choose the paradigm that fits the problem: object-oriented for large models, functional for data transformation, declarative for queries and rules.
SRC: AQA, A-level Computer Science 7517 specification, section 4.1.2 "Programming paradigms" | standard | 2015
SRC: Python Software Foundation, Functional Programming HOWTO | guidance | 2024 | https://docs.python.org/3/howto/functional.html
SRC: Backus J., "Can programming be liberated from the von Neumann style? A functional style and its algebra of programs", Communications of the ACM 21(8), 613–641 | primary | 1978
Q: What is a side effect? | A change a function makes beyond returning its value, such as modifying a global variable, an argument or a file.
Q: Which two paradigms are imperative? | Procedural and object-oriented: both change the program's state step by step.
Q: Give an example of a declarative language. | SQL (or Prolog).
M1#computing-u11-14-q1@1: Which paradigm states the result required rather than the steps to compute it? | Declarative | Procedural | Object-oriented | Imperative | Declarative code, such as an SQL query, describes what is wanted and leaves the method to the system.
M2#computing-u11-14-q2@2: Which Python line is written in a functional style? | late = list(filter(is_late, loans)) | for loan in loans: count += 1 | class Loan(LibraryItem): | total = total + loan.fine | Passing the function is_late to filter, with no variable updated step by step, is the functional style.
TF1#computing-u11-14-q3@1: Python can only be used for object-oriented programming. | false | Python is multi-paradigm: it supports procedural, object-oriented and functional styles.
M3#computing-u11-14-q4@3: A team must process millions of sensor readings in parallel on many processor cores. Which feature of functional programming helps most? | Pure functions with no shared state to change | Classes that inherit from a common superclass | One global total updated directly by every core | Loops that change a shared list step by step | Functions without side effects can run at the same time without interfering, so the work splits safely across cores.
SA3#computing-u11-14-q5@1,3: Compare the procedural and object-oriented paradigms for building the school library system, and say when a declarative approach would be useful within it. | Procedurally, the system is a set of functions such as issue_loan and calculate_fine working on shared data structures, such as lists of loans; this is simple to start and suits small scripts, but as the system grows many functions depend on the same data, so changing its format means changing them all. In an object-oriented design, Member, LibraryItem and Loan classes encapsulate their own data and methods; inheritance and polymorphism let new item types be added easily, and teams can work on separate classes. For a system with many interacting entities that will be maintained for years, object-oriented design is the better fit, though it takes more planning. A declarative approach suits the data side: storing loans in a database and writing SQL queries, such as finding all overdue loans, is shorter and clearer than writing the search loops by hand. | Describes the procedural approach with a weakness at scale ; Describes the OO approach with encapsulation ; Mentions inheritance or polymorphism benefit ; Justified judgement for this system ; Declarative use such as SQL queries
`;
