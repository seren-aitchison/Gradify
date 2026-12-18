# Merging the app branch (18 Dec 2026)

`claude/festive-gauss-cetk58` (the iPhone app: Capacitor project, Sign in with Apple through a community plugin, in-app Stripe block, account deletion, privacy manifest) was merged into `claude/cool-franklin-ktn33c` (teacher tools, live quiz, recording, AI actions).

- **Text conflicts: none.** The app branch had already merged an earlier state of this branch, so shared files (`sw.js`, `scripts/aasa.mjs`, `kit/native/bridge.js`) agree. There is one universal-links generator (`scripts/aasa.mjs`), not two.
- **Stale generated files:** the sitemaps needed regenerating (`node scripts/build-sitemap.mjs`); done.
- **Full test suite on the merged tree:** 2,549 pass, 2 failed; the sitemap failure is fixed. One remains.

## Open on the merged branch
`tests/secrets.test.mjs`: `supabase/functions/delete-account/index.ts` uses `SUPABASE_SERVICE_ROLE_KEY`, which that test only permits for an approved list ("owner approved" comments). The function genuinely needs it to delete the sign-in. I did not edit the allow-list: approving a new service-role function is your decision. Options:
1. **Approve it:** add `supabase/functions/delete-account/index.ts` to `SERVICE_ROLE_ALLOWED` with a comment, and assert in the test that it identifies the user from their own token and takes no user id from the body.
2. **Avoid the key:** the function (signed in as the learner) cancels Stripe, then calls a `security definer` SQL function `delete_my_account()` that deletes the caller's `auth.users` row. No service-role key at all.
I recommend 2; it is stricter, and I can do it on request.

## Do not forget
Migrations through `20261231220000` must be applied to your Supabase project, in order, before the new class screens work.
