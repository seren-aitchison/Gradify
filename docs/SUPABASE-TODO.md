# Everything still to do on the real Supabase project

Nothing from the Gradify Teacher build has been applied to the live project yet (the build sessions had no credentials).
Until the first two steps are done, the newer class screens and "Delete my account" show errors. Everything else can wait.

## Must do, in this order
1. **Apply every migration:** `supabase db push`. This runs everything up to the newest file in `supabase/migrations/`
   (currently `20261231430000_school_sso.sql`). It is safe to run: the project's migration checker allows only additive changes.
2. **Deploy the functions:** `supabase functions deploy delete-account` and `supabase functions deploy study-tools`
   (the second adds the AI marking mode). Both read the keys already on the project; no new secrets.

## Add yourself to these tables (SQL editor, one row each, using your own user id from Authentication > Users)
| Table | What it unlocks |
|---|---|
| `library_moderators` (`user_id`) | Approving or rejecting tasks teachers offer to everyone (Classes > a class > Teacher library) |
| `billing_admins` (`user_id`) | The Billing desk (`#/classes/billing`): issue invoices, mark them paid |
| `support_agents` (`user_id`) | The Support desk (`#/classes/desk`) and posting incidents to the status page |

Example: `insert into public.support_agents (user_id) values ('<your user id>');`

## Provider setup (dashboard, not code)
- **Microsoft sign-in:** Azure app registration, then Authentication > Providers > Azure. Steps in `docs/SIGN-IN.md`.
- **Google sign-in:** check it is on (Authentication > Providers > Google). Steps in `docs/SIGN-IN.md`.
- **School SSO (phase 12):** the code is built (migration `20261231430000_school_sso.sql`). Per school you still need a Supabase plan with SAML, to register their login with the CLI and to set the domain on the Billing desk: the steps are in `docs/SSO.md`. Untested against a real school login.

## Optional, when you want it
- **Push reminders to phones (web, installed app, iPhone Home Screen):** deploy `push-send` (`supabase functions deploy push-send --no-verify-jwt`), set its secrets `VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY`, `VAPID_SUBJECT`, `PUSH_CRON_SECRET`, put the public key in `gradify.config.js` as `PUSH_PUBLIC_KEY`, and schedule it every 15 minutes (details in `docs/NOTIFICATIONS.md`). Teachers then also get the daily "My classes" message (needs migration `20261231410000`). Without this, reminders in Classes work only while the app is open.
- **iPhone app push (APNs):** the app already registers its device token (`register_device`); a sender that talks to Apple needs your Apple push key and has not been built. Web push covers iPhones with Gradify on the Home Screen meanwhile.
- **Old-class clean-up:** `class_purge_old(months)` needs a schedule (Supabase scheduled job). See `docs/CLASSES.md`.
- **Real-world checks nobody has run:** AI marking with a real Claude call, the new Classes screens against the live database, and Microsoft sign-in end to end. After step 1, click through one class as a teacher and one as a student.

## After applying, a five-minute smoke test
1. Make a class, set a flashcard task, join as a student on another device, finish it.
2. Set a written question; as the student answer it; as the teacher open Marking and try "Suggest marks" (needs Gradify AI on).
3. Classes > Practice that comes back > switch on, "Make one now".
4. Classes > Your school > make a school; Help and status > send a test ticket.
