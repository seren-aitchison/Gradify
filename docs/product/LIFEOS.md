# Gradify Life (LifeOS)

Gradify plans studying. Gradify Life brings in the rest of a life (time, health, money, career, education,
relationships, home, lifestyle, goals, travel, personal admin, habits) so **one plan knows about all of it**.
Every area feeds the same engine; none is a mini-app with its own tasks, reminders or dashboard.

## Where it lives

| Layer | Files |
| --- | --- |
| Engine (pure, tested in `tests/life.test.mjs`) | `kit/life/*.js` |
| Screens in the study app | `kit/app/life-views.js`, `kit/app/life-more.js`, `kit/app/life-ui.js`, `kit/app/life.css` |
| Storage and sync | the learner's record (`kit/data/learner-state.js`), kind `life`; migration `supabase/migrations/20261130120000_learner_state_life.sql` |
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

## Screens

`#/life` dashboard (briefing, next best action, daily 3, radar, pulse, proposals, ask, reality check, today's plan,
and the area deck — on a phone, a stack of cards, one per area, whose headers pile up as you scroll) ·
`#/life/<area>` · `#/life/r/<id>` · `#/lifeinbox` · `#/lifesetup/<step>` · `#/lifereview` · `#/focus` ·
`#/timeline` · `#/graph` · `#/journal` · `#/decisions` · `#/future` · `#/seasons` · `#/vault` · `#/automations` ·
`#/balance` · `#/lifeprivacy`.

## Not built, and why

- **Live connections to banks, email and health accounts** need each provider's approval (Open Banking, Gmail and
  Microsoft verification, HealthKit needs a native app) and a server to hold tokens. Until then every connection reads
  files or pasted text on the device. Calendars already sync live through Smart Plan › Calendars.
- **Drag-and-drop and resizable widgets**: the dashboard is the fixed four-zone layout (briefing, execution, radar,
  pulse) plus the deck, ordered by season, mode and what's urgent; density is comfortable or compact.
- **Lock-screen and home-screen widgets, voice capture**: need the native app.
- **Cloud AI**: off by default and not wired into Life. Health, money and people records can never be sent to it.
