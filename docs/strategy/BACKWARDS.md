# Backwards: what waits for an owner decision

Each batch lists what it built behind a flag that starts off, or left out, because it needs the owner to decide.
Writers append their own section only.

## Batch 9: Institutions (B2B2C), P38 and P39, and the compliance card

- **Contracts and billing for institutions** (`kit/institution/rules.js` `CONTRACTS_ON = false`). Seats, pricing,
  invoices and a data processing agreement (needed before a school or employer puts staff or student data in) are not
  built. While off, `institution.html` says the pilot is free with no contract, and nothing is charged anywhere.
- **Who may create an institution.** Today anyone signed in can (at most 5 each). The owner may want to approve
  institutions by hand before a pilot opens more widely (for example, a verified email domain per institution).
- **Push reminders for compliance renewals.** The reminders exist in the app (the Work card and `#/work`, one per band
  at 60, 30 and 7 days). Sending them as notifications needs a slot in the one-a-day push budget (rule R21).
- **Group assignment beyond "everyone".** An admin can assign to one member or every member; named groups (a class, a
  team) wait until a pilot shows they're needed.
- **Institutional deadline push into calendars** (§12, P52) is not part of this batch.
