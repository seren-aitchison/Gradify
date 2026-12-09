# Backwards build: status notes

Built from the end of docs/STRATEGY-BUILD-PLAN.md backwards, alongside the front-to-back build. One section per task.

## The Studio and delight (minutes §24, §25, §26)

**Built (all free, all private, in `learner.studio` and `learner.rituals`):**
- `#/studio` (`kit/app/studio-views.js`, model in `kit/studio/`): eight curated themes, a palette from one colour
  (`palette.js`; every pair is nudged to WCAG AA or better and `checkPalette` reports it, a test sweeps 7,000+ colours),
  light / dark / Soft (Soft reuses the existing access setting `data-a-soft`), card colour/pattern/texture, widget slots
  (1 to 3 per card, 2x2 / 2x3 / 3x3, reorderable) and a 12-widget library, five app icon styles (minimal, geometric,
  organic, retro, hand-drawn), notification sound (synthesised), live preview, Undo, reset, seasonal packs
  (Autumn Focus, Exam Calm, Summer Reset, windows in `PACKS`), Widget Garden preview, Share Setup (image plus link, no
  name/photo/wallet data, whitelisted fields) and Remix (`#/studio/r~<code>`, loads as the remixer's own).
- The palette is saved on the device and applied before first paint by a new block in `kit/core/theme-boot.js`; with the Studio
  at its defaults nothing is set and Gradify looks as before. Card visuals and widget slots show on `#/cards`.
- `#/rituals` (`kit/app/rituals-views.js`, logic `kit/delight/rituals.js`): One-Thing intention (sticky note on the primary
  card), Mirror, One Win, weekly Wildcard, Daily Puzzle, Remix Puzzle, The Story (every sentence from a number), Forest
  (a tree per finished session, nothing dies), Brain Dump (to Life Admin tasks, or a quick note), Doodle (device only).
  First Minute (once a day on Today, skippable, still under reduced motion or Soft) and a micro-celebration (once per
  milestone; wired to a season completing). Not redone: everything from batches 4 and 6.
- Tests: `tests/studio.test.mjs`.

**Flagged off / not wired:**
- `STUDIO_REMIX_NOTES` (`kit/studio/remote.js`) is false. Migration `20261218120000_studio_remix.sql` (counts only, RLS, no
  ranking) is written but not run; until then share links carry no id and the creator sees no remix note.
- `HOME_SCREEN_WIDGET` (`kit/studio/garden.js`) is false: a web app can't place a Home Screen widget; only the preview exists.
- The notification sound plays on celebrations only; device push sounds are the OS's.
- Not built: stack drag/pin/archive and per-card icon choice; Session Sapling growing live inside a session (the Forest is
  derived from finished sessions); Soundtrack per Season; Voice Note and Snapshot (microphone/camera, on-device
  transcription needs a privacy review); Daily Puzzle XP and haptic-pop (no XP is wired, to keep it unscored).
- The older milestone-earned icons in `kit/game/app-icons.js` are untouched; the Studio's styles are free and separate.

**Owner must:** decide whether to run the remix migration and set `STUDIO_REMIX_NOTES`; confirm the pack season windows and
names; decide on voice/camera features; confirm the First Minute default (it is on, with a Studio switch to turn it off).
