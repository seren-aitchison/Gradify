# Gradify Life (LifeOS)

Gradify plans studying. Gradify Life brings in the rest of a life (time, health, money, career, education,
relationships, home, lifestyle, goals, travel, personal admin, habits) so **one plan knows about all of it**.
Every area feeds the same engine; none is a mini-app with its own tasks, reminders or dashboard.

## Where it lives

| Layer | Files |
| --- | --- |
| Engine (pure, tested in `tests/life.test.mjs`) | `kit/life/*.js` |
| Screens in the study app | `kit/app/life-views.js`, `life-dash.js` (dashboard), `life-tools.js` (tasks, search, analytics, settings, security, shared spaces), `life-more.js`, `life-ui.js`, `life.css` |
| Storage and sync | the learner's record (`kit/data/learner-state.js`), kind `life`; migration `supabase/migrations/20261130120000_learner_state_life.sql`; shared spaces `20261130130000_life_spaces.sql` (tested in `tests/life-spaces-db.test.mjs`) |
| Checklist and DPIA | `docs/product/LIFEOS-CHECKLIST.md`, `docs/product/LIFEOS-DPIA.md` |
| Navigation | a **Life** section in `kit/app/main.js` (`SECTIONS`); the phone tab bar and ⌘K search pick it up automatically |

Life records work signed out and offline (they're in the service worker shell), sync to the account when signed in,
and merge entry by entry between devices. Each entry is under the database's 16 KB limit: the history is stored one
change per entry, habit logs keep their last 200 ticks.

## The engine

- **Data model** (`model.js`): five primitives — actionable, temporal, container, entity, metric — and one kind of
  link (`record.links`) that connects any two records. Autosave, undo, archive/restore, rollback, and a history of
  every change and who made it (you, an automation, a suggestion you accepted, an import).
- **Areas** (`domains.js`): the twelve areas and the record types each offers. Colour means one thing: teal on track,
  amber caution, red urgent, blue information, grey quiet. An area's own hue only tints its card in the deck.
- **Capture** (`capture.js`): one line, understood on the device: dates, times, durations, money, tags, repeats, the
  area. It knows what has to happen first: "birthday card for Sue, Friday 2pm" is Sue's birthday plus "buy and write
  the card", due by 13:30 Friday, ideally the day before, at a card shop or supermarket.
- **Scheduling** (`schedule.js`): capacity (sleep, energy, how full the day is), free windows around every plan
  block (study, calendar, Life) with buffers, hard work at your best time of day, never past a cutoff. Life blocks are
  ordinary `plan_blocks` rows with `cal = "life"`, so Smart Plan shows them and nothing is double booked.
- **Intelligence** (`intel.js`): the radar, collisions (goal hours vs free time, money due vs money available,
  clashing events), the daily briefing with facts kept apart from labelled estimates, each area's card, the reality
  check, the weekly review, goal forecasts, habit consistency (a percentage, never a breakable streak), the
  guilt-free reset, the timeline, and a local assistant that answers plain questions without an AI.
- **Automation** (`automation.js`): "when X, do Y" with three tiers: quiet housekeeping (done and logged), suggestions
  (one tap to approve), and never-on-its-own (messages, money, deleting: Gradify only makes you a task).
- **Seasons and modes** (`modes.js`), **privacy** (`privacy.js`: per-area on/AI/share, exports and erasures with
  SHA-256 receipts), **vault** (`vault.js`: AES-256-GCM, PBKDF2-SHA256 600k iterations; only ciphertext is stored),
  **onboarding** (`onboarding.js`: seven skippable steps), **ingest** (`ingest.js`: .ics, .vcf, bank/task/health CSV,
  pasted emails; deduplicated and sorted into the same three tiers), **graph** (`graph.js`).
- **Encryption** (`crypto.js`): optional end-to-end encryption of private records. A master key wrapped by a
  passphrase key (PBKDF2, 600k) and separately by a one-time recovery code; one AES-256-GCM key per area, so deleting
  an area destroys its key (crypto-shredding); records padded to fixed sizes and bound to their id. History entries
  about private records are sealed too. Auto-lock when idle, a panic lock, passphrase change without re-encrypting.
- **Views and search** (`views.js`): fourteen task views, plain-language search ("bills over £100", "people I haven't
  contacted in 2 months"), bulk changes, saved views.
- **Widgets** (`widgets.js`): the registry every dashboard widget comes from, five presets, and safe layouts
  (reorder, resize, collapse, pin, hide; situational widgets such as an upcoming trip).
- **Analytics** (`analytics.js`): time by area, completion, planned vs actual (from Focus), money (projection,
  essential vs discretionary, unusual payments, unused subscriptions, price rises), wellbeing, busy weeks, goal and
  habit intelligence, household servicing and restocking, and plain-English patterns with a confidence level.
- **Assistant** (`assistant.js`): commands in the Ask box — plan, focus, log, remind, schedule, goal, checklist,
  shopping from meals, prepare, draft (a mailto draft, confirmed, never sent), search, capture.
- **Areas in depth** (`depth.js`): budgets with roll-over, emergency fund, net worth, debt payoff and the avalanche
  order, shared costs settled in the fewest payments, meter usage, rooms, water and caffeine, travel time as busy
  time (with "leave by" and clashes), templates (built-in and saved), each widget's own area and timeframe, and the
  health of each connection.
- **Notices** (`notices.js`): reminders and the radar in the app's notification centre, per area, with quiet hours,
  digest mode and a cap; and the .ics export.

## Screens

`#/life` dashboard (briefing, next best action, daily 3, radar, pulse, proposals, ask, reality check, today's plan,
and the area deck — on a phone, a stack of cards, one per area, whose headers pile up as you scroll) ·
`#/life/<area>` · `#/life/r/<id>` · `#/lifeinbox` · `#/lifesetup/<step>` · `#/lifereview` · `#/focus` ·
`#/timeline` · `#/graph` · `#/journal` · `#/decisions` · `#/future` · `#/seasons` · `#/vault` · `#/automations` ·
`#/balance` · `#/lifeprivacy` · `#/lifetasks/<view>` · `#/lifesearch` · `#/lifeanalytics` · `#/lifesettings` ·
`#/lifesecurity` · `#/lifeshared/<space>`.

## Not built, and why

- **Live connections to banks, email and health accounts** need each provider's approval (Open Banking, Gmail and
  Microsoft verification, HealthKit needs a native app) and a server to hold tokens. Until then every connection reads
  files or pasted text on the device. Calendars already sync live through Smart Plan › Calendars.
- **Home-screen and lock-screen widgets** need a native app. The web app has app shortcuts, a share target and a
  bookmarklet for capture instead.
- **Cloud AI**: off by default and not wired into Life. Health, money and people records can never be sent to it.
- **The device lock** (WebAuthn) guards the screen on this device; it doesn't derive the encryption key, so the
  passphrase is still needed to unlock end-to-end encrypted records.
- Smaller gaps are listed, with reasons, as `[~]` items in `LIFEOS-CHECKLIST.md`.
