// TechGradify Databases and SQL (content standard 2). Added by scripts/new-course.mjs add-notes.
export default `
## Data, information and databases
LV: GCSE · Foundation
S: Data are raw facts and figures; information is data that has been processed and given context, so it means something. A database is an organised, persistent store of related data, managed by software so that many people can search and update it reliably.
O: Distinguish data from information, giving examples
O: Describe what a database is and what a database management system does
O: Explain the benefits of storing data in a database rather than in separate files
H: Data and information
P: **Data** are raw values with no context: 78, C1, 2026-03-14. On their own they tell you nothing. **Information** is data that has been processed, organised or given context so that it has meaning and can be used: "Amir Khan scored 78 out of 100 in his Computing test on 14 March". The same data can produce different information depending on the context it is placed in.
P: Information is only as good as the data behind it. Data needs to be accurate, complete, up to date and relevant; if the data entered is wrong, every report built on it will be wrong too ("garbage in, garbage out").
X: A school system holds the values 1, C1 and 78 in one row. Turn them into information.
> On their own, 1, C1 and 78 are data: they could be anything.
> The database supplies the context: student 1 is Amir Khan, C1 is the Computing course and 78 is a test score out of 100.
> Combined: "Amir Khan scored 78 out of 100 in Computing." This is information.
> Processing adds more value: the class average is about 74.7, so Amir is above average, which a teacher can act on.
K: Data are raw values; information is data that has been processed and put in context so that it has meaning and can support decisions.
H: Databases and the DBMS
P: A **database** is a persistent, organised collection of related data, structured so that it can be searched and updated efficiently. A **database management system** (DBMS) is the software that creates and runs it. Examples include SQLite, PostgreSQL, MySQL and Microsoft SQL Server.
P: In a relational database the data is held in **tables**. Each row is a **record**, about one item such as one student, and each column is a **field**, one attribute such as a surname. Every field has a **data type**, such as integer, text or date.
- **Shared access**: many users and programs work on one copy of the data at the same time.
- **Consistency**: each fact is stored once, so an update can't be missed in another copy.
- **Validation**: the DBMS rejects data that breaks the rules set for it.
- **Security**: users can be allowed to see or change only some of the data.
- **Querying**: SQL (Structured Query Language) retrieves exactly the data needed, however large the database.
!: Using "data" and "information" as if they mean the same thing. A column of numbers is data; it becomes information only once you know what the numbers mean.
EV: established | The data, information, knowledge, wisdom (DIKW) hierarchy is a widely used model, popularised by Ackoff (1989), although how its upper levels are defined is debated.
EV: established | A DBMS separates the logical view of the data from how it is physically stored, so programs needn't change when storage does; this data independence was a central aim of Codd's relational model.
T: Data | Raw facts and figures without context
T: Information | Data that has been processed and given context so that it has meaning
T: Database management system | Software that creates, stores, queries and controls access to a database
SUM: Data are raw facts; information is data processed and placed in context so that it has meaning.
SUM: A database is an organised, persistent store of related data, run by a DBMS that handles queries, rules, security and shared access.
SRC: AQA, GCSE Computer Science 8525 specification, section 3.7 "Relational databases and structured query language (SQL)" | standard | 2020
SRC: Ackoff R. L., "From data to wisdom", Journal of Applied Systems Analysis 16, 3–9 | primary | 1989
Q: What is the difference between data and information? | Data are raw facts; information is data processed and given context so that it has meaning.
Q: What is a DBMS? | Software that manages a database: storing the data, running queries, enforcing rules and controlling access.
Q: In a database table, what are a record and a field? | A record is one row, about one item; a field is one column, holding one attribute of every item.
M1#computing-u10-01-q1@1: Which of these is information rather than data? | Bella scored 91, the top mark in Computing | The numbers 91, 78 and 55 in a list | The code C1 stored in a field | A column of dates with no heading | Only the first gives the value a context (who, what and how it compares), so it has meaning.
M2#computing-u10-01-q2@2: Which task is the job of a database management system? | Stopping two users' changes to one record from clashing | Deciding which courses the school should offer next year | Typing in new students' details from paper forms | Choosing which questions teachers ask about results | The DBMS controls concurrent access, storage, rules and security; people decide policy and enter data.
TF1#computing-u10-01-q3@2: In a database table, each column holds one record. | false | Each row is a record about one item; each column is a field holding one attribute.
M3#computing-u10-01-q4@3: A school keeps students' addresses in separate spreadsheets for the office, the library and the sports department. A family moves house. What is the main problem this causes? | The address may be changed in one file but not the others | The new address may be too long for a spreadsheet cell | The spreadsheets can't store a postcode as text | The files will need converting into information first | Storing the same fact in three places means copies can disagree; a shared database stores it once.
SA3#computing-u10-01-q5@2,3: Explain the difference between data and information using an example from a school, and explain two advantages of storing the school's data in a database managed by a DBMS. | Data are raw values without context, such as 78 or C1. Information is data given context: "Amir scored 78 in Computing (course C1), above the class average" has meaning a teacher can act on. A DBMS stores each fact once and shares it, so the office, teachers and library all see the same up-to-date address rather than separate copies that disagree. It also enforces rules (such as a score between 0 and 100), controls who can see or change data (teachers can see scores, students can't change them) and lets SQL queries find exactly what is needed. | Defines data ; Defines information ; Gives a school example of each ; First advantage explained ; Second advantage explained

## Flat-file and relational databases
LV: GCSE · Foundation
S: A flat-file database keeps everything in one table; a relational database splits the data into several linked tables. Splitting removes repeated data, and with it the inconsistencies that repetition causes.
O: Describe flat-file and relational databases
O: Explain data redundancy and data inconsistency and how they arise in a flat file
O: Evaluate whether a flat file or a relational database suits a given situation
H: One big table
P: A **flat-file database** stores all of its data in a single table, such as a spreadsheet or a CSV file. For a school's enrolments, each row would hold a student's details and a course's details together, so anything about a student or a course is repeated on every row it appears in.
X: Spot the problems in this flat file of enrolments: (1, Amir Khan, 10, C1, Computing, Mr Patel, 78), (2, Bella Jones, 11, C1, Computing, Mr Patel, 91), (1, Amir Khan, 10, C2, History, Ms Reid, 64), (3, Chen Li, 10, C3, Art, Mrs Shaw, 82).
> "Computing, Mr Patel" is stored twice and "Amir Khan, 10" is stored twice. This unnecessary repetition is **data redundancy**, and it wastes space.
> If Computing gets a new teacher and only one of the two rows is changed, the file disagrees with itself about who teaches Computing. This is **data inconsistency**.
> A new course, Music, can't be recorded until a student enrols on it, because every row needs a student.
> If Chen's row is deleted when he leaves, the fact that Mrs Shaw teaches Art is lost with it.
K: Repeating data in a flat file wastes space and lets copies disagree; a relational database stores each fact once, in a table about that kind of thing, and links the tables with keys.
H: Linked tables
P: A **relational database** stores data in several tables, each about one kind of thing (an **entity**). Tables are linked by shared key fields (next lesson). Mr Patel's name is stored once, in the Course table, so changing it there changes it for every enrolment that refers to Computing. The school database used throughout this unit has three tables:
- Student(**StudentID**, FirstName, Surname, YearGroup)
- Course(**CourseID**, Title, Teacher)
- Enrolment(**StudentID**, **CourseID**, Score)
P: Its sample data: students 1 Amir Khan (Year 10), 2 Bella Jones (11), 3 Chen Li (10), 4 Dara Okafor (11) and 5 Ella Smith (10); courses C1 Computing (Mr Patel), C2 History (Ms Reid) and C3 Art (Mrs Shaw); and enrolments (1, C1, 78), (1, C2, 64), (2, C1, 91), (3, C1, 55), (3, C3, 82) and (4, C2, 70). Ella hasn't enrolled on anything yet.
H: Which to use?
- Flat files are simple, need no special software and suit small, single-purpose lists, such as a contact list or a file exported for another program.
- Relational databases suit data about several related things, with many users or frequent updates, but they take more design and need a DBMS.
!: Thinking a relational database removes all repetition. Key values such as StudentID are deliberately repeated in Enrolment to make the links; what disappears is repetition of everything else about the student.
EV: established | Codd (1970) proposed the relational model, in which data is held in relations (tables) and linked by matching values rather than by physical pointers.
EV: established | Storing copies of the same fact causes update, insertion and deletion anomalies, which normalisation is designed to remove (Lesson 5).
T: Flat-file database | A database that stores all its data in a single table
T: Relational database | A database that stores data in several linked tables, each about one entity
T: Data redundancy | Unnecessary repetition of the same data
T: Data inconsistency | When copies of the same data disagree, so it is unclear which is correct
SUM: A flat file holds everything in one table, so details are repeated and copies can disagree.
SUM: A relational database stores each entity in its own table, holding each fact once and linking tables with keys.
SRC: Codd E. F., "A relational model of data for large shared data banks", Communications of the ACM 13(6), 377–387 | primary | 1970 | https://doi.org/10.1145/362384.362685
SRC: AQA, GCSE Computer Science 8525 specification, section 3.7 "Relational databases and structured query language (SQL)" | standard | 2020
Q: What is data redundancy? | The unnecessary repetition of the same data, such as a teacher's name on every enrolment row.
Q: Why does a relational database reduce data inconsistency? | Each fact is stored once, so there are no copies to disagree.
M1#computing-u10-02-q1@1: What is a flat-file database? | A database that keeps all of its data in one table | A database whose tables are linked by key fields | A database stored on a single hard disk drive | A database that only one user can open at a time | Flat means a single table; a relational database links several tables.
M2#computing-u10-02-q2@2: In a flat file of enrolments, the Computing teacher's name is changed on one row but not on the others. What has this created? | Data inconsistency | A new foreign key | A deletion problem | A relational database | The rows now disagree about the same fact; the repetition that allowed this is data redundancy.
TF1#computing-u10-02-q3@1: In the school's relational database, Mr Patel's name is stored once, in the Course table. | true | Each course's details are held once in Course; Enrolment refers to the course by its CourseID.
M3#computing-u10-02-q4@3: A club secretary keeps a list of 40 members' names and phone numbers, used only by her. Which is the best choice? | A flat file, as there is one kind of thing and one user | A relational database, as it always needs less storage | A relational database, as a flat file can't be sorted | A flat file, as relational tables can't hold phone numbers | With one entity, little data and one user, linked tables add design work for no benefit.
SA3#computing-u10-02-q5@2,3: A school stores all its enrolments in one flat file. Explain the problems this causes, and how a relational design with Student, Course and Enrolment tables solves them. | In a flat file each row repeats the student's and the course's details, which is data redundancy: it wastes space, and when a detail changes (a new teacher for a course) every copy must be updated. If one is missed, the file is inconsistent and nobody knows which value is right. A course can't be recorded until someone enrols, and deleting a student's last row can lose facts about a course. A relational design keeps students in Student, courses in Course and only the links (StudentID, CourseID and the score) in Enrolment. Each fact is stored once, so updates happen in one place, courses can exist with no students, and deleting an enrolment loses nothing else. | Identifies redundancy ; Explains inconsistency from updates ; Notes insertion or deletion problems ; Describes the three-table design ; Explains each fact stored once

## Primary and foreign keys
LV: GCSE · Application
S: Keys identify records and link tables together. A primary key uniquely identifies each record in its table; a foreign key is a field that holds another table's primary key values, creating the relationship between the two.
O: Define primary key, foreign key and composite key
O: Identify suitable primary and foreign keys in a set of tables
O: Explain why invented keys such as StudentID are often chosen over real-world attributes
H: Primary keys
P: A **primary key** is a field, or set of fields, whose value is different for every record and is never empty (null). StudentID 3 identifies exactly one student, even if the school has two students called Chen Li. Each table has one primary key.
P: Real attributes often make poor keys: names, dates of birth and postcodes aren't unique, and email addresses are unique but change. So designers often use a **surrogate key**, an invented identifier with no meaning, such as StudentID or CourseID C1. A key made from real data that is already unique, such as a book's ISBN, is a **natural key**.
H: Foreign keys and composite keys
P: A **foreign key** is a field in one table whose values match the primary key of another table. In Enrolment, StudentID is a foreign key referring to Student, and CourseID is a foreign key referring to Course. This is how a row in Enrolment is connected to one student and one course.
P: A **composite key** is a primary key made of two or more fields. In Enrolment neither StudentID nor CourseID is unique on its own, but the pair is, so (StudentID, CourseID) is the primary key. It also means a student can't be enrolled on the same course twice.
X: Identify the keys in the school database and check them against the sample data.
> Student: StudentID is the primary key; the values 1 to 5 are all different.
> Course: CourseID is the primary key; C1, C2 and C3 are all different.
> Enrolment: StudentID takes the values 1, 1, 2, 3, 3, 4, so it repeats and can't be the primary key alone. CourseID repeats too: C1 appears three times.
> The pairs (1, C1), (1, C2), (2, C1), (3, C1), (3, C3) and (4, C2) are all different, so (StudentID, CourseID) is a composite primary key.
> Each half is also a foreign key: every StudentID in Enrolment exists in Student, and every CourseID exists in Course.
K: A primary key uniquely identifies each record in its own table; a foreign key in another table holds those values to link the records. One field can be part of a primary key and a foreign key at the same time.
H: Other kinds of key
- A **candidate key** is any field or set of fields that could be the primary key; one is chosen and the rest are alternate keys.
- Foreign key values usually repeat, and they may be null unless the design forbids it; primary key values can do neither.
- The DBMS builds an **index** on a primary key, so it can find a record without reading the whole table.
!: Thinking a foreign key must be unique. Foreign keys usually repeat: CourseID C1 appears three times in Enrolment because three students take Computing.
EV: established | In the relational model every row must be identifiable by its primary key, and no part of a primary key may be null; this rule is called entity integrity.
EV: established | SQL declares keys with PRIMARY KEY and FOREIGN KEY … REFERENCES constraints, which the DBMS then enforces (Lessons 11 and 13).
T: Primary key | A field or fields whose value uniquely identifies each record in a table
T: Foreign key | A field in one table that holds values of the primary key of another table, linking the two
T: Composite key | A primary key made up of two or more fields that are unique only in combination
SUM: A primary key uniquely identifies each record; a foreign key refers to a primary key in another table.
SUM: A composite key combines fields, such as (StudentID, CourseID), when no single field is unique.
SRC: AQA, GCSE Computer Science 8525 specification, section 3.7 "Relational databases and structured query language (SQL)" | standard | 2020
SRC: The PostgreSQL Global Development Group, PostgreSQL Documentation, section 5.5 "Constraints" | standard | 2025 | https://www.postgresql.org/docs/current/ddl-constraints.html
Q: What is a composite key? | A primary key made of two or more fields that together are unique for every record.
Q: Why is a person's name a poor primary key? | Names aren't unique and can change.
M1#computing-u10-03-q1@1: What is a primary key? | A field whose value uniquely identifies each record in a table | A field that links a record to one in another table | The first field listed in the design of any table | A field used to sort the table into alphabetical order | A primary key must be unique and never null; linking to another table is a foreign key's job.
M2#computing-u10-03-q2@2: A Loan table has the fields LoanID, BookISBN, MemberID and DateOut. Which are most likely to be foreign keys? | BookISBN and MemberID | LoanID and DateOut | LoanID on its own | DateOut and MemberID | BookISBN refers to a Book table and MemberID to a Member table; LoanID is this table's own primary key.
TF1#computing-u10-03-q3@2: The values of a foreign key must be unique within its table. | false | Foreign keys usually repeat: one student can have many enrolments, so their StudentID appears many times.
M3#computing-u10-03-q4@3: Why is (StudentID, CourseID) chosen as the primary key of Enrolment(StudentID, CourseID, Score)? | Neither field is unique alone, but each pair occurs only once | StudentID is unique alone, so CourseID is only added for sorting | Every foreign key has to be included in the primary key | Score can be null, so the other two fields must be used | Amir has two enrolments and C1 has three, but no student is on the same course twice.
SA3#computing-u10-03-q5@2,3: A library database has Member(MemberID, Name, Email) and Loan(LoanID, MemberID, ISBN, DateOut). Identify the primary and foreign keys, explain how they link the tables, and justify using MemberID rather than Email as the primary key. | Member's primary key is MemberID; Loan's is LoanID. MemberID in Loan is a foreign key referring to Member, and ISBN is a foreign key to a Book table. To find who has a book, the DBMS matches the MemberID in a Loan row with the same MemberID in Member; one member can appear in many loans, so the foreign key repeats. Email is unique, but people change their email address, and changing a primary key means changing every foreign key that refers to it; an email can also be missing. MemberID is an invented surrogate key that never changes and is always present. | Identifies both primary keys ; Identifies MemberID in Loan as a foreign key ; Explains matching values link the tables ; Email can change or be missing ; Surrogate key is stable

## Entity relationship diagrams
LV: A level · Application
S: An entity relationship diagram (ERD) shows the entities a database stores and how they relate to each other. Drawing one before building any tables reveals the relationships, especially many-to-many ones, that need extra tables.
O: Identify entities, attributes and relationships from a description of a system
O: Represent one-to-one, one-to-many and many-to-many relationships on an ERD
O: Resolve a many-to-many relationship with a link entity and write entity descriptions
H: Entities and relationships
P: An **entity** is a category of thing about which data is stored, such as Student, Course or Teacher; each becomes a table. An **attribute** is a property of an entity, which becomes a field. A **relationship** is an association between two entities, described by its **degree**:
- **One-to-one**: one school has one headteacher, and one headteacher leads one school. Rare: the two entities can often be merged.
- **One-to-many**: one teacher teaches many courses, but each course has one teacher. By far the most common.
- **Many-to-many**: one student takes many courses, and one course has many students.
H: Drawing and describing
P: Entities are drawn as boxes with singular names, and a line joins each related pair. In **crow's foot** notation the "many" end of the line splits into three prongs and the "one" end is plain, so Teacher ——< Course means one teacher, many courses. Chen's original 1976 notation used rectangles for entities and diamonds for relationships; exam boards accept crow's feet.
P: An **entity description** lists an entity's attributes with the primary key underlined (shown in bold here): Student(**StudentID**, FirstName, Surname, YearGroup).
X: Design a database from this description: "Each student can take many courses. Each course is taught by one teacher, who may teach several courses."
> Entities: Student, Course and Teacher.
> Teacher to Course is one-to-many: Teacher ——< Course. The foreign key goes on the many side, so Course gets a TeacherID field.
> Student to Course is many-to-many: Student >——< Course. A field can't hold a list of courses, so this can't be built directly.
> Add a link entity, Enrolment: Student ——< Enrolment >—— Course. Each enrolment belongs to one student and one course.
> Entity descriptions: Student(**StudentID**, FirstName, Surname, YearGroup); Teacher(**TeacherID**, Name); Course(**CourseID**, Title, TeacherID); Enrolment(**StudentID**, **CourseID**, Score). The SQL lessons simplify Course by storing the teacher's name directly.
K: A many-to-many relationship is resolved with a link entity whose primary key combines the primary keys of the two entities, turning it into two one-to-many relationships.
!: Putting the foreign key on the "one" side. In a one-to-many relationship the foreign key goes in the table on the many side: each Course stores its TeacherID, rather than each Teacher storing a list of courses.
EV: established | Chen (1976) introduced the entity-relationship model as a way to describe data and its relationships independently of how it is stored.
EV: established | A relational database can't represent a many-to-many relationship directly with foreign keys; it is implemented with a link (junction) table.
T: Entity | A category of thing about which data is stored, which becomes a table
T: Degree of a relationship | Whether a relationship is one-to-one, one-to-many or many-to-many
T: Link entity | An entity added to resolve a many-to-many relationship into two one-to-many relationships
SUM: An ERD shows entities as boxes and relationships as lines, with crow's feet marking the many end.
SUM: Foreign keys go on the many side; a many-to-many relationship needs a link entity.
SRC: Chen P. P., "The entity-relationship model: toward a unified view of data", ACM Transactions on Database Systems 1(1), 9–36 | primary | 1976 | https://doi.org/10.1145/320434.320440
SRC: AQA, A-level Computer Science 7517 specification, section 4.10.2 "Database design and normalisation techniques" | standard | 2015
Q: In a one-to-many relationship, which table holds the foreign key? | The table on the many side.
Q: How is a many-to-many relationship implemented in a relational database? | With a link entity (table) holding the primary keys of both entities, giving two one-to-many relationships.
M1#computing-u10-04-q1@1: Which relationship is many-to-many? | Students and the clubs they belong to | A form group and the students in it | A person and their passport number | A customer and the orders they place | A student joins many clubs and a club has many students; the others are one-to-many or one-to-one.
M2#computing-u10-04-q2@2: Teacher and Course have a one-to-many relationship. Where should the foreign key go? | TeacherID in the Course table | CourseID in the Teacher table | In both tables, each one referring to the other | In a new link table between the two | Each course has exactly one teacher, so each Course row can store a single TeacherID.
TF1#computing-u10-04-q3@2: A many-to-many relationship is implemented by putting a foreign key in each of the two tables. | false | Each row would need a list of values; instead a link table holds one row per pairing.
M3#computing-u10-04-q4@3: "A patient may see many doctors and a doctor sees many patients; each appointment is with one doctor and one patient on one date." Which design is best? | Patient, Doctor and an Appointment link entity with PatientID, DoctorID and the date | Patient and Doctor only, with a DoctorID foreign key in the Patient table | Patient and Doctor only, with a PatientID foreign key in the Doctor table | One Appointment table holding all the patient and doctor details | The many-to-many relationship is resolved by Appointment, which also has its own attribute, the date.
SA3#computing-u10-04-q5@2,3: A cinema sells bookings. Each booking is for one screening; each screening shows one film; a film has many screenings; a customer can make many bookings. Identify the entities and relationships, describe the ERD and write entity descriptions. | Entities: Customer, Booking, Screening and Film. Customer to Booking is one-to-many (Customer ——< Booking); Screening to Booking is one-to-many (Screening ——< Booking); Film to Screening is one-to-many (Film ——< Screening). Booking acts as the link between the many-to-many Customer and Screening. Foreign keys go on the many side. Customer(**CustomerID**, Name, Email); Film(**FilmID**, Title, Certificate); Screening(**ScreeningID**, FilmID, DateTime, Screen); Booking(**BookingID**, CustomerID, ScreeningID, Seats). | Identifies four entities ; States each relationship's degree ; Places foreign keys on the many side ; Recognises the link role of Booking ; Writes descriptions with primary keys

## Normalisation
LV: A level · Evaluation
S: Normalisation is a step-by-step method for arranging data into tables so that each fact is stored once. Taking a design to third normal form removes the redundancy behind update, insertion and deletion anomalies.
O: Define first, second and third normal form
O: Normalise a set of data to third normal form
O: Evaluate the benefits and costs of normalisation, including when denormalisation is used
H: Dependencies
P: Attribute B is **functionally dependent** on attribute A (written A → B) if each value of A determines exactly one value of B: StudentID → Surname. A **partial dependency** is when a non-key attribute depends on only part of a composite key. A **transitive dependency** is when a non-key attribute depends on another non-key attribute: CourseID → TeacherID → TeacherRoom.
H: The normal forms
- **First normal form (1NF)**: every field holds a single (atomic) value, there are no repeating groups, and every record has a primary key.
- **Second normal form (2NF)**: in 1NF, with no partial dependencies: every non-key attribute depends on the whole key.
- **Third normal form (3NF)**: in 2NF, with no transitive dependencies: every non-key attribute depends on the key and on nothing else.
E: 3NF :: every non-key attribute depends on the key, the whole key and nothing but the key (after Kent, 1983)
X: Normalise this unnormalised record: (1, Amir Khan, 10, [C1, Computing, TeacherID T1, Mr Patel, Room 4, 78; C2, History, TeacherID T2, Ms Reid, Room 9, 64]).
> Unnormalised: the course details form a repeating group inside one record.
> 1NF: one row per student per course: (StudentID, Name, YearGroup, CourseID, Title, TeacherID, TeacherName, Room, Score), with composite key (StudentID, CourseID).
> 2NF: Name and YearGroup depend only on StudentID, and Title, TeacherID, TeacherName and Room only on CourseID: partial dependencies. Split into Student(**StudentID**, Name, YearGroup), Course(**CourseID**, Title, TeacherID, TeacherName, Room) and Enrolment(**StudentID**, **CourseID**, Score).
> 3NF: in Course, TeacherName and Room depend on TeacherID, a non-key attribute: a transitive dependency. Split into Course(**CourseID**, Title, TeacherID) and Teacher(**TeacherID**, TeacherName, Room).
> Check: every non-key attribute in the four tables depends on its table's whole key and nothing else, so Mr Patel's room is now stored exactly once.
K: Normalise by removing repeating groups (1NF), then partial dependencies (2NF), then transitive dependencies (3NF); each step splits a table, keeping key fields so the tables can be joined back together.
H: Benefits, costs and denormalisation
P: A design in 3NF has no redundant copies, so it avoids **update anomalies** (copies disagreeing), **insertion anomalies** (a new teacher can be added before teaching any course) and **deletion anomalies** (removing an enrolment loses nothing else). It uses less storage and the rules are easier to enforce.
P: The cost is that answering a question may mean joining several tables, which takes processing time. Reporting systems and data warehouses sometimes **denormalise** on purpose, storing some data twice for faster reads and accepting the extra work of keeping the copies consistent.
- A 1NF table whose primary key is a single field is automatically in 2NF, because partial dependencies need a composite key.
- Higher normal forms exist (Boyce–Codd, 4NF and 5NF), but A level stops at 3NF.
!: Splitting tables without keeping a link. Each new table must keep the key fields, such as CourseID in Enrolment, or the original data can't be rebuilt with a join.
EV: established | Codd defined first normal form in 1970 and second and third normal forms in 1971–72, to remove anomalies from relational designs.
EV: established | Fully normalised designs can need more joins for some queries, so deliberate denormalisation is a recognised trade-off in read-heavy systems such as data warehouses.
T: Functional dependency | A relationship in which the value of one attribute determines the value of another
T: Partial dependency | A non-key attribute that depends on only part of a composite primary key
T: Transitive dependency | A non-key attribute that depends on another non-key attribute rather than directly on the key
T: Third normal form | A design with atomic values, no partial dependencies and no transitive dependencies
SUM: 1NF removes repeating groups, 2NF removes partial dependencies and 3NF removes transitive dependencies.
SUM: Normalised data is stored once and free of anomalies, at the cost of more joins; denormalisation trades consistency work for read speed.
SRC: Codd E. F., "Further normalization of the data base relational model", in Rustin R. (ed.), Data Base Systems, Prentice-Hall, 33–64 | primary | 1972
SRC: Kent W., "A simple guide to five normal forms in relational database theory", Communications of the ACM 26(2), 120–125 | secondary | 1983
SRC: OCR, A Level Computer Science H446 specification, section 1.3.2 "Databases" | standard | 2015
Q: What does second normal form remove? | Partial dependencies: non-key attributes that depend on only part of a composite key.
Q: What is a transitive dependency? | A non-key attribute depending on another non-key attribute, such as TeacherRoom depending on TeacherID in a Course table.
Q: Why might a designer denormalise? | To make frequent queries faster by avoiding joins, accepting duplicated data that must be kept consistent.
M1#computing-u10-05-q1@1: What does a table in first normal form not contain? | Repeating groups or fields holding several values | Any foreign keys that link it to other tables | Any fields that depend on the primary key | More than one record about the same entity | 1NF requires atomic values and no repeating groups, with a primary key for each record.
M2#computing-u10-05-q2@2: OrderLine(**OrderID**, **ProductID**, Quantity, ProductName). Which rule does ProductName break? | 2NF, as it depends on only part of the composite key | 3NF, as it depends on Quantity, a non-key field | 1NF, as it holds more than one value in a field | None, as every field depends on the key somehow | ProductName is determined by ProductID alone, half of the key: a partial dependency.
TF1#computing-u10-05-q3@3: A table in 1NF whose primary key is a single field can't contain a partial dependency. | true | A partial dependency means depending on part of a composite key; a single-field key has no parts.
M3#computing-u10-05-q4@3: Employee(**EmpID**, Name, DeptID, DeptName) is in 2NF. What should be done to reach 3NF? | Move DeptName into a Department table keyed on DeptID | Make (EmpID, DeptID) the table's composite primary key | Move Name into a separate table keyed on EmpID | Drop DeptID and keep only DeptName in Employee | DeptName depends on DeptID, a non-key attribute: a transitive dependency removed by a new table.
SA3#computing-u10-05-q5@2,3: Evaluate normalising a school's database to third normal form. | Normalising to 3NF stores each fact once: a teacher's room is held in one Teacher row rather than on every enrolment. This prevents update anomalies, where copies disagree after a change; insertion anomalies, such as being unable to add a course with no students; and deletion anomalies, such as losing a teacher's details when the last enrolment is removed. It also saves storage and makes constraints simpler. However, queries such as a report of every student's courses, teachers and rooms now need joins across four tables, which is slower and more complex to write. For a busy reporting system some denormalisation may be justified, but for a school's everyday data, where correctness matters most and volumes are modest, 3NF is the better choice. | Each fact stored once ; Names and explains anomalies prevented ; Identifies the cost of joins ; Mentions denormalisation as a trade-off ; Reaches a justified conclusion

## SELECT queries
LV: GCSE · Application
S: SQL (Structured Query Language) is the standard language for working with relational databases. A SELECT query asks for data by naming the fields wanted and the table they come from, and its result is itself a table.
O: Write SELECT … FROM queries to retrieve chosen fields from a table
O: Predict the result of a SELECT query on given data
O: Use DISTINCT, column aliases and calculated columns in a query
H: SELECT and FROM
P: SQL is **declarative**: a query says what data is wanted, not how to find it, and the DBMS works out the fastest way. A basic query has two clauses. **SELECT** lists the fields to return, separated by commas, and **FROM** names the table. Keywords aren't case-sensitive but are usually written in capitals, and a statement ends with a semicolon.
E: SELECT fields FROM table :: returns the named fields for every record in the table
X: Run SELECT FirstName, Surname FROM Student; on the school database.
> FROM Student: the query reads the Student table.
> SELECT FirstName, Surname: only these two fields are returned, in the order listed; StudentID and YearGroup are left out.
> There is no condition, so every record is included: five rows.
> Result: Amir Khan; Bella Jones; Chen Li; Dara Okafor; Ella Smith. Without ORDER BY (next lesson) the order of the rows isn't guaranteed, although small tables usually come back in the order they were stored.
K: SELECT names the fields to return and FROM names the table; with no WHERE clause every row is returned.
H: More from SELECT
- SELECT * FROM Course; returns every field. The asterisk is handy for exploring, but programs should name the fields they need.
- SELECT DISTINCT YearGroup FROM Student; removes duplicate rows from the result, returning just 10 and 11.
- AS gives a result column a new heading: SELECT Surname AS LastName FROM Student;
- A field can be calculated: SELECT StudentID, Score + 5 AS Adjusted FROM Enrolment; shows each score plus 5, without changing the stored data.
- Text values go in single quotes, as in 'Computing'. Standard SQL keeps double quotes for names of tables and fields; SQLite and MySQL also accept double-quoted text, but it is best not to rely on that.
H: SQL inside programs
P: Programs send SQL to a DBMS and receive the rows back. In Python, the built-in sqlite3 module runs a query with cur.execute("SELECT FirstName FROM Student"), and cur.fetchall() returns the rows as a list of tuples, such as [('Amir',), ('Bella',), …]. Values typed by users should be passed separately as parameters, never pasted into the query text (School 12).
!: Expecting SELECT to change the table. SELECT only reads data: a calculated column or an alias exists only in the result. Changing stored data needs INSERT, UPDATE or DELETE (Lesson 10).
EV: established | SQL is standardised internationally as ISO/IEC 9075, but every DBMS implements its own dialect with small differences.
EV: established | Because SQL is declarative, a DBMS's query optimiser chooses how to carry out each query, for example whether to use an index.
T: SQL | Structured Query Language, the standard language for defining, querying and changing relational databases
T: Query | A request for data from a database, whose result is a table
T: DISTINCT | A keyword that removes duplicate rows from a query's result
SUM: SELECT lists the fields wanted and FROM names the table; the result is a new table.
SUM: DISTINCT removes duplicates, AS renames result columns and calculations appear only in the result.
SRC: ISO/IEC 9075-2:2023 Information technology, Database languages SQL, Part 2: Foundation (SQL/Foundation) | standard | 2023
SRC: SQLite documentation, "SELECT" | standard | 2025 | https://www.sqlite.org/lang_select.html
SRC: OCR, GCSE Computer Science J277 specification, section 2.2.3 "Additional programming techniques": SQL | standard | 2020
Q: What does * mean in SELECT * FROM Course? | Return every field of the table.
Q: What does SQL being declarative mean? | The query says what data is wanted; the DBMS decides how to find it.
M1#computing-u10-06-q1@1: Which query returns the title of every course? | SELECT Title FROM Course; | SELECT Course FROM Title; | SELECT * FROM Title; | FROM Course SELECT Title; | SELECT names the field and FROM names the table, in that order.
M2#computing-u10-06-q2@2: What does SELECT DISTINCT CourseID FROM Enrolment; return for the sample data? | C1, C2 and C3, one row each | C1, C1, C1, C2, C2 and C3 | Only C1, the most common value | Six rows, sorted alphabetically | The six enrolments use three different courses; DISTINCT removes the repeats.
TF1#computing-u10-06-q3@1: SELECT * FROM Student; returns every field of every record in the Student table. | true | The asterisk selects all fields, and with no WHERE clause every record is included.
M3#computing-u10-06-q4@3: What happens to the stored data when SELECT StudentID, Score + 5 AS Adjusted FROM Enrolment; is run? | Nothing: the added 5 appears only in the result | Each stored score is increased by 5 | A new Adjusted field is added to Enrolment | The query fails, as Adjusted isn't a field | SELECT never changes data; Adjusted is a heading for a calculated column in the result.
SA3#computing-u10-06-q5@2,3: Write a query to list every student's first name and surname, with the surname under the heading LastName. Explain what each part does and why the order of the rows might vary. | SELECT FirstName, Surname AS LastName FROM Student; SELECT lists the fields to return, in the order they will appear; AS renames the Surname column in the result to LastName without changing the table; FROM Student says which table to read. There is no WHERE clause, so all five students are returned. SQL doesn't promise any order of rows unless ORDER BY is used, so the DBMS may return them in whatever order is quickest, such as storage order, which can change as data is added and deleted. | Correct SELECT and FROM ; Uses AS for LastName ; Explains each clause ; Notes all rows returned ; Explains order not guaranteed without ORDER BY

## Filtering and sorting results
LV: GCSE · Application
S: WHERE chooses which rows a query returns and ORDER BY puts them in order. Together they turn a whole table into exactly the list someone needs, such as every score of 70 or more, highest first.
O: Use WHERE with comparison and logical operators to filter records
O: Use LIKE, IN, BETWEEN and IS NULL in conditions
O: Sort results with ORDER BY, ascending and descending, on more than one field
H: WHERE
P: **WHERE** is followed by a condition that is tested on every row; only rows for which it is true are returned. The comparison operators are =, <> (not equal; != is also widely accepted), <, >, <= and >=. Conditions are combined with AND, OR and NOT. AND is applied before OR, so use brackets to make the meaning clear.
X: List the enrolments with a score of 70 or more, highest first: SELECT StudentID, CourseID, Score FROM Enrolment WHERE Score >= 70 ORDER BY Score DESC;
> WHERE Score >= 70 is tested on each of the six rows, with scores 78, 64, 91, 55, 82 and 70.
> 64 and 55 fail the test, so four rows remain. 70 passes, because >= includes equality.
> ORDER BY Score DESC sorts the remaining rows from highest to lowest.
> Result: (2, C1, 91), (3, C3, 82), (1, C1, 78), (4, C2, 70).
K: WHERE keeps only the rows that meet a condition, and ORDER BY sorts the result: ASC (the default) is smallest first, DESC is largest first.
H: More conditions
- **LIKE** matches patterns: % stands for any number of characters and _ for exactly one. WHERE Surname LIKE 'J%' finds Jones. SQLite's LIKE ignores the case of English letters by default; PostgreSQL's is case-sensitive.
- **IN** tests against a list: WHERE CourseID IN ('C1', 'C3').
- **BETWEEN** includes both ends: WHERE Score BETWEEN 60 AND 80 returns 64, 70 and 78.
- **IS NULL**: a missing value is NULL, which is never equal to anything, not even another NULL. WHERE Score = NULL matches nothing; write WHERE Score IS NULL or IS NOT NULL.
H: Sorting on several fields
P: SELECT Surname, YearGroup FROM Student ORDER BY YearGroup DESC, Surname; sorts by year group first and uses surname only to order students within the same year group. Result: Jones 11, Okafor 11, Khan 10, Li 10, Smith 10.
P: To keep only the first few rows, standard SQL ends a query with FETCH FIRST 3 ROWS ONLY; SQLite, MySQL and PostgreSQL accept LIMIT 3. Combined with ORDER BY Score DESC, this gives the top three scores.
!: Writing WHERE YearGroup = 10 OR 11. Each side of OR must be a full condition: WHERE YearGroup = 10 OR YearGroup = 11, or WHERE YearGroup IN (10, 11). SQLite accepts the wrong version but treats 11 on its own as true, so it returns every row.
EV: established | Comparisons with NULL in SQL give the value unknown rather than true or false, so a row with a NULL score fails both = and <> tests.
EV: established | The SQL standard guarantees no order of rows in a result unless the query has an ORDER BY clause.
T: WHERE clause | The part of a query giving the condition rows must meet to be included
T: ORDER BY | The clause that sorts a query's results, ascending (ASC) or descending (DESC)
T: NULL | A marker meaning a value is missing or unknown, tested with IS NULL
SUM: WHERE filters rows with comparisons, AND, OR, NOT, LIKE, IN, BETWEEN and IS NULL.
SUM: ORDER BY sorts on one or more fields; without it the order of rows isn't guaranteed.
SRC: The PostgreSQL Global Development Group, PostgreSQL Documentation, section 7.5 "Sorting rows (ORDER BY)" | standard | 2025 | https://www.postgresql.org/docs/current/queries-order.html
SRC: SQLite documentation, "SQL language expressions" | standard | 2025 | https://www.sqlite.org/lang_expr.html
SRC: AQA, GCSE Computer Science 8525 specification, section 3.7 "Relational databases and structured query language (SQL)" | standard | 2020
Q: What does % stand for in a LIKE pattern? | Any number of characters, including none.
Q: Why does WHERE Score = NULL return no rows? | NULL isn't equal to anything, so the test is never true; use IS NULL.
M1#computing-u10-07-q1@1: Which clause sorts the results of a query? | ORDER BY | WHERE | SORT | GROUP BY | ORDER BY sorts; WHERE filters; SORT isn't an SQL clause; GROUP BY forms groups for aggregates.
M2#computing-u10-07-q2@2: How many rows does SELECT * FROM Enrolment WHERE CourseID = 'C1' AND Score > 60; return for the sample data? | 2 | 3 | 1 | 5 | Computing has scores 78, 91 and 55; only 78 and 91 are over 60.
TF1#computing-u10-07-q3@2: WHERE Score BETWEEN 55 AND 70 leaves out the scores 55 and 70. | false | BETWEEN includes both ends, so 55, 64 and 70 are all returned.
M3#computing-u10-07-q4@3: Which query lists the students who aren't in Year 10, by surname from Z to A? | SELECT * FROM Student WHERE YearGroup <> 10 ORDER BY Surname DESC; | SELECT * FROM Student WHERE YearGroup <> 10 ORDER BY Surname ASC; | SELECT * FROM Student ORDER BY Surname DESC WHERE YearGroup <> 10; | SELECT * FROM Student WHERE YearGroup = 10 ORDER BY Surname DESC; | WHERE must come before ORDER BY, <> means not equal, and DESC sorts Z to A.
SA3#computing-u10-07-q5@2,3: Write a query to list the surname and first name of Year 11 students whose surname contains the letter o, sorted by surname. Give the result for the sample data and explain each clause. | SELECT Surname, FirstName FROM Student WHERE YearGroup = 11 AND Surname LIKE '%o%' ORDER BY Surname; FROM picks the Student table; WHERE keeps rows where both conditions are true: the year group is 11, and the surname has any characters, then o, then any characters. ORDER BY Surname sorts A to Z by default. Year 11 has Jones and Okafor, both containing o, so the result is Jones, Bella then Okafor, Dara. In PostgreSQL LIKE is case-sensitive, so a capital O alone wouldn't match. | Correct SELECT and FROM ; Combines conditions with AND ; Correct LIKE pattern ; ORDER BY surname ; Correct result

## Joining tables
LV: A level · Application
S: A join combines rows from two or more tables by matching key values, so one query can answer questions that span tables, such as which students take which course. Inner joins keep only matching rows; outer joins also keep rows that have no match.
O: Write INNER JOIN queries that match a foreign key to the primary key it refers to
O: Join three tables using table aliases
O: Explain the difference between inner and left outer joins and choose the right one
H: Inner joins
P: FROM Enrolment INNER JOIN Student ON Enrolment.StudentID = Student.StudentID pairs each enrolment with the student whose StudentID matches. Writing the table name before a field (Student.StudentID) is necessary when both tables have a field with that name. JOIN on its own means INNER JOIN.
P: An older style lists the tables with commas and puts the match in WHERE: FROM Student, Enrolment WHERE Student.StudentID = Enrolment.StudentID. Both give the same result, and AQA's GCSE uses this style. Forgetting the condition pairs every row with every other row, a **Cartesian product**: 5 students × 6 enrolments = 30 meaningless rows.
X: List each student's first name with the title of every course they take and their score.
> SELECT s.FirstName, c.Title, e.Score FROM Student AS s JOIN Enrolment AS e ON s.StudentID = e.StudentID JOIN Course AS c ON e.CourseID = c.CourseID ORDER BY s.FirstName, c.Title;
> s, e and c are **aliases**: short names for the tables, defined with AS in FROM.
> The first join matches each enrolment to its student; the second matches it to its course.
> Result: Amir Computing 78; Amir History 64; Bella Computing 91; Chen Art 82; Chen Computing 55; Dara History 70.
> Ella has no enrolments, so no row matches her and an inner join leaves her out.
K: Join tables on a foreign key equal to the primary key it refers to; an inner join returns only rows with a match in both tables.
H: Outer joins
P: A **LEFT JOIN** (left outer join) keeps every row of the left-hand table; where there is no match, the fields from the right-hand table are NULL. SELECT s.FirstName, e.CourseID FROM Student AS s LEFT JOIN Enrolment AS e ON s.StudentID = e.StudentID; returns seven rows: the six enrolments plus Ella with a NULL CourseID. Adding WHERE e.CourseID IS NULL finds the students with no enrolments: just Ella.
- RIGHT JOIN keeps every row of the right-hand table; FULL OUTER JOIN keeps unmatched rows from both. SQLite has supported them only since version 3.39.0 (2022); a RIGHT JOIN can always be rewritten as a LEFT JOIN with the tables swapped.
- A join on the wrong fields, such as s.StudentID = e.Score, still runs but gives meaningless results; always join a foreign key to its primary key.
!: Filtering on the right-hand table in WHERE after a LEFT JOIN, such as WHERE e.Score > 60. Unmatched rows have NULL scores and fail the test, so the query quietly becomes an inner join; put such a condition in the ON clause instead.
EV: established | The join is one of the operators of the relational algebra on which SQL is based; Codd (1970) described combining relations on matching values.
EV: established | The JOIN … ON syntax, including LEFT, RIGHT and FULL OUTER joins, was standardised in SQL-92.
T: Inner join | A join returning only the rows that have a matching row in both tables
T: Left outer join | A join returning every row of the left table, with NULLs where the right table has no match
T: Alias | A short temporary name for a table or column within one query
SUM: Join tables by matching a foreign key to its primary key in an ON clause.
SUM: Inner joins drop unmatched rows; a LEFT JOIN keeps every left-hand row, filling gaps with NULL.
SRC: The PostgreSQL Global Development Group, PostgreSQL Documentation, section 2.6 "Joins between tables" | standard | 2025 | https://www.postgresql.org/docs/current/tutorial-join.html
SRC: SQLite, Release history: version 3.39.0, adding RIGHT and FULL OUTER JOIN | standard | 2022 | https://www.sqlite.org/releaselog/3_39_0.html
SRC: AQA, A-level Computer Science 7517 specification, section 4.10.3 "Structured query language (SQL)" | standard | 2015
Q: What does an inner join return? | Only the rows that have a matching row in both tables.
Q: How can a LEFT JOIN find students with no enrolments? | Add WHERE e.CourseID IS NULL: unmatched students have NULL in every Enrolment field.
M1#computing-u10-08-q1@1: Which condition joins Student and Enrolment correctly? | Student.StudentID = Enrolment.StudentID | Student.StudentID = Enrolment.CourseID | Student.Surname = Enrolment.StudentID | Enrolment.Score = Student.StudentID | The foreign key StudentID in Enrolment must match the primary key StudentID in Student.
M2#computing-u10-08-q2@2: How many rows does SELECT * FROM Student JOIN Enrolment ON Student.StudentID = Enrolment.StudentID; return for the sample data? | 6 | 5 | 7 | 30 | Each of the six enrolments matches one student; Ella has no match, so she adds no row.
TF1#computing-u10-08-q3@2: An inner join between Student and Enrolment includes students with no enrolments. | false | An inner join keeps only matching rows; a LEFT JOIN from Student is needed to include them.
M3#computing-u10-08-q4@3: A teacher wants every student listed, with their courses where they have any. Which join should the query use? | Student LEFT JOIN Enrolment | Student INNER JOIN Enrolment | Enrolment LEFT JOIN Student | Student and Enrolment with no condition | The left table's rows are all kept, so Student must be on the left; with no condition you get a Cartesian product.
SA3#computing-u10-08-q5@2,3: Write a query listing every course title with the first names of the students enrolled, including any course with nobody enrolled. Explain your choice of join and what a course with no students would show. | SELECT c.Title, s.FirstName FROM Course AS c LEFT JOIN Enrolment AS e ON c.CourseID = e.CourseID LEFT JOIN Student AS s ON e.StudentID = s.StudentID ORDER BY c.Title; Course is on the left of a LEFT JOIN, so every course is kept even with no matching enrolment. The second join must also be a LEFT JOIN, or rows with NULL StudentIDs would be dropped. An inner join would leave out a course with no students. Such a course appears once, with NULL as the first name. With the sample data every course has students, giving Art Chen; Computing Amir, Bella and Chen; History Amir and Dara. | Correct LEFT JOIN from Course ; Correct ON conditions ; Second join also outer ; Explains inner join would drop the course ; Says NULL appears for no students

## Aggregate functions and grouping
LV: A level · Application
S: Aggregate functions such as COUNT, SUM and AVG summarise many rows into one value. GROUP BY splits the rows into groups first, so one query can produce a summary for every course or every year group.
O: Use COUNT, SUM, AVG, MIN and MAX to summarise data
O: Group results with GROUP BY and filter the groups with HAVING
O: Explain the difference between WHERE and HAVING and the order in which a query's clauses are applied
H: Aggregate functions
- **COUNT(*)** counts rows; **COUNT(field)** counts only the non-NULL values in that field.
- **SUM(field)** and **AVG(field)** add up and average numeric values, ignoring NULLs.
- **MIN(field)** and **MAX(field)** find the smallest and largest values; they work on text and dates too.
P: SELECT COUNT(*), AVG(Score), MAX(Score) FROM Enrolment; returns a single row: 6, about 73.33 and 91. Beware integer division: in SQLite and PostgreSQL, SUM(Score) / COUNT(*) divides one integer by another and gives 73, not 73.33, whereas AVG gives the decimal.
H: GROUP BY and HAVING
X: For each course with more than one student, find the number of students and the average score.
> SELECT CourseID, COUNT(*) AS Students, AVG(Score) AS Average FROM Enrolment GROUP BY CourseID HAVING COUNT(*) > 1;
> GROUP BY CourseID forms three groups: C1 (78, 91, 55), C2 (64, 70) and C3 (82).
> The aggregates are calculated for each group: C1 gives 3 and about 74.67; C2 gives 2 and 67; C3 gives 1 and 82.
> HAVING COUNT(*) > 1 removes the C3 group.
> Result: (C1, 3, 74.67) and (C2, 2, 67). Joining Course and grouping by its title would show Computing and History instead of the codes.
K: WHERE filters rows before grouping; HAVING filters groups after the aggregates are calculated. Every selected field that isn't inside an aggregate must be listed in GROUP BY.
H: The order a query runs in
P: Clauses are written SELECT, FROM, WHERE, GROUP BY, HAVING, ORDER BY, but are applied logically as FROM (with any joins), WHERE, GROUP BY, HAVING, SELECT and finally ORDER BY. That is why an aggregate can't appear in WHERE: when WHERE runs, the groups don't exist yet.
- SELECT CourseID, Score FROM Enrolment GROUP BY CourseID; is an error in standard SQL and PostgreSQL, because one course has several scores; SQLite accepts it and shows the score from an arbitrary row.
- Joins and grouping combine: SELECT c.Title, AVG(e.Score) FROM Course AS c JOIN Enrolment AS e ON c.CourseID = e.CourseID GROUP BY c.CourseID, c.Title; gives each course's average under its title.
!: Using an aggregate in WHERE, as in WHERE AVG(Score) > 70. The averages aren't known when WHERE is applied; use HAVING AVG(Score) > 70.
EV: established | Aggregate functions other than COUNT(*) ignore NULL values, so AVG divides by the number of non-NULL values, not by the number of rows.
EV: established | Standard SQL requires every non-aggregated column in the select list of a grouped query to appear in GROUP BY (or depend on it); SQLite relaxes this rule.
T: Aggregate function | A function that combines the values from many rows into one result, such as COUNT or AVG
T: GROUP BY | A clause that groups rows with equal values so aggregates are calculated for each group
T: HAVING | A clause that filters groups using a condition on aggregate values
SUM: COUNT, SUM, AVG, MIN and MAX summarise many rows; GROUP BY gives one summary row per group.
SUM: WHERE filters rows before grouping and HAVING filters groups afterwards.
SRC: SQLite documentation, "Built-in aggregate functions" | standard | 2025 | https://www.sqlite.org/lang_aggfunc.html
SRC: The PostgreSQL Global Development Group, PostgreSQL Documentation, section 2.7 "Aggregate functions" | standard | 2025 | https://www.postgresql.org/docs/current/tutorial-agg.html
SRC: OCR, A Level Computer Science H446 specification, section 1.3.2 "Databases" | standard | 2015
Q: What is the difference between WHERE and HAVING? | WHERE filters individual rows before grouping; HAVING filters groups after aggregates are calculated.
Q: How does COUNT(Score) differ from COUNT(*)? | COUNT(Score) ignores rows where Score is NULL; COUNT(*) counts every row.
Q: In which logical order are FROM, WHERE, GROUP BY, HAVING, SELECT and ORDER BY applied? | In exactly that order: FROM, WHERE, GROUP BY, HAVING, SELECT, ORDER BY.
M1#computing-u10-09-q1@1: What does SELECT MAX(Score) FROM Enrolment; return for the sample data? | 91 | 82 | 440 | 6 | MAX gives the largest score, 91; 440 is the SUM and 6 the COUNT.
M2#computing-u10-09-q2@2: How many rows does SELECT CourseID, COUNT(*) FROM Enrolment GROUP BY CourseID; return for the sample data? | 3 | 6 | 1 | 2 | There is one row per group, and the enrolments use three courses: C1, C2 and C3.
TF1#computing-u10-09-q3@2: COUNT(Score) and COUNT(*) always give the same answer. | false | COUNT(Score) skips rows where Score is NULL, such as an enrolment with no score yet.
M3#computing-u10-09-q4@3: Which query lists the courses whose average score is above 70? | SELECT CourseID FROM Enrolment GROUP BY CourseID HAVING AVG(Score) > 70; | SELECT CourseID FROM Enrolment WHERE AVG(Score) > 70 GROUP BY CourseID; | SELECT CourseID FROM Enrolment WHERE Score > 70 GROUP BY CourseID; | SELECT CourseID FROM Enrolment GROUP BY Score HAVING AVG(Score) > 70; | A condition on an aggregate belongs in HAVING; WHERE Score > 70 filters single scores, not averages.
SA3#computing-u10-09-q5@2,3: Write a query giving, for each year group, the number of enrolments and the highest score. Give its result for the sample data and explain why WHERE couldn't be used to show only year groups whose highest score is over 85. | SELECT s.YearGroup, COUNT(*) AS Enrolments, MAX(e.Score) AS Highest FROM Student AS s JOIN Enrolment AS e ON s.StudentID = e.StudentID GROUP BY s.YearGroup; The join attaches each enrolment to its student's year group, and GROUP BY makes one group per year group. Year 10 has Amir (78, 64) and Chen (55, 82): 4 enrolments, highest 82. Year 11 has Bella (91) and Dara (70): 2 enrolments, highest 91. WHERE is applied to individual rows before grouping, when MAX hasn't been calculated, so the condition must be HAVING MAX(e.Score) > 85, which would leave only Year 11. | Joins Student and Enrolment ; Groups by year group ; Uses COUNT and MAX ; Correct results ; Explains WHERE runs before grouping and uses HAVING

## INSERT, UPDATE and DELETE
LV: GCSE · Application
S: SQL changes data with three statements: INSERT adds new records, UPDATE changes existing ones and DELETE removes them. UPDATE and DELETE act on every row their WHERE clause matches, so the condition has to be exactly right.
O: Add records with INSERT INTO … VALUES
O: Change and remove records with UPDATE … SET and DELETE FROM, using WHERE
O: Predict the effect of a data-changing statement, including what happens without WHERE
H: INSERT
P: INSERT INTO Student (StudentID, FirstName, Surname, YearGroup) VALUES (6, 'Femi', 'Adeyemi', 10); adds one record. The values must be in the same order as the listed fields. Listing the fields is good practice: the statement still works if the table's columns are reordered, and any field left out gets its default value or NULL. Several rows can be added in one statement by separating their bracketed values with commas.
P: The DBMS checks every insert against the table's rules. Adding another student with StudentID 3 is rejected, because a primary key value must be unique.
H: UPDATE and DELETE
P: **UPDATE** table **SET** field = value **WHERE** condition changes the matching rows. **DELETE FROM** table **WHERE** condition removes them. With no WHERE clause, every row in the table is affected.
X: Ella enrols on Art, Chen's Computing score is corrected and Dara drops History.
> INSERT INTO Enrolment (StudentID, CourseID, Score) VALUES (5, 'C3', NULL); adds Ella's enrolment with no score yet.
> UPDATE Enrolment SET Score = 59 WHERE StudentID = 3 AND CourseID = 'C1'; changes one row: Chen's Computing score goes from 55 to 59.
> DELETE FROM Enrolment WHERE StudentID = 4 AND CourseID = 'C2'; removes Dara's History enrolment.
> Enrolment still has six rows: one added and one removed. Using the whole composite key in each WHERE clause guarantees exactly one row is affected.
K: INSERT adds rows; UPDATE … SET … WHERE changes the matching rows; DELETE FROM … WHERE removes the matching rows. Without WHERE, UPDATE and DELETE affect every row.
H: Changing data safely
- An update can use the old value: UPDATE Enrolment SET Score = Score + 2 WHERE CourseID = 'C2'; turns the History scores 64 and 70 into 66 and 72.
- DELETE FROM Enrolment; with no WHERE empties the table, but the empty table still exists; DROP TABLE removes the table itself (Lesson 11).
- Before an UPDATE or DELETE, run a SELECT with the same WHERE clause to see which rows will be affected.
- Group related changes in a transaction so they can be undone together if something goes wrong (Lesson 12).
!: Leaving out WHERE in an UPDATE. UPDATE Student SET YearGroup = 11; moves every student into Year 11, not just the one intended, and there is no undo outside a transaction.
EV: established | UPDATE and DELETE apply to every row that satisfies the WHERE condition, or to all rows when the condition is omitted.
EV: established | The DBMS checks constraints such as primary keys on every INSERT and UPDATE, rejecting statements that would break them.
T: INSERT | The SQL statement that adds new records to a table
T: UPDATE | The SQL statement that changes values in the existing records that match a condition
T: DELETE | The SQL statement that removes the records that match a condition
SUM: INSERT INTO … VALUES adds records, listing fields and values in the same order.
SUM: UPDATE … SET and DELETE FROM change or remove every row matching WHERE; leaving out WHERE affects the whole table.
SRC: SQLite documentation, "INSERT" | standard | 2025 | https://www.sqlite.org/lang_insert.html
SRC: SQLite documentation, "UPDATE" | standard | 2025 | https://www.sqlite.org/lang_update.html
SRC: AQA, GCSE Computer Science 8525 specification, section 3.7 "Relational databases and structured query language (SQL)" | standard | 2020
Q: What happens if an UPDATE statement has no WHERE clause? | Every row in the table is changed.
Q: How can you check which rows a DELETE will remove before running it? | Run a SELECT with the same WHERE clause first.
M1#computing-u10-10-q1@1: Which SQL statement removes records from a table but keeps the table? | DELETE | DROP | REMOVE | UPDATE | DELETE removes rows; DROP TABLE removes the whole table; REMOVE isn't an SQL statement.
M2#computing-u10-10-q2@2: UPDATE Enrolment SET Score = Score - 10 WHERE Score > 80; is run on the sample data. What are now the two highest scores? | 81 and 78 | 91 and 82 | 81 and 72 | 78 and 72 | Only 91 and 82 are over 80; they become 81 and 72, so the top two are 81 and 78.
TF1#computing-u10-10-q3@1: DELETE FROM Enrolment; deletes the Enrolment table itself. | false | It removes every row but leaves the empty table; DROP TABLE would remove the table.
M3#computing-u10-10-q4@3: INSERT INTO Enrolment VALUES (2, 'C1', 85); is run on the sample data. What happens? | It is rejected, as the key (2, C1) already exists | Bella's Computing score changes from 91 to 85 | A second Bella Computing row is added | It is rejected, as no field names are listed | (StudentID, CourseID) is the primary key and Bella is already on C1; INSERT never overwrites.
SA3#computing-u10-10-q5@2,3: Write SQL to add a new course C4, Music, taught by Mr Ortiz; enrol Ella (StudentID 5) on it with no score; then record her score of 67. Explain why the WHERE clause in the last statement matters. | INSERT INTO Course (CourseID, Title, Teacher) VALUES ('C4', 'Music', 'Mr Ortiz'); then INSERT INTO Enrolment (StudentID, CourseID, Score) VALUES (5, 'C4', NULL); then UPDATE Enrolment SET Score = 67 WHERE StudentID = 5 AND CourseID = 'C4'; The course is inserted first, because the enrolment refers to it. The WHERE clause limits the update to the single row with that composite key; without it, every enrolment's score would become 67, and using only StudentID = 5 would change all of Ella's enrolments. | Correct INSERT for Course ; Correct INSERT for Enrolment with NULL ; Correct UPDATE with SET ; WHERE uses both key fields ; Explains effect of missing or loose WHERE

## Creating tables
LV: A level · Application
S: CREATE TABLE defines a new table: its fields, their data types and the constraints the DBMS must enforce, such as keys and NOT NULL. A careful definition stops bad data getting into the database at all.
O: Write CREATE TABLE statements with suitable data types
O: Define primary keys, foreign keys and other constraints: NOT NULL, UNIQUE, CHECK and DEFAULT
O: Explain how SQLite's handling of types differs from standard SQL, and use ALTER TABLE and DROP TABLE
H: Data types
- **INTEGER** for whole numbers; **DECIMAL(p, s)** or NUMERIC for exact decimals such as money (DECIMAL(6, 2) holds up to 9999.99); **REAL** or FLOAT for approximate decimals such as measurements.
- **CHAR(n)** for fixed-length text and **VARCHAR(n)** for text of up to n characters.
- **DATE**, **TIME** and **TIMESTAMP** for dates and times; **BOOLEAN** for true or false.
P: SQLite is unusual. It uses **type affinity**: a column's declared type is a preference rather than a rule, so by default it will store the text 'ten' in an INTEGER column, and VARCHAR(20) doesn't limit the length. It has no separate DATE or BOOLEAN types: dates are stored as text such as '2026-12-09' or as numbers, and booleans as 0 and 1. Since version 3.37.0 (2021), a table declared STRICT does enforce its types. PostgreSQL enforces types and lengths in every table.
X: Write the CREATE TABLE statements for Course and Enrolment.
> CREATE TABLE Course (CourseID VARCHAR(4) PRIMARY KEY, Title VARCHAR(40) NOT NULL, Teacher VARCHAR(40));
> CREATE TABLE Enrolment (StudentID INTEGER NOT NULL, CourseID VARCHAR(4) NOT NULL, Score INTEGER CHECK (Score BETWEEN 0 AND 100), PRIMARY KEY (StudentID, CourseID), FOREIGN KEY (StudentID) REFERENCES Student(StudentID), FOREIGN KEY (CourseID) REFERENCES Course(CourseID));
> A single-field key can be marked PRIMARY KEY beside the field, but a composite key needs a separate table constraint listing both fields.
> Score may be NULL (no score yet); when a score is given, the CHECK constraint allows only 0 to 100, so inserting 105 is rejected.
> Student and Course are created before Enrolment: in most DBMSs, including PostgreSQL, a foreign key must refer to a table that already exists.
K: CREATE TABLE gives each field a data type and constraints; from then on the DBMS rejects any INSERT or UPDATE that would break a constraint.
H: Constraints and changes
- **NOT NULL**: a value must be supplied. **UNIQUE**: no two rows may share a value, as for an Email field that isn't the key.
- **DEFAULT**: the value used when none is given, as in YearGroup INTEGER DEFAULT 7.
- **CHECK**: a condition that every row must satisfy.
- ALTER TABLE Student ADD COLUMN Email VARCHAR(80); adds a field to an existing table, with NULL in existing rows.
- DROP TABLE Course; deletes the table, its definition and all its data.
- In SQLite, a column declared INTEGER PRIMARY KEY becomes the table's row id and is filled in automatically when no value is given; PostgreSQL uses GENERATED ALWAYS AS IDENTITY for the same purpose.
!: Storing numbers that aren't quantities, such as phone numbers, as INTEGER. The leading zero is lost (07700 900123 becomes 7700900123) and nobody does arithmetic on phone numbers; store them as text.
EV: established | SQLite's documentation describes its dynamic typing and type affinity, and the STRICT tables added in version 3.37.0 that enforce declared types.
EV: established | Constraints declared in a table definition are enforced by the DBMS for every program and user, unlike checks written into a single application.
T: Data definition language | The part of SQL that defines structures, such as CREATE TABLE, ALTER TABLE and DROP TABLE
T: Constraint | A rule in a table definition that the DBMS enforces on the data, such as NOT NULL or CHECK
T: Type affinity | SQLite's approach in which a column's declared type is a preferred type rather than a strict rule
SUM: CREATE TABLE names each field with a data type and constraints such as PRIMARY KEY, NOT NULL, UNIQUE, CHECK and FOREIGN KEY.
SUM: SQLite treats types as preferences unless a table is STRICT; ALTER TABLE changes a table and DROP TABLE removes it.
SRC: SQLite documentation, "Datatypes in SQLite" | standard | 2025 | https://www.sqlite.org/datatype3.html
SRC: SQLite documentation, "CREATE TABLE" | standard | 2025 | https://www.sqlite.org/lang_createtable.html
SRC: AQA, A-level Computer Science 7517 specification, section 4.10.3 "Structured query language (SQL)" | standard | 2015
Q: Which constraint makes sure a field always has a value? | NOT NULL.
Q: Why should a price be stored as DECIMAL rather than FLOAT? | DECIMAL stores exact decimal values; FLOAT is binary and rounds values such as 0.1.
Q: How is a composite primary key declared? | As a table constraint listing the fields, such as PRIMARY KEY (StudentID, CourseID).
M1#computing-u10-11-q1@1: Which constraint stops a field from being left empty? | NOT NULL | UNIQUE | DEFAULT | CHECK | NOT NULL requires a value; UNIQUE only stops repeats, and DEFAULT supplies a value when none is given.
M2#computing-u10-11-q2@2: Which data type best stores a price such as 12.99 exactly? | DECIMAL(6, 2) | FLOAT | INTEGER | VARCHAR(2) | DECIMAL is exact with two places after the point; FLOAT is binary and can round, and INTEGER drops the pence.
TF1#computing-u10-11-q3@3: In SQLite, declaring a column VARCHAR(10) in an ordinary table stops longer text being stored in it. | false | SQLite ignores the length; only a STRICT table, or a CHECK on length, would enforce a limit.
M3#computing-u10-11-q4@3: Which definition makes (MemberID, BookID) the primary key of a Loan table? | A table constraint: PRIMARY KEY (MemberID, BookID) | PRIMARY KEY written beside both MemberID and BookID | UNIQUE beside MemberID and NOT NULL beside BookID | FOREIGN KEY (MemberID, BookID) REFERENCES Loan | A table has one primary key, so marking two fields separately is an error; the pair must be declared together.
SA3#computing-u10-11-q5@2,3: Write a CREATE TABLE statement for Student(StudentID, FirstName, Surname, YearGroup, Email) and justify your data types and constraints. | CREATE TABLE Student (StudentID INTEGER PRIMARY KEY, FirstName VARCHAR(30) NOT NULL, Surname VARCHAR(30) NOT NULL, YearGroup INTEGER NOT NULL CHECK (YearGroup BETWEEN 7 AND 13), Email VARCHAR(80) UNIQUE); StudentID is an integer surrogate key, so it is unique and never null. Names are variable-length text and required. YearGroup is a whole number, and the CHECK constraint rejects impossible values such as 31. Email is optional but must not be shared by two students, so it is UNIQUE. In SQLite these types are preferences unless the table is STRICT, but NOT NULL, UNIQUE, CHECK and the key are still enforced. | Correct CREATE TABLE syntax ; Primary key on StudentID ; Suitable types justified ; NOT NULL or CHECK justified ; UNIQUE on Email justified

## Transactions and ACID
LV: A level · Evaluation
S: A transaction is a group of database operations that must succeed or fail as a whole. The ACID properties (atomicity, consistency, isolation and durability) describe what a DBMS guarantees so that data stays correct despite crashes and many users working at once.
O: Explain what a transaction is and use BEGIN, COMMIT and ROLLBACK
O: Describe the four ACID properties
O: Evaluate how record locking, serialisation and logging protect data when many users access it at once
H: Transactions
P: Moving Dara from History to Art takes two statements: delete one enrolment and insert another. If the system crashed between them, Dara would be on no course at all. Grouping them in a **transaction** makes them a single unit of work.
X: Move Dara (StudentID 4) from History to Art as one transaction.
> BEGIN TRANSACTION; starts the transaction. Standard SQL writes START TRANSACTION; PostgreSQL and SQLite accept BEGIN.
> DELETE FROM Enrolment WHERE StudentID = 4 AND CourseID = 'C2';
> INSERT INTO Enrolment (StudentID, CourseID, Score) VALUES (4, 'C3', NULL);
> COMMIT; makes both changes permanent together. If either statement fails, ROLLBACK; undoes everything since BEGIN, and Dara stays on History.
K: A transaction is all or nothing: COMMIT makes all of its changes permanent together, ROLLBACK undoes all of them, and other users never see it half finished.
H: The ACID properties
- **Atomicity**: all of a transaction takes effect, or none of it does.
- **Consistency**: a transaction takes the database from one valid state to another, never breaking its constraints and keys.
- **Isolation**: transactions running at the same time don't interfere; the result is as if they had run one after another.
- **Durability**: once committed, changes survive crashes and power cuts, because they have been written to non-volatile storage, usually to a log first.
H: Many users at once
P: Without isolation, two users can cause a **lost update**. Two teachers both read Amir's score of 78; one adds 5 and saves 83; the other adds 2 and saves 80, overwriting the first change. **Record locking** prevents this: a transaction updating a record locks it, and other transactions must wait until it commits or rolls back.
- Locks can cause **deadlock**: two transactions each wait for a record the other has locked. The DBMS detects this and rolls one back so the other can finish.
- **Serialisation** means scheduling concurrent transactions so the outcome equals running them one at a time; locking and **timestamp ordering** (older transactions take priority on conflicting records) both achieve it.
- SQLite allows only one writer at a time by locking the whole database file; server systems such as PostgreSQL lock individual rows and use multiversion concurrency control so readers don't wait for writers.
!: Thinking consistency means the data is true in the real world. It means the database's own rules are kept; a transaction can still store a wrong score that is within the allowed range.
EV: established | Haerder and Reuter (1983) introduced the term ACID for the properties of reliable transactions, building on Gray's work on the transaction concept.
EV: established | DBMSs achieve durability and atomicity with logging: changes are recorded in a log on non-volatile storage before being applied, so they can be redone or undone after a crash.
T: Transaction | A group of database operations treated as a single unit that either completes fully or not at all
T: Atomicity | The property that a transaction takes effect completely or not at all
T: Durability | The property that committed changes survive crashes and power failures
T: Record locking | Preventing other transactions from changing a record while one transaction is using it
SUM: BEGIN starts a transaction, COMMIT makes its changes permanent together and ROLLBACK undoes them all.
SUM: ACID: atomicity, consistency, isolation and durability; locking and serialisation prevent lost updates between concurrent users.
SRC: Haerder T. and Reuter A., "Principles of transaction-oriented database recovery", ACM Computing Surveys 15(4), 287–317 | primary | 1983 | https://doi.org/10.1145/289.291
SRC: SQLite documentation, "Transaction" | standard | 2025 | https://www.sqlite.org/lang_transaction.html
SRC: OCR, A Level Computer Science H446 specification, section 1.3.2 "Databases" | standard | 2015
Q: What does ROLLBACK do? | Undoes every change made since the transaction began.
Q: What is a lost update? | When two users read the same value and one user's saved change overwrites the other's.
M1#computing-u10-12-q1@1: Which ACID property means a transaction is completed fully or not at all? | Atomicity | Durability | Isolation | Consistency | Atomic means indivisible: either every change in the transaction happens or none does.
M2#computing-u10-12-q2@2: A transaction runs BEGIN, an UPDATE, then an INSERT that breaks a constraint, then ROLLBACK. What remains in the database? | Neither change: it is as it was before BEGIN | Only the UPDATE, as it ran before the error | Only the INSERT, saved without its constraint | Both changes, as each statement ran separately | ROLLBACK undoes every change since BEGIN, including the UPDATE that succeeded.
TF1#computing-u10-12-q3@2: Durability means that committed changes survive a power failure. | true | Committed changes are on non-volatile storage, usually via a log, so they can be recovered after a crash.
M3#computing-u10-12-q4@3: Two booking clerks both read that seat 14 is free, then both book it. Which mechanism would prevent this? | Locking the seat's record until the first booking commits | Normalising the bookings table to third normal form | Adding a CHECK constraint on the seat number's range | Taking a nightly backup of the bookings database | This is a lost update; a lock makes the second clerk wait and then see that the seat is taken.
SA3#computing-u10-12-q5@2,3: A bank transfers £100 from one account to another while thousands of other customers use the system. Evaluate how a DBMS keeps the data correct, referring to ACID and locking. | The transfer is one transaction: subtract £100 from one account and add it to the other, then COMMIT. Atomicity means that if anything fails after the subtraction, ROLLBACK removes it, so money is never lost or created. Consistency means constraints, such as no balance below the overdraft limit, are checked, and a transaction breaking them is rejected. Isolation, achieved by locking the two account records (or by timestamp ordering), stops another transaction reading or changing them half way and prevents lost updates. Durability means a committed transfer survives a crash, because it was written to a log on disk first. Locking costs some speed, as transactions may wait or deadlock and be retried, but for money correctness matters more than throughput. | Identifies the transfer as one transaction ; Explains atomicity with rollback ; Explains consistency or isolation ; Explains locking and lost updates ; Explains durability and weighs the cost

## Referential integrity
LV: A level · Application
S: Referential integrity means every foreign key value refers to a record that really exists. The DBMS enforces it with foreign key constraints, and the designer decides what happens to linked records when the record they refer to is deleted or its key changes.
O: Define referential integrity and explain how orphan records arise
O: Use FOREIGN KEY constraints with ON DELETE and ON UPDATE actions
O: Choose suitable referential actions (RESTRICT, CASCADE, SET NULL) for a scenario
H: Orphan records
P: If Chen (StudentID 3) is deleted from Student, his two Enrolment rows still say StudentID 3, but that student no longer exists. They are **orphan records**: they can't be joined to a student, and they make counts and averages wrong. Inserting an enrolment for StudentID 9, who doesn't exist, creates an orphan from the start.
P: A foreign key constraint makes the DBMS check both directions: every insert or update in Enrolment must use a StudentID that exists in Student, and no change to Student may leave enrolments pointing at nothing.
H: Referential actions
- **NO ACTION** or **RESTRICT** (the default): the delete or key change is refused while referencing rows exist.
- **CASCADE**: the change is passed on. Deleting a student deletes their enrolments; changing a key changes it in the referencing rows.
- **SET NULL**: the foreign key in the referencing rows becomes NULL, which needs the column to allow NULL.
- **SET DEFAULT**: the foreign key becomes the column's default value.
X: Decide what should happen to enrolments when a student or a course is deleted, then test the design.
> FOREIGN KEY (StudentID) REFERENCES Student(StudentID) ON DELETE CASCADE: an enrolment means nothing without its student, so it is removed with them.
> FOREIGN KEY (CourseID) REFERENCES Course(CourseID) ON DELETE RESTRICT: a course with students on it shouldn't vanish by accident; its enrolments must be dealt with first.
> DELETE FROM Student WHERE StudentID = 3; removes Chen and, by cascade, his two enrolments, leaving four rows in Enrolment.
> DELETE FROM Course WHERE CourseID = 'C2'; is refused, because Amir and Dara are enrolled on History.
K: Referential integrity means no foreign key points at a missing record; ON DELETE and ON UPDATE actions decide whether a change is refused, passed on (cascaded) or turns the references into NULL.
H: Enforcement in practice
P: SQLite reads foreign key constraints but, for compatibility with old databases, doesn't enforce them unless each connection first runs PRAGMA foreign_keys = ON; PostgreSQL, SQL Server and MySQL's InnoDB engine enforce them by default. A program can check before changing data, but a constraint in the database protects the data from every program and every user.
- Primary keys give **entity integrity** (every row can be identified); foreign keys give **referential integrity**; data types and CHECK constraints give **domain integrity**.
- CASCADE is convenient but powerful: one DELETE can silently remove many rows across several tables.
- Many systems avoid deleting at all, marking records as inactive instead, which keeps history and references intact.
!: Assuming SQLite enforces foreign keys by default. Without the PRAGMA, it will happily insert an enrolment for a student who doesn't exist.
EV: established | SQLite's documentation states that foreign key enforcement is off by default and must be enabled for each database connection.
EV: established | Referential integrity, with entity integrity, is one of the integrity rules of the relational model described by Codd and Date.
T: Referential integrity | The rule that every foreign key value must match an existing primary key value in the referenced table
T: Orphan record | A record whose foreign key refers to a record that doesn't exist
T: Cascade | A referential action that passes a delete or key change on to the records that refer to it
SUM: Referential integrity means every foreign key matches an existing record, so there are no orphans.
SUM: ON DELETE and ON UPDATE choose RESTRICT, CASCADE or SET NULL; SQLite enforces foreign keys only after PRAGMA foreign_keys = ON.
SRC: SQLite documentation, "SQLite Foreign Key Support" | standard | 2025 | https://www.sqlite.org/foreignkeys.html
SRC: The PostgreSQL Global Development Group, PostgreSQL Documentation, section 5.5.5 "Foreign keys" | standard | 2025 | https://www.postgresql.org/docs/current/ddl-constraints.html
SRC: OCR, A Level Computer Science H446 specification, section 1.3.2 "Databases" | standard | 2015
Q: What is an orphan record? | A record whose foreign key points to a record that doesn't exist.
Q: What does ON DELETE CASCADE do? | Deleting a referenced record also deletes every record that refers to it.
M1#computing-u10-13-q1@1: What is an orphan record? | A record whose foreign key refers to a record that doesn't exist | A record that has no value in its primary key field | A record that no query has ever read since it was added | A record stored in a table that holds no other records | Orphans break referential integrity: their link leads nowhere.
M2#computing-u10-13-q2@2: Enrolment's StudentID has ON DELETE CASCADE. Amir (StudentID 1) is deleted. What happens to his enrolments? | They are deleted along with him | The delete is refused, as he has enrolments | They stay, with StudentID set to NULL | They stay, still showing StudentID 1 | CASCADE passes the delete on, so both of Amir's enrolments are removed; refusing is RESTRICT.
TF1#computing-u10-13-q3@3: In SQLite, a FOREIGN KEY clause in CREATE TABLE is enforced automatically, with no further setting. | false | Enforcement is off by default; each connection must run PRAGMA foreign_keys = ON.
M3#computing-u10-13-q4@3: A shop must keep its orders for six years for tax purposes, even after a customer closes their account. Which ON DELETE action suits the order table's CustomerID foreign key? | RESTRICT, so customers with orders can't be deleted | CASCADE, so a customer's orders go with them | SET NULL on a CustomerID column that is NOT NULL | No foreign key, so any customer can be deleted | RESTRICT protects the orders; the account can be marked closed instead of deleted. CASCADE would destroy tax records.
SA3#computing-u10-13-q5@2,3: Explain referential integrity using the school database, and evaluate using CASCADE or RESTRICT for deletions from Course. | Referential integrity means every CourseID in Enrolment matches a CourseID in Course, and every StudentID matches a student, so no enrolment is an orphan pointing at a course that doesn't exist. A FOREIGN KEY constraint makes the DBMS refuse an enrolment for an unknown course and decide what happens when a course is deleted. With CASCADE, deleting a course automatically deletes its enrolments: convenient, and no orphans, but one mistaken delete could wipe out many students' records and scores. With RESTRICT, a course can't be deleted while students are enrolled: safer, but staff must first move or remove the enrolments. As enrolments hold valuable results, RESTRICT, perhaps with courses marked inactive instead of deleted, is the better choice here. | Defines referential integrity ; Applies it to Enrolment and Course ; Explains CASCADE and its risk ; Explains RESTRICT and its cost ; Justified recommendation

## Big data
LV: A level · Evaluation
S: Big data describes data sets too large, arriving too fast or too varied to store and analyse on a single conventional database server. It needs distributed storage and processing, and raises serious questions about privacy and the reliability of conclusions drawn from it.
O: Describe the characteristics of big data: volume, velocity and variety
O: Explain why big data needs distributed processing, and outline MapReduce and the role of functional programming
O: Evaluate the benefits, limitations and ethical issues of collecting and analysing big data
H: The three Vs
- **Volume**: too much data to fit on one server, often terabytes to petabytes.
- **Velocity**: data arrives continuously and fast, and may need analysing in real time: card payments, sensor readings, social media posts.
- **Variety**: structured, semi-structured (JSON, XML) and unstructured data (text, images, video) mixed together, so much of it doesn't fit neat rows and columns.
P: Some definitions add **veracity** (how trustworthy the data is) and **value**. AQA's specification describes big data as data that won't fit the usual containers, and highlights that its lack of structure makes it hard to analyse with conventional tools.
H: Processing big data
P: A relational database on one server struggles: its fixed schema expects structured data, and there is a limit to how far one machine can be upgraded. Big data systems **scale out** across clusters of many ordinary machines. The data is split between the machines, and the processing is sent to where the data is rather than moving the data.
P: **MapReduce**, described by Google in 2004, is one model for this. A map function runs on every machine at once, turning each piece of data into key–value pairs; the pairs are grouped by key; then a reduce function combines each group. Apache Hadoop and Spark implement the idea. **Functional programming** suits it: functions with no side effects that don't change shared data can run on any machine, in any order, and be re-run safely if a machine fails.
X: Count how often each word appears in billions of web pages using MapReduce.
> Split: the pages are divided among 1,000 machines.
> Map: each machine outputs the pair (word, 1) for every word in its pages, such as ("data", 1), ("the", 1), ("data", 1).
> Shuffle: all pairs with the same word are sent to the same machine.
> Reduce: each machine adds up the values for each of its words, giving ("data", 2) and so on.
> Each map works independently, so doubling the machines roughly halves the time. On a small data set this is just SELECT Word, COUNT(*) FROM Words GROUP BY Word.
K: Big data is characterised by volume, velocity and variety; it is processed by spreading the data and the computation across many machines, using models such as MapReduce in which side-effect-free functions run in parallel.
H: Uses and issues
- **Uses**: detecting card fraud as payments happen, recommendations, traffic and weather forecasting, genomics and public health.
- **NoSQL** stores (key–value, document and graph databases) relax the fixed schema and spread data across many servers, often accepting weaker consistency than ACID for speed and availability.
- **Correlation isn't causation**: patterns in huge data sets can be coincidences, and biased data produces biased models.
- **Privacy**: combining data sets can re-identify people who were meant to be anonymous. The UK GDPR requires a lawful basis for processing, data minimisation and use only for the stated purpose.
!: Assuming more data always gives better answers. Data that is biased, inaccurate or unrepresentative gives confidently wrong results on a larger scale; veracity matters as much as volume.
EV: established | Laney (2001) described data management challenges in terms of volume, velocity and variety, which became the standard "three Vs" of big data.
EV: established | Dean and Ghemawat described MapReduce, which runs map and reduce functions in parallel across clusters of commodity machines and handles machine failures by re-running tasks.
T: Big data | Data too large, fast-arriving or varied to store and analyse with a single conventional database server
T: MapReduce | A model for processing data in parallel across a cluster with map, shuffle and reduce stages
T: Scaling out | Adding more machines to share a workload, rather than upgrading one machine
SUM: Big data is defined by volume, velocity and variety, and often lacks the structure relational databases expect.
SUM: It is processed across clusters with models such as MapReduce, where side-effect-free functions run in parallel; privacy and bias limit what it can safely show.
SRC: Dean J. and Ghemawat S., "MapReduce: simplified data processing on large clusters", Communications of the ACM 51(1), 107–113 | primary | 2008 | https://doi.org/10.1145/1327452.1327492
SRC: Laney D., "3D data management: controlling data volume, velocity and variety", META Group application delivery strategies, file 949 | primary | 2001
SRC: AQA, A-level Computer Science 7517 specification, section 4.11 "Big Data" | standard | 2015
SRC: Information Commissioner's Office, Guide to the UK GDPR: the data protection principles | guidance | 2024
Q: What are the three Vs of big data? | Volume, velocity and variety.
Q: Why does functional programming suit distributed processing? | Its functions have no side effects and don't change shared data, so they can run in parallel in any order.
M1#computing-u10-14-q1@1: Which of the three Vs describes data arriving continuously and quickly? | Velocity | Volume | Variety | Validity | Velocity is the speed at which data arrives and must be processed; validity isn't one of the three Vs.
M2#computing-u10-14-q2@2: Why is functional programming well suited to processing big data on a cluster? | Its functions have no side effects, so they can run in parallel in any order | Its programs always use less memory than procedural programs do | It stores every value in relational tables with a fixed schema | It needs no network, so machines never wait for one another | Pure functions on immutable data give the same result wherever and whenever they run.
TF1#computing-u10-14-q3@2: Big data always consists of structured data in rows and columns. | false | Variety means much of it is semi-structured or unstructured, such as text, images and video.
M3#computing-u10-14-q4@3: A city records video from 2,000 traffic cameras, 24 hours a day, to adjust traffic lights within seconds. Which features make this big data? | Large volume, high velocity and unstructured variety | Small volume, held in a strict relational schema | High velocity only, as each video file is small | Variety only, as each camera uses its own format | Continuous video from 2,000 cameras is huge, arrives constantly, must be acted on fast and is unstructured.
SA3#computing-u10-14-q5@2,3: A supermarket analyses data from millions of loyalty card transactions. Evaluate its use of big data. | The data is big data: millions of transactions a day (volume), arriving continuously from tills and online orders (velocity), mixed with app clicks and reviews (variety), so it is processed across a cluster rather than on one database server. Benefits: the supermarket can predict demand and cut waste, personalise offers, and spot fraud. Limitations: patterns may be correlation rather than causation, and data skewed towards loyalty card holders may misrepresent other shoppers. Ethical and legal issues: purchases reveal health, religion or pregnancy, so profiling can be intrusive; under the UK GDPR the supermarket needs a lawful basis, must be transparent and should collect only what it needs. Used openly and with safeguards it is valuable, but customers' trust depends on proportionate use. | Links the case to the three Vs ; Gives benefits ; Gives analytical limitations ; Discusses privacy and law ; Reaches a balanced judgement
`;
