# Written-answer coaching (Ultra)

Point-by-point coaching on a typed exam-style answer, against Gradify's own marking points (not an exam board's mark scheme). Ships **built and off**.

- Where: the "Exam practice" part of a lesson (`wireCoaching` in `kit/course/course.js`). Only lessons with exam-style questions have it (biology and chemistry so far).
- Server: the `written` mode of `course-tutor`. A point is credited only if the words quoted for it are in the answer.
- Ultra only, 40 a month: `supabase/migrations/20270103090000_written_coaching.sql`. Pro is refused by the server.
- It records nothing and never changes the learner's mark.
- Photo marking stays on Pro (`docs/PHOTO-MARKING.md`).

## To turn it on
1. Apply the migration.
2. Redeploy `course-tutor`.
3. Set `WRITTEN_COACH_LIVE = true` in `kit/ai/written-flag.js` and deploy the site.
4. Try real answers first: this has not been run against a live model.

Not built yet: timed paper walkthroughs.
