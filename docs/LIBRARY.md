# The Gradify student library

Students share flashcard sets they wrote; Gradify checks every one before it's public; approved sets get their own
page at `getgradify.com/library/<address>/`, which search engines can index.

## How it works

| Step | Who | What happens |
|---|---|---|
| Submit | Student (signed in) | On a study pack's page, **Submit to the library**: title, subject, level, a short description, and a confirmation that they wrote it and may share it. The app refuses packs with fewer than 5 cards, contact details, signs of copied exam or paid material, or lots of repeated cards. Status: *Waiting for review*. Private. |
| Review | Moderator | `getgradify.com/app.html#/review`: every card, any reports, automatic warnings, an editable address. **Approve and publish**, **Ask for changes** (note required), **Reject** (note required), or for a live set **Keep published** / **Unpublish**. Every decision is recorded. |
| Publish | Deploy | Approved sets are built into pages on the next deploy (`scripts/build-library.mjs`, in the deploy job). Until then they're approved but have no page. |
| Report | Anyone | Every page has **Report this set**. *Copyright*, *personal information* and *inappropriate* take it down at once (it disappears from the page on the next load, and from the site on the next deploy) and put it in the review queue. Other reasons queue it while it stays up. |
| Withdraw | Author | `app.html#/library`: their submissions, statuses and reviewers' notes, with **Withdraw**. |

Identical sets can't both be published. Only approved, cleaned content is ever readable without signing in: the
public table (`library_published`) holds no user id; submissions, reports, moderators and the audit log can't be read
by visitors at all (tested in `tests/library-db.test.mjs` against real PostgreSQL).

Rules, reporting and the copyright takedown process for the public: `getgradify.com/library/rules/`. Copyright
notices by email go to hello@getgradify.com.

## Switching it on (owner)

1. **Deploy the migration** `supabase/migrations/20261202120000_public_library.sql` the same way as the earlier ones
   (`node scripts/supabase-admin.mjs migrate`, or paste it into the SQL editor).
2. **Add moderators** in the Supabase SQL editor (they need a Gradify account first):
   ```sql
   insert into public.library_moderators (user_id)
   select id from auth.users where email = 'moderator@example.com';
   ```
3. Moderators open `getgradify.com/app.html#/review` while signed in.

Until step 1, the "Submit to the library" panel shows an error when used, and `/library/` says the first sets are
being reviewed.

## Keeping pages in step with moderation

Pages are rebuilt on every deploy, and by the **Library refresh** (`.github/workflows/library.yml`, approved
3 Dec 2026) every two hours at 17 minutes past, or on demand from the Actions tab ("Run workflow"):

- it runs the whole "Test and deploy" pipeline (`ci.yml`) on the latest `main`: every required test and the
  signed-in journey, then the deploy. If any required check fails, nothing is deployed and the live site is unchanged.
- only approved sets are read (`library_published`); pending, rejected and withdrawn submissions are never in it.
- runs queue rather than overlap, and every deploy shares one queue (`pages`), so scheduled, manual and push deploys
  never race. A newer run on `main` may cancel an older one's tests; the newer one then deploys the newer commit.
- each run's summary shows how many sets were published; GitHub emails the owner when a scheduled run fails.
- `tests/library-workflow.test.mjs` fails if the refresh is ever changed to deploy without the tests.

Cost: about 12 full pipeline runs a day of Actions minutes. To pause it, disable "Library refresh" in the Actions tab.

Between rebuilds, each set's page also asks Supabase on load whether it's still published and, if not, shows "This
set has been removed" and marks itself `noindex`.

## Analytics

`library_submit_open`, `library_submitted` (cards, level), `library_moderated` (action), and on public pages
`library_view`, `library_study_start`, `library_study_done`, `library_save`, `library_report` (reason), all with
consent. A set's page is a first-touch landing page like any other, so sign-ups and paid subscriptions from the
library can be counted with the query in docs/ANALYTICS.md (use `like '/library/%'`).
