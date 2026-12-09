# Backwards batches: status

Each batch that builds the strategy minutes from the back writes its own section here. Anything that needs the
owner's decision sits behind a flag that starts off.

## Studio and delight (P56, P57, P58, P47)

No flags and no migration: everything is private to the learner, free, and stored in their own learner record
(`profiles.learner.studio`, `.delight`, `.vision`) or on their device.

- **P56 Studio** (`#/studio`, `kit/game/studio.js`, `kit/app/studio-views.js`): palette from one base colour (contrast
  checked for light and dark), light/dark/soft, seasonal packs, every app icon free (the dots board no longer locks
  them), notification sound, each card's colour, pattern and 1-3 widget slots (drag or arrows), undo, Share Setup
  (link, code or static image, look only) and Remix (`#/studio/remix/<code>`).
- **P57 Companion** (`kit/game/companion.js`): on the Wellbeing card; tap it for one line from your own data.
- **P58 Small things** (`#/studio/small`): First Minute (opt-in), Wildcard, Pin, One Win, Daily and Remix Puzzles,
  Brain Dump to Life Admin tasks, Voice Note (only where the browser transcribes on the device), Snapshot, Doodle.
- **P47 Vision boards** (`#/vision/<card>`): private always, pictures on the device, a static collage to save or send.

Deferred:

- **Remix count for the creator.** A private count needs a server table keyed to the creator, so a setup would have to
  carry an id. Left out to keep setups free of account data; it needs an owner decision and a migration.
- **Snapshots in the wallet timeline.** `learning_events` only accepts listed event types, so this needs a migration
  that changes an existing table's check. Snapshots stay on the device for now.
- **2-5 minute checked reads.** No lesson has a reading time or an expert review yet (`kit/api/v1/quality.json`:
  `reviewed: 0`), so nothing could honestly be called a checked 2-5 minute read.
- **Card texture and icon per card**, and a home-screen Widget Garden (needs the native app).
