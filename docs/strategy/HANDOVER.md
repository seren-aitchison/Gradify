# Strategy build: handover (9 Dec 2026, updated)

This note is for whoever picks up the strategy minutes build, either the owner or a new session. The minutes are in `docs/strategy/STRATEGY-SESSION-MINUTES.md`. The audit of every item is in `docs/strategy/ROADMAP.md`.

## Update: the branches are joined

- `claude/affectionate-cannon-kmc2fw` now holds everything: batches 1–8 (batch 8, optional surfaces, is built) and
  all of `claude/bold-ride-2qe1hf` (merged in commit `79508a639`). Continue on `claude/affectionate-cannon-kmc2fw`.
- The writers listed below were never pushed, so their work was lost when that session hit its limit. They were
  started again from the joined branch (as worktree branches `worktree-agent-*` in the new session), with the
  Local Skills Exchange, going global and physical products in one batch. The same recovery steps apply: list them
  with `git branch -a | grep worktree-agent` and merge any with commits.

## Update: after the push to main (11 Dec 2026)

All writer branches were merged and pushed to `main`; their worktrees are gone. Where both sessions had built the same
thing, main's version was kept and the duplicate removed: `kit/wallet/ingest.js` (main's `kit/wallet/formats.js` reads
more formats), `kit/app/skills-views.js` and its `skill_checks` migration (main's Local Exchange), and
`kit/cards/career/stories.js` and `roles.js` (main's `articulate.js` and `employer.js`). What only one side had is wired
back in on main's code:
- `#/bring` (P26): bring in a credential from another issuer, checked with `formats.js` and kept on the Qualifications
  card (`kit/wallet/bring.js`, `tests/bring.test.mjs`).
- `#/request/<code>` (P25, `kit/app/request-views.js`) and the "Asking someone for their proof?" form on `verify.html`.
- RQF, SCQF and EQF levels on each qualification (`kit/cards/qualifications/frameworks.js`).
- `#/print` is now topic sheets and the Momentum tracker only; week, month, exam-date and divider pages are the Plan's
  "Print my planner pages" panel (`kit/physical/`). Each links to the other.

## Where things stand

- **Branch:** `claude/bold-ride-2qe1hf`. Chemistry is complete: AQA GCSE and A level, 134 lessons.
- **Another session's branch:** `claude/affectionate-cannon-kmc2fw` builds the same list from the front. Its plan is in `docs/STRATEGY-BUILD-PLAN.md`.
  - Its batches 1–7 are merged into this branch in commit `ef609ca9f`.
  - Where both sessions built the same thing, its version is the base. From this branch I kept the password sign-up, the copy lint and the Momentum line on the flashcard home and check-in.
  - Batch 8 (optional surfaces) is built and merged.
- **Done on this branch:**
  - The entity graph in structured data
  - Password sign-up
  - The "Audit a lesson" tool
  - The brand voice copy lint
  - Streaks replaced by Momentum

## Writers that were still running at handover

Each ran in its own worktree, on a branch named `worktree-agent-*`. Each was told to commit there and not push. They stop when the session does. To recover one, run `git branch -a | grep worktree-agent`, then merge any branch that has commits.

| Batch | Scope |
|---|---|
| Pricing | Remove the £5 offer (the owner's decision); add the "What's missing without Pro" table |
| Referral | Reward only after the friend makes real progress; reward flag off |
| Local Skills Exchange | Minutes, last phase |
| Going global | Frameworks and credential formats |
| Physical products | Planner and binder line; DaaS pitch |
| Institutions | Gradify Admin; compliance card |
| Career | Interview Mirror, articulation, Reverse Verification |
| Studio and delight | |
| Gradify Intelligence | Rest of the §29 catalogue and the §35 thresholds; never "I noticed"; inferences ask for confirmation |

The backwards batches write their status into `docs/strategy/BACKWARDS.md`. They put anything that needs the owner's decision behind a flag that starts off.

## How to merge a writer's branch

1. Merge with `git merge worktree-agent-<id>`.
2. On conflicts in generated files (sitemaps, api, seo, qa, og), keep ours with `git checkout --ours <file>`, then rebuild.
3. Rebuild by running each line of the chain in order:
   `sync-kit`, `ix-manifest`, `visual/inventory`, `build-search-index`, `og/build-og`, `build-seo`, `build-sitemap`, `seo-audit`, `sync-kit`, `preload-modules`, `build-api`.
4. **Never run the full `scripts/diagrams/build.mjs`.** The chemistry renderer isn't installed in the container, and the full build breaks the SVGs.
5. Run `npm test -- --test-concurrency=4`. It takes about 15 minutes. It also rewrites `docs/qa/*` with today's date, which is fine to commit.
6. Commit, then push to `claude/bold-ride-2qe1hf`. Never force-push.

## Still to do

- **Combine pass across overlaps (done 12 Dec).** Pricing's "What's missing without Pro" table has one source, `withoutPro()` in `kit/data/compare.js` (main's rows, each tied to a Pro feature, with "checked flashcards: included on Free" first); `kit/data/billing.js` keeps only `BRAND_LINE`. The exam-season prompt: Today and pricing use `examSeason` (`kit/app/pro-preview.js`, within 6 weeks); the Account plan panel shows main's quieter `examSeasonLine` (within 6 months, Free plan only). Momentum has one shape (`n`, `days`, `of`) in both engines.
- **Streak wording (done 12 Dec).** `scripts/check-copy.mjs` now reads words, not code names: `wordsOnly` skips
  `.streak`, `streak: 0`, `"streak"` keys and stored ids such as `streak-30` and `s-streak`, which stay so saved data
  keeps working (the same test as `tests/momentum.test.mjs`). With that, `ALLOWED` is empty. The constitution is skipped
  for this rule because it names streaks as something not to optimise for. The streak-freeze in Dots (`useFreezes`)
  still works and needs the owner's decision.
- **Diagrams still to draw.** Some chemistry lessons mark a diagram as needed. Draw them as new chemistry diagrams.

## For the owner to set

- **Supabase:** turn on email and password sign-in, decide on "Confirm email", and add the redirect URLs.
- **Structured data:** fill in the social profile and App Store links in `gradify.config.js`, and the founder's LinkedIn and bio in `scripts/seo/pages.mjs`. Then run `node scripts/seo/entity-homepage.mjs && node scripts/build-seo.mjs`.
- **The other session's batches:** run the migrations and deploys listed in `docs/ACTIVATION.md`.
- **Decisions still open in the minutes:** the reward for the referral flag, and D8 on weather reminders.
