# GCSE Computer Science: weak proposals reviewed (30 Dec 2026)

Review of the 160 statements whose only proposals are weak-confidence, read against AQA's published PDF text (local only; paraphrased here). The 20 rows below were confirmed by the owner on 30 Dec 2026 and recorded as audited provisional partial links.

**Overall finding:** most weak proposals are not worth recording. Many statements are fragments of wrapped lines ("subtraction", "boundary.", "applications"), and many proposed lessons are the wrong topic (networking layers against "Abstraction", operating systems against "What is computer science?", A level lessons against GCSE points). 142 of the 160 point at GCSE-level lessons; 18 at A level lessons, which can't be used.

## Recommended (self-contained point, a GCSE lesson teaches it)

| Statement | Paraphrase | Lesson | Why |
|---|---|---|---|
| 3.2.2.c | variable declaration | u02-02 Variables and assignment | objective: what a variable is |
| 3.2.2.e | constant declaration | u02-02 | objective: use constants |
| 3.2.2.f | assignment | u02-02 | objective: how assignment works |
| 3.2.2.h | iteration | u02-08 Definite iteration | for loops; while loops are u02-09 |
| 3.2.2.l | subroutine (procedure or function) | u02-12 Defining and calling functions | procedures and functions |
| 3.2.3.b, d, e | addition, subtraction, multiplication | u02-05 Arithmetic operators | operators + - * |
| 3.2.8.e, i | string to real, real to string | u02-03 Data types and casting | float() and str() |
| 3.2.8.f | substring | u02-11 Strings | indexes and slices |
| 3.2.8.j, k | character to code, code to character | u06-08 Character sets | ord() and chr() (better than the proposed u02-11) |
| 3.2.11.f | boundary data | u03-14 Testing | normal, boundary, erroneous data |
| 3.3.2.b | represent 0 to 255 in binary | u06-01 Binary and denary | 8-bit conversions (better than the proposed hex lesson) |
| 3.3.3.m, o | giga and tera prefix values | u06-07 Units of data | same as the recorded kilo and mega rows |
| 3.3.7.b, c, h | sample, sampling rate, file-size formula | u06-11 Sound | objectives cover sampling and the size calculation |

## Not recommended
- Networking, security, operating systems, architecture, databases and ethics statements (3.4.3, 3.4.5, 3.5, 3.6, 3.7, 3.8): the weak proposals point at the wrong lessons (Abstraction, What is computer science?). **Correction (30 Dec 2026): the library does have GCSE-tagged lessons for these** (units u07 architecture, u08 operating systems and software, u09 networks, u10 databases, u12 security, copyright, environment), which the matcher never proposed. They need proper mapping, not new lessons. See DECISIONS.md.
- 3.2.10.g and 3.2.10.j (local variables): only the A level scope lesson covers them.
- 3.3.8 compression rows: the proposed lesson is A level (Huffman); GCSE run-length encoding fits 3.3.8.h only if its text is confirmed.
- Pure fragments ("boundary.", "interpret them…", "own code to carry out statements)") would inflate coverage if recorded one by one.
