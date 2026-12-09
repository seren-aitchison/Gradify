# Production activation checklist

Merging code to `main` publishes the website. It does **not** change the database or deploy server functions. Each step below needs the owner's explicit approval, in this order. Nothing here runs automatically.

## What already works live without any of this

- **FSRS spaced repetition:** stored in the existing card columns.
- **Lesson time tracking:** stored in the existing `course_progress` table.
- **The learner model, Autopilot, Smart Plan, calendar import and export, widgets and Ask Gradify:** worked out in the browser from existing tables.
- **Reminders while Gradify is open.**
- **Learning events:** kept on each device until step 3 is done.

## What waits for activation

| Step | Turns on |
| --- | --- |
| 3 | The learning event ledger in the account (shared across devices) |
| 3 | The Gradify AI coach (the `coach` mode in the usage ledger) |
| 3, 5 | Push notifications when Gradify is closed |
| 4 | The coach's answers, calendar link sync, push sending |
| 6 | Google sign-in |

## 1. Review the migrations against live history

```sql
select version, name from supabase_migrations.schema_migrations order by 1 desc limit 5;
```

The newest applied version should be `20261113120000` or earlier. The three new files apply in this order:

1. `20261113130000_coach_mode.sql`: allows the `coach` mode in `tutor_usage`, and maps it to the tutor allowance.
2. `20261113140000_learning_events.sql`: the ledger. Append-only and owner-only: read, add and delete own rows, no updates. Unneeded privileges are revoked.
3. `20261113150000_push_subscriptions.sql`: owner-only device rows.

### Batch 3: the reverse trial

`20261211120000_reverse_trial.sql` (after the dots migrations): the `plan_trials` table (read own row only; written only
by `start_trial()`), `start_trial()`, and new versions of `plan_of()` and `my_plan()` that count a running trial as Pro.
Rehearse it with `node --test tests/reverse-trial-db.test.mjs`. It changes nothing for anyone until a learner on Free
with a study pack presses "Try 7 days free" (docs/BILLING.md, "Reverse trial").

### Batch 5: the evidence ledger and Proof links

`20261215120000_evidence_and_proof.sql` (after `20261211120000_reverse_trial.sql`; needs the ledger, step 2 above, and
`20261124170000_learning_outcomes_and_visuals.sql`, whose event list it keeps):

- `learning_events` gains `card`, `grade` (assessment, project, partner, self), `metrics`, `ref`, and `visibility`
  (always `private`: sharing never changes a row). A unique `(user_id, ref)` index stops duplicates.
- `backfill_evidence()` turns a learner's own study packs and review sessions into ledger rows once. The wallet calls it
  the first time a signed-in learner opens it on a device. It is idempotent.
- `proof_links` (read own rows only) with `create_proof()`, `revoke_proof()` and `proof_view()`. Only `proof_view()`
  is callable without signing in, and it returns only the snapshot the holder picked, never a user id. Links last 1 to
  90 days, and there are at most 20 live links each.

Rehearse it with `node --test tests/evidence-db.test.mjs`. Until it's applied, the wallet still works (it reads packs and
sessions directly). Making a Proof link fails with a plain message.

### Batch 6: the household link

`20261216120000_household.sql` (after `20261215120000_evidence_and_proof.sql`):

- `household_links`: one link per learner (read own row only; no direct writes), holding a snapshot of the Life Admin
  tasks they marked to share for this week and next, and the claims made on them.
- `household_publish()` makes or refreshes the link (dropping claims on tasks that left the snapshot),
  `household_unclaim()` clears a claim, and `household_revoke()` switches the link off. All three need a signed-in learner.
- `household_view()` and `household_claim()` are callable without signing in, from `household.html#t=…`. They never
  return a user id. A claim is a first name (40 characters, `<` and `>` removed), and the first claim on a task stands.

Rehearse it with `node --test tests/household-db.test.mjs`. Until it's applied, Life Admin works in full on the
learner's account; only "Make the link" fails, with a plain message.

The Alter Ego line in the Morning Door (`alter` in the notification settings) needs the `push-send` function
redeployed with the updated `_shared/nudges.js`, as for batch 4.

### Batch 7: signed credentials

Three steps, in this order. Until all three are done, the wallet still shows the Evidence Grade on everything and
"Sign it" fails with a plain message.

1. **The key** (on your own computer, once): `node scripts/credential-keys.mjs`. It writes the public key to
   `.well-known/did.json` and prints the private key once, as a `supabase secrets set CREDENTIAL_SIGNING_JWK='…'`
   command. Run that command, then commit and publish `.well-known/did.json`. Keep the private key only in Supabase's
   secrets (and a password manager if you like). Never commit it or paste it anywhere else. If it's ever exposed,
   generate a new one, add it to `did.json` as `#key-2` (keep `#key-1` so earlier credentials still verify, or remove
   it to make them stop verifying), and set the new secret.
2. **The migration**: `20261217120000_credentials.sql` (after `20261216120000_household.sql`). It adds `credentials`
   (read own rows only; only the function writes), `credential_view()` (callable without signing in; never returns a
   user id) and `revoke_credential()`. It also replaces `backfill_evidence()` so flashcard review sessions are graded
   self-reported (the learner rates their own recall). Rows the earlier version wrote as "assessment" are left as they
   are; the app reads every review session as self-reported whatever the row says. Rehearse it with
   `node --test tests/credentials-db.test.mjs`.
3. **The function**: `supabase functions deploy issue-credential` (it checks the signed-in user itself; keep JWT
   verification on).

Then check one: make a credential in the wallet, open its verify link, and also paste the downloaded JSON into
`verify.html`. Both should say "Genuine: signed by Gradify".

**What a credential can and can't claim.** The numbers come from `assessment_attempts`, read on the server with the
learner's own token: never from the app's request. But those answers are marked in the learner's browser and
uploaded by it, so a determined learner could forge rows through the API. That's fine for a learner's own record. It
isn't enough for the employer pilots (plan 4.6): before then, mark at least the questions used for credentials on
the server, or limit credentials to timed exams marked on the server.

### Batch 8: the optional social layer

One migration: `20261218120000_social_layer.sql` (after `20261217120000_credentials.sql`). Until it's applied,
Visibility, Gradify ID, People, Circles and Proof of Day each say they need the update, and the rest of Gradify
works as before. The Learn swipe feed (`#/swipe`) needs nothing new.

- New tables (`social_profiles`, `connect_tokens`, `connections`, `social_blocks`, `props`, `circles`,
  `circle_members`, `proof_posts`, `shields`) have row-level security on and **every grant revoked**: nothing is read
  or written directly. Everything goes through security-definer functions that never return a user id (people are
  shown by an opaque `public_id`, a display name and a mask).
- Solo is the default: a learner has no profile until they switch one on, and Anonymous makes no ID.
- Gradify ID codes work once and last 24 hours; a fresh code retires the old one. A request needs the other person to
  accept; at most 10 waiting. There's no directory or search function.
- Props are four effort tags, one a day per person, shown for 48 hours, with no count anywhere. `give_prop()` always
  answers ok, so nobody can probe who has shielded them.
- Circles: 2–10 people, at most 5 active each, one shared total; `mine` is returned only to the caller. A circle
  dissolves when the total reaches the goal.
- Proof of Day needs Selective (with that card switched on) or Open to connections, a 16+ confirmation and the
  community policy (`/community-policy.html`). Connections only, 3 a day, gone after 48 hours. Photos are JPEG data
  URLs under 300 KB, redrawn in the browser so location and camera data are dropped.
- **Moderation:** anyone in `library_moderators` can call `social_flags()` (what people have shielded, most first)
  and `moderate_proof_post(id, hide)`. Add at least one moderator before telling anyone about Proof of Day, and
  check the flags daily while it's new. The 16+ check is self-declared; JuniorGradify never shows these screens.

Rehearse it with `node --test tests/social-db.test.mjs`.

### Batch 9: institutions and the Work card (P38, P39)

One migration: `20261221120000_institutions.sql` (after `20261218120000_social_layer.sql`). Until it's applied,
`institution.html` and the app's `#/work` screen answer with "That didn't work just now", and nothing else changes.

- New tables (`institutions`, `institution_admins`, `institution_invites`, `institution_members`, `card_templates`,
  `work_cards`) have row-level security on and **every grant revoked**. Everything goes through security-definer
  functions; none returns a user id or an email to an admin (members are shown by a membership id and the name they
  chose when joining).
- **What an admin sees** (`institution_dashboard`): per member, the chosen name; per card, the title, status, a
  timestamp, a "valid until" date for compliance training, and the artifact only if the learner chose to submit it.
  Nothing from any other card, study data or evidence. A learner sees no other members.
- Membership needs a one-time code (one person, 14 days) and an explicit yes; each card is then accepted or not by
  the learner. JuniorGradify accounts (`profiles.site = 'JuniorGradify'`) are refused, and the screens are hidden there.
- Leaving (`institution_leave`) or being removed (`institution_remove`) ends the institution's access at once: the
  learner keeps every card they accepted or finished (`work_cards` is theirs; deleting an institution keeps it too).
- Anyone signed in can create an institution (at most 5 each) for the free pilot. Before telling schools or employers
  about it, decide the items in `docs/strategy/BACKWARDS.md` (batch 9): contracts, billing and a data processing
  agreement are off (`kit/institution/rules.js` `CONTRACTS_ON = false`).
- Renewal reminders for compliance training are in the app only (the Work card and `#/work`), once in each band
  (60, 30 and 7 days before). They are not sent as push notifications yet.

Rehearse it with `node --test tests/institutions-db.test.mjs`.

## 2. Review security and data handling

- **Row-level security:** each new table enables it, and every policy is `user_id = auth.uid()`.
- **Append-only:** `learning_events` has no update policy, and update is revoked from `authenticated`.
- **Delete all my data** (`CloudStore.wipe`) deletes `learning_events`. Deleting the account cascades to both new tables.
- **Export** (`CloudStore.exportAll`) includes `learning_events`.
- **Server access:** `push-send` and `issue-credential` (which only reads and adds the learner's own `credentials` rows) are the new users of the service role. `tests/secrets.test.mjs` checks four things:
  - it checks the cron secret first
  - it reads only `cards`, `plan_blocks`, `activity` and `push_subscriptions`
  - it never inserts
  - it changes only `push_subscriptions`

## 3. Rehearse, then apply

Run `npm ci` then `npm test`. The PGlite rehearsal applies every migration on real PostgreSQL through the production migrate code, including against existing data. With the owner's approval, rehearse against a production-shaped backup:

```bash
npm run supabase:admin -- backup
```

Then apply the migrations:

```bash
supabase db push
```

## 4. Deploy the functions

```bash
supabase functions deploy course-tutor
```

```bash
supabase functions deploy calendar-sync
```

```bash
supabase functions deploy push-send --no-verify-jwt
```

Check each function's environment variables first (they're listed in each function's header comment).

## 5. Configure push

Follow `docs/NOTIFICATIONS.md`:

1. Make the VAPID keys.
2. Put the public key in `gradify.config.js` as `PUSH_PUBLIC_KEY`.
3. Set the function secrets.
4. Schedule `push-send` every 15 minutes with the `x-cron-secret` header.

## 6. Switch on Google sign-in

In Supabase, go to Authentication, then Sign In / Providers, then Google, and turn it on with a Google Cloud OAuth client (client ID and secret). In Google Cloud Console, add this authorised redirect URI to the OAuth client:

```text
https://ezlohntrnassgsbofcfc.supabase.co/auth/v1/callback
```

In Supabase, go to Authentication, then URL Configuration, and check these settings:

- Site URL: `https://getgradify.com/app.html`
- Redirect URLs: `https://getgradify.com/**`

Until the provider is on, the app checks Supabase's public settings and hides the Google button rather than sending learners to an error page.

## 7. Verify signed in, on real devices

- Sign in, answer cards, and reload on a second device. The new `learning_events` rows should appear in the account, and Intelligence's Timeline should show them on both devices.
- Open a course lesson for a minute, then check that the `course_progress` row's `time` field and a `lesson_time` event appear.
- Ask Gradify a question while signed in. Gradify AI's answer should appear, and `tutor_usage` should gain a `coach` row.
- Sync a Google Calendar secret iCal link. Events should appear in Smart Plan.
- Turn on notifications on an iPhone, with Gradify on the Home Screen, and on a Mac. Then:
  - receive the morning plan at the chosen hour
  - check nothing arrives in quiet hours
  - check no more than the cap arrive in a day
- Google sign-in should complete and return to the app.
