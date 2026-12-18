# Library programme: growing the shared teacher library

**Where it stands.** The library works: teachers offer sets, a moderator approves, others search, use and copy. The gap is volume, and volume cannot be built by code. Nothing here makes up sets to look bigger. This document is the plan and the tools.

## Routes to content, in the order worth trying

1. **Teachers' own sets (the main route).** Every set a teacher saves from a class can be offered. Copies other teachers edit are counted ("3 copies edited") so good starting points rise. Make offering a set one tap from the task screen once teachers are using classes at scale.
2. **Packs from people you know.** A department head or a trainee teacher writes 20 sets of their own work, you check them with `node scripts/library/check-pack.mjs pack.json`, and a moderator pastes them into "Import a pack of sets" (Classes, Teacher library, moderators only). Up to 25 sets per import.
3. **Openly licensed sets.** Only public domain (CC0) or Creative Commons with a credit line, recorded per set and shown to teachers. Check each source's licence yourself; if it forbids commercial use, it cannot go in.
4. **Gradify's own lesson flashcards.** Not done, deliberately: the lessons are marked "AI-checked", not human-verified, so loading them as library sets would sit badly beside a "Checked" mark. Do it only after a person reviews them, through the same pack route.

## What must never go in

Exam board specification text, mark schemes and past-paper questions (the boards own them). Anything with contact details or links (blocked automatically). Sets copied from Quizlet, Knowt, Kahoot or textbooks.

## "Checked" means a person looked

Imported and approved sets are shown straight away but carry no mark. A moderator marks a set "Checked" after reading it against the topic. Checked sets sort first in search. The mark can be taken off. There is no automatic route to it.

## Tools built

- `library_seed` (moderator only): imports up to 25 sets; each needs title, subject, year, a licence (own work, CC0, CC BY, CC BY-SA), a credit line for CC BY, and 5 to 60 non-empty cards of at most 200 characters a side. Anything else is refused and its position reported.
- `library_verify` (moderator only): sets or removes the checked mark on a public set.
- Search shows checked first, then most used, with checked mark, copy count, licence and credit.
- Review queue shows problems per set (too few cards, empty sides, repeats, contact details) before a moderator approves.
- Checks live in `kit/data/quiz-quality.js`, tested in `tests/quiz-quality.test.mjs`; database rules tested in `tests/teacher-library-db.test.mjs`.

## Honest targets

A million sets is not a target Gradify can reach by hand or should chase for its own sake; Knowt's count mostly comes from student-made public sets. A useful first target is a few hundred checked sets across the subjects classes actually use, which is measurable: count public sets per subject and year, and the share marked checked.

## Not built

A student-facing public set library with student uploads (needs moderation capacity and child-safety review), automatic duplicate detection across the whole library, ratings, and a contributor leaderboard (leaderboards for adults would add pressure without helping teachers).
