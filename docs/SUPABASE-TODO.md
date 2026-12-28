# Supabase: waiting to deploy

Everything here is written, tested against a temporary PostgreSQL, and **not applied to production**. Deploy it as one batch.

## Migrations (apply in order)

- `20261231140000_food_estimates_and_workout_circles.sql`: the `food` mode and allowance (free 3 / Pro and Ultra 90 a month, Sonnet 5.5), and the `workouts` circle goal.
- Any other migration newer than the last one applied (check `supabase/migrations` against `supabase_migrations.schema_migrations`).

## Functions to redeploy

- `course-tutor`: after `npm run sync` (copies `kit/assess/tutor.js` to `supabase/functions/_shared/tutor.js`). Needed for the `food` mode.

## Switches (owner)

- `supabase/dashboard/ai-paid-plans-only.sql` turns Gradify AI on for paid learners only. Needs `ANTHROPIC_API_KEY` and a spend limit first. Food estimates and every other AI mode stay refused (`ai_off`) until then.

## Order

1. Apply migrations, 2. `npm run sync` and deploy `course-tutor`, 3. set the key and spend limit, 4. run the switch script.
