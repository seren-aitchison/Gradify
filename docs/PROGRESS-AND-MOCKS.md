# Sharing revision with a parent, and mock events

Both need `supabase/migrations/20270104090000_progress_and_mocks.sql` applied. Until then the screens say they aren't
available and nothing else changes.

## Sharing with a parent
Learner: app → Progress → **Share with a parent** (`#/share-progress`) → make a code. Parent: `learn.html#/revision`.
The parent sees study days, action counts, subjects, exam date and daily goal. A code works once and lasts 7 days; one
follower at a time; the learner can stop it.

## Mock events
You create each event in the Supabase SQL editor. `exam_id` is the `id` of one of that course's `exams` in its
`course.js`, and `course` is the course's slug:

```sql
insert into public.mock_events (course, exam_id, title, opens, closes)
values ('maths', '<exam id>', 'Spring mock', '2027-03-01 09:00+00', '2027-03-07 21:00+00');
```

It appears on that course's Exams page (which is part of Gradify Pro). Everyone gets the same questions, so don't edit
that exam's lessons while the event is open. One sitting each. Averages show after it closes, only with ten or more
entrants. Scores are reported by the learner's device, so don't use them for prizes or anything that matters.
