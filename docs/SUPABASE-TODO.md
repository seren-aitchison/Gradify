# Supabase: waiting to deploy

Reconciled with `main` on 28 December 2026. `docs/BACKEND-LOG.md` records every migration up to
`20270104090000_progress_and_mocks.sql` as applied (that includes `explain_back`, `gradify_learn`, `ai_paid_only` and the
store subscriptions). Only the items below are written, tested against a temporary PostgreSQL, and **not applied to production**.

## Migration

- `20270105090000_food_estimates_and_workout_circles.sql`
  - The `food` Gradify AI feature (a registry row, like `explainback`): 90 a month on Gradify Pro and on Ultra, none on Free, Sonnet 5.5.
  - The `workouts` circle goal and the matching `circle_view`.
  - Run `node scripts/supabase-admin.mjs migrate <ref> --next --write` after a backup, as for the others.

## Function to redeploy

- `course-tutor`, **after** the migration: it adds the `food` mode (a sentence or a photo). Run `npm run sync` first so
  `supabase/functions/_shared/` matches `kit/`. Redeploying before the migration makes the new mode refuse (nothing is charged).

## Not changed by this batch

- Gradify AI's own switch, consent wording, `ANTHROPIC_API_KEY` and spend limits: unchanged. Food estimates follow whatever
  is set for the other modes (paid plan, consent, allowance, caps).

## Order

1. Backup. 2. Apply the migration. 3. `npm run sync`, then deploy `course-tutor`. 4. Check Fitness > Food > Describe a meal on a Pro or Ultra account.
