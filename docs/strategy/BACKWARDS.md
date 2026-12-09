# Built from the end backwards

Status notes for work done from the back of `docs/STRATEGY-BUILD-PLAN.md`, away from the front-to-back batches. One
section per task: what's built, what's flagged off, what the owner must do.

## Physical products: printable planner pages and the interest list (minutes §30, §32; Phase 7)

**Built**
- `kit/physical/inserts.js`: print-ready pages (week on a page, month, exams and deadlines, subject dividers; A5 or A4)
  from the learner's own plan and set-up. Calendar imports are left out unless ticked.
- `kit/physical/print-view.js`: the "Print pages" panel on the Plan screen (`kit/app/calendar-view.js`, wired in
  `kit/app/main.js`). Prints from a hidden frame in the browser; nothing is uploaded. On by default.
- `tests/physical-inserts.test.mjs`.
- `docs/strategy/PHYSICAL-PRODUCTS.md`: planner/binder line, modular insert system and the DaaS / "Gradify Certified"
  pitch. Marked as a draft; no figures, prices or partners.

**Flagged off**
- `PHYSICAL_INTEREST_ON` in `kit/physical/flags.js` (false): the "tell me if a planner or binder is made" form. It adds
  a row to the existing insert-only `public.waitlist` (list name "Gradify planner and binder"); no migration. No price,
  pre-order or shipping wording.

**Owner must**
- Decide whether to turn the interest list on; if so, add a line to `privacy.html` naming this list.
- Read and edit the draft; check every figure from the minutes before using it anywhere.
- Decide format, supplier, pricing and whether personalised printing at purchase is wanted (needs a privacy review).
- The Studio (palette from one colour, soft mode) is not built; the pages take the main site's colour until it is.
