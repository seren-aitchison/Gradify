# Notifications

Notifications should be actionable rather than noisy. Gradify has two kinds:

- **In the app:** the notification centre, behind the bell in the top bar. See "In the app" below.
- **On the phone or desktop:** push nudges. See "Push nudges" below.

Both follow the same quiet hours.

## In the app: the notification centre

The bell shows how many items are unread, and the count turns amber when one of them is important. It opens a
drawer listing what's worth knowing. Each item has what can be done about it there and then.

- `kit/intel/inbox.js` holds the pure rules: live items, categories, grouping, what's kept, and what may interrupt.
  It's tested in `tests/inbox.test.mjs`.
- `kit/ui/inbox.js` is the bell, the drawer and the pop-ups. It also has `notify()`, so any tool can add an event.
- `kit/app/inbox-feed.js` works out the app's live items from its model, watches sync, and carries out the actions
  that change the plan.

Items come in two kinds:

- **Live items** are worked out from the learner's state each time, and disappear once they no longer apply. They
  cover deadlines this week, a session about to start, sessions that didn't happen, cards due, topics slipping, a
  streak at risk, and sync that has been failing for five minutes.
- **Events** are things that happened: an import finished or stopped, an achievement, a level, a completed pathway,
  sync getting back to normal. They're kept for two weeks, and important ones stay until they're read.

There are three categories:

- **Important:** a deadline within two days, a session starting, sync problems, an import that stopped.
- **Updates:** other deadlines this week, missed sessions, cards due, imports, progress, pathways.
- **Suggestions:** topics slipping, streaks, tips. These never pop up; they wait in the centre.

Pop-ups are short toasts with an Open button. One appears only when all of these are true:

- the item is new and unread;
- its category is allowed to pop up;
- it's outside quiet hours (the same ones as push);
- the learner isn't studying, unless the item is important;
- fewer pop-ups than the hourly limit (3 by default) have shown in the last hour. Important items don't count
  towards the limit.

The record is kept on this device (`gradify.inbox`). Signing out, or another account signing in, clears it.

| # | Feature | Where |
|---|---|---|
| 271 | Unified notification centre | The bell in the app's top bar opens one list, with everything from the plan, sync, imports, progress and pathways |
| 272 | Notification categories | Important, Updates and Suggestions, each with its own tab and unread count |
| 273 | Actionable notifications | Open, Mark done, Tomorrow, Plan revision, Try now (sync), Later (snooze three hours), Mark read, Dismiss |
| 274 | Notification preferences | In the drawer, under "What shows here, and what pops up": show and pop up per category, turn off any kind, and an hourly limit. Push settings stay in Intelligence › Controls |
| 275 | Notification grouping | Related items share one heading, such as "3 topics slipping" |
| 276 | Notification dismissal | Dismiss, with Undo. "Clear the read ones" also has Undo |
| 277 | Notification persistence | Read, dismissed and snoozed states stick to live items. Events are kept for two weeks, and important ones until read |
| 278 | Contextual reminders | A session starting, with the lesson it's linked to. Cards due. Topics slipping. A streak at risk after 18:00 |
| 279 | Deadline notifications | Deadlines in the coming week, with the study planned before each. Within two days they're important, and Plan revision is offered if nothing is planned |
| 280 | Sync notifications | Five minutes of failing, or of being offline with changes waiting, becomes an important item with Try now. Getting back is noted quietly |
| 281 | Import notifications | Every import's outcome (cards added, lines left out), or where it stopped, with a link to carry on |
| 282 | Progress notifications | Achievements, levels and completed pathways (with before → after scores) |
| 283 | Quiet periods | Nothing pops up in quiet hours, which are the same as the phone's (Intelligence › Controls). Items still collect in the centre |
| 284 | Notification frequency controls | An hourly pop-up limit, Suggestions never pop up, nothing interrupts studying unless it's important, and push has a daily cap |
| 285 | Notification deep links | Every item opens the exact screen it's about: the plan, the lesson linked to a session, the deck an import made, a topic's cards |

## Feedback

Feedback confirms things without interrupting study.

| Mechanism | Where |
|---|---|
| Inline success confirmations | `complete()` (a brief tick) and toasts that name what changed ("Moved: Physics mock paper → Tue 09:00") |
| Undo after destructive actions | Every reversible action is done at once with Undo, and ⌘Z / Ctrl+Z works while the toast shows. This covers calendar moves and deletes, pathways, highlights, collections, the notification centre and removing a module |
| Subtle saved indicators | The sync status in the top bar, the course pages' save state, and the forms' quiet drafts |
| Loading states | Each screen shows a short line while it loads, such as "Loading your calendar…", and buttons are disabled while they work |
| Empty-state guidance | Empty lists say what will appear and how: "You're all caught up", "Free: add something, or leave it", "Nothing in the next four weeks… that's allowed" |
| Error recovery | Work is always written to the device first. Sync retries by itself, an interrupted import carries on from where it stopped, and a failed save keeps the form's draft |
| Retry actions | Try now (sync), Try again on a failed notification action, carry on (import), and Find new times (missed sessions) |
| Clear failure explanations | Plain sentences that say what happened and what's kept: "The import stopped after 120 cards. Carry on when you're ready: nothing is lost." |
| Progress indicators for long operations | The import's progress bar and card count, and the export and rebuild previews |
| No unnecessary confirmation dialogs | Reversible actions never ask first. Removing a module and clearing a drawing used to ask; they now undo instead |
| Confirmation for destructive actions | `confirmDestructive()` replaces the browser's `confirm()` in the app and tools. It names what goes and what stays, labels the button with the action ("Delete the deck"), and focuses Cancel |
| Feedback that doesn't interrupt studying | While a lesson, review or quiz is open, only important notifications pop up. Toasts are polite to screen readers and never take focus |

## Push nudges

Gradify sends a few useful nudges, never more than the learner's daily cap (2 by default), never in their quiet hours (21:30–08:00 by default), and never the same kind twice in a day.

| Kind | When |
| --- | --- |
| Daily plan | At the learner's chosen hour: today's top priority, planned sessions and cards due |
| About to forget | From midday, when a topic they'd learned is about to drop below 70% recall |
| Deadlines | From 09:00 the day before an exam or deadline |
| Session starting | Up to 10 minutes before a planned session |
| Streak at risk | From 19:00, with a streak of 2+ days and nothing studied today |

The rules live in one file, `kit/intel/nudges.js`. `npm run sync` copies it to `supabase/functions/_shared/nudges.js`, and a test checks the two match, so the browser and the server always agree.

## Two levels

1. **While Gradify is open** (works now): once a learner turns notifications on, the open app checks every five minutes and shows due nudges through the service worker. No server needed.
2. **When Gradify is closed** (needs the steps below): Web Push to Chrome, Edge, Firefox, Safari on Mac, and Gradify on an iPhone or iPad Home Screen (iOS 16.4+). Safari on iPhone can't receive push from a website that hasn't been added to the Home Screen, so Settings tells the learner to add it first.

## Switching on push

1. **Make a VAPID key pair** (once):

   ```bash
   npx web-push generate-vapid-keys
   ```

2. **Publish the public key** by putting it in `gradify.config.js` as `PUSH_PUBLIC_KEY` (it's safe to publish).

3. **Set the function's secrets:**

   ```bash
   supabase secrets set VAPID_PUBLIC_KEY=… VAPID_PRIVATE_KEY=… VAPID_SUBJECT=mailto:you@example.com PUSH_CRON_SECRET=…
   ```

4. **Apply the migrations**, in order, after checking the live history (see `docs/TEST-BASELINE.md`):
   - `20261113130000_coach_mode.sql`
   - `20261113140000_learning_events.sql`
   - `20261113150000_push_subscriptions.sql`

5. **Deploy the function:**

   ```bash
   supabase functions deploy push-send --no-verify-jwt
   ```

   It checks the `x-cron-secret` header itself.

6. **Schedule it every 15 minutes.** In the Supabase dashboard go to Integrations, then Cron, then add a job that POSTs to `/functions/v1/push-send` with the header `x-cron-secret: <PUSH_CRON_SECRET>`.

## What the function does

For each learner with notifications on, it reads only these four tables:

- `cards` (due dates and repetitions)
- `plan_blocks` (yesterday to the day after tomorrow)
- `activity` (to work out the streak)
- their `push_subscriptions`

It builds the summary with `summaryFromRows`, decides with `decideNudges` in the learner's own time zone, sends to each of their devices, and records what it sent today across devices. It deletes subscriptions that the push service reports as gone (404 or 410).

## Privacy

A subscription row holds the device's push endpoint and keys, time zone and preferences. Learners can see and delete their own rows. Turning notifications off in Settings deletes this device's row. Notification text names a topic or deadline title at most. Nothing else about the learner leaves Supabase.
