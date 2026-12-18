# Merging the app branch (18 Dec 2026)

`claude/festive-gauss-cetk58` (the iPhone app: Capacitor project, Sign in with Apple through a community plugin, in-app Stripe block, account deletion, privacy manifest) was merged into `claude/cool-franklin-ktn33c` (teacher tools, live quiz, recording, AI actions).

- **Text conflicts: none.** The app branch had already merged an earlier state of this branch, so shared files (`sw.js`, `scripts/aasa.mjs`, `kit/native/bridge.js`) agree. There is one universal-links generator (`scripts/aasa.mjs`), not two.
- **Stale generated files:** the sitemaps needed regenerating (`node scripts/build-sitemap.mjs`); done.
- **Full test suite on the merged tree:** 2,549 pass, 2 failed; the sitemap failure is fixed. One remains.

## Open on the merged branch
**Resolved:** `delete-account` no longer uses a service-role key (the secrets test passes). The function runs as the signed-in learner: it reads their own subscription row, cancels Stripe, then calls `public.delete_my_account()` (migration `20261231230000`), a security-definer function that can only delete the caller. If the subscription can't be looked up, nothing is deleted. The two options below are kept for the record; option 2 was chosen.
1. **Approve it:** add `supabase/functions/delete-account/index.ts` to `SERVICE_ROLE_ALLOWED` with a comment, and assert in the test that it identifies the user from their own token and takes no user id from the body.
2. **Avoid the key:** the function (signed in as the learner) cancels Stripe, then calls a `security definer` SQL function `delete_my_account()` that deletes the caller's `auth.users` row. No service-role key at all.
I recommend 2; it is stricter, and I can do it on request.

## Do not forget
Migrations through `20261231220000` must be applied to your Supabase project, in order, before the new class screens work.
