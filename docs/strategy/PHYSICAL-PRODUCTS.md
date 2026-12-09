# Physical products: planner, binder and the device layer

> **DRAFT FOR THE OWNER.** Nothing here is decided, priced, sourced, tested or promised. It turns minutes §30 and §32
> and `docs/STRATEGY-BUILD-PLAN.md` Phase 7 into something to react to. No market figure, price, margin, partner
> name or date appears, because the minutes say their statistics were not checked. Check any figure you want to use
> against its source first (`docs/BRAND-VOICE.md`: no invented numbers).

## Where this sits

- Minutes §30: the planner and binder **ship first**, before any hardware. They are "a physical version of the user's
  digital identity", luxury but affordable, with modular inserts that mirror the Studio.
- Build plan Phase 7: design can start any time; **sell only after the Studio exists**, so the product mirrors a digital
  setup. The device layer is last: only once Phase 1 to 3 retention is proven and employer verification is live.
- Hard rules: nothing in the app or on a page may carry a price, a pre-order or a shipping claim until the owner has a
  real product, supplier and legal basis. Copy follows the brand voice (no loss framing, no invented numbers).

## What is built today (code)

| Piece | Where | State |
|---|---|---|
| Printable planner pages from the learner's own plan | `kit/physical/inserts.js`, opened by "Print pages" on the Plan screen (`kit/physical/print-view.js`) | **On.** Runs in the browser only; nothing is uploaded. Week on a page, month, exams and deadlines, subject dividers; A5 or A4; print or save as PDF. |
| Mirrors the learner's set-up | `setupOf()` in `inserts.js` | Takes the colour and name of the learner's main site and their subjects. The Studio itself (palette from one colour, soft mode, widget slots) is not built yet; when it is, its accent should feed `setup.accent` and the paper pages follow. |
| "Tell me if it's made" list | `kit/physical/flags.js` (`PHYSICAL_INTEREST_ON`), `PLANNER_LIST` in `kit/data/waitlist.js` | **Off.** One email into the existing insert-only `public.waitlist` table, no new migration. The form and its reply say there is no price, pre-order or date. |

What the printed pages never do: invent content, print sessions imported from another calendar unless the learner ticks
the box, count days done, or frame a missed session as a failure.

## The planner and binder line (draft)

**The idea.** A well-made, affordable ring binder and planner whose inserts are the same pages the app prints. The
physical product is the learner's own plan and identity on paper, not a separate product with its own ideas.

**Modular insert system (proposal).**

| Layer | What it is | Digital counterpart |
|---|---|---|
| Binder | The cover and rings. Choose a cover colour. | The learner's accent (Studio palette) |
| Planner inserts | Week on a page, month, exams and deadlines | Plan screen (`kit/physical/inserts.js` already generates these) |
| Subject dividers | One tab per subject, in the learner's colour | Subjects in set-up |
| Revision inserts (ideas, not built) | Blank flashcard-style sheets, mind-map sheets, checklist sheets | Flashcards, mind maps, Starter Board |
| Refills | Exchangeable parts: swap a term's pages for the next | Seasons |

Open decisions for the owner:

1. **Format.** Ring size and page size (the code prints A5 or A4 sheets; no hole positions are marked, so a punch
   template is needed before anything is cut or printed commercially).
2. **Make or order.** Print-on-demand versus a supplier. Needs real quotes; none are assumed here.
3. **Price and margin.** Not set. Do not state either anywhere until quoted.
4. **Personalised pages at purchase.** Printing a learner's plan on a product means handling their data in a supplier's
   systems: needs a privacy review, a retention rule and a line in `privacy.html` first. The current print flow avoids
   this by printing on the learner's own printer.
5. **Consumer law and shipping.** Distance-selling, returns and VAT need advice before any "buy" button exists.
6. **Whether to start with a downloadable PDF** (free, in the app today) and treat the physical binder as a later step.

**Order of work (proposal).** 1. Printable pages in the app (done). 2. Turn the interest list on if the owner wants a
signal of demand. 3. Sample sheets and a prototype binder, tried by a few learners. 4. Only then a supplier, price and
shop. Each step is a decision, not an assumption.

## Device layer: partnership pitch (draft)

> **DRAFT.** For the owner to edit. No partner has been approached. No partner, price or volume is named.

**Position.** Gradify does not make hardware. The minutes' lessons from past education hardware (cost overruns,
durability, dependence on one company's survival) point to partnering. The device is a delivery mechanism; the product is
the managed learning software and the credential wallet.

**Two routes the minutes name.**

1. **Device-as-a-Service (DaaS).** A school or trust pays per pupil for a bundle: a standard managed tablet, warranty and
   replacement, with Gradify preloaded and set to learning. Gradify supplies the software side; a hardware or leasing
   partner supplies and supports devices.
2. **"Gradify Certified" devices.** A programme in which an existing manufacturer's device meets a published Gradify
   standard. Schools buy through their normal channels. The Gradify wallet also works on devices a school already owns.

**What Gradify would bring (only what exists or is on the build plan).**

- Checked flashcards from a learner's own notes, with the source line shown.
- The wallet and evidence-graded credentials (`kit/wallet/`, `verify.html`): built, but signing needs the owner's key and
  deployment before they are live.
- A planner and printable pages (above).

**What a school would need to hear (to be answered with facts, not assumed).**

- Management and filtering: how the device is managed, and how it fits the school's monitoring and safeguarding rules.
- Data: what Gradify stores, where, and who controls it (`privacy.html`; the institution is a guest in the learner's
  wallet and sees only name, card, status and timestamp, per the build plan).
- Procurement: which frameworks apply. Unknown until the owner chooses a route.
- Support and replacement: owned by the hardware partner, not Gradify.

**Certified standard: a starting list to test with a partner, not a spec.** Runs the Gradify app or web app reliably for
study; can be managed by the school; durable and replaceable; no other consumer apps required; meets the school's
safeguarding rules. Each line needs a partner's technical input.

**Preconditions from the minutes (do not pitch before these).** Retention across Phases 1 to 3 is proven; employer
verification is live; the planner and binder and the credential currency come first.

**Next steps for the owner.** Decide whether to pursue DaaS, Certified or neither; pick one pilot school; get a hardware
or leasing partner's own terms; get legal advice on procurement and data protection for under-18s; replace every
"to be answered" with a checked fact before any pitch leaves the building.

## Facts to verify before any public use

The minutes quote market sizes, growth rates, brand revenues, per-pupil prices, devices per student and forecasts for
device-as-a-service. They were not verified. None is repeated here. Find the primary source for each, or leave it out.
