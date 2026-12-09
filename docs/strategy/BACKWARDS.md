# Built backwards: status notes

Work done from the end of `docs/STRATEGY-BUILD-PLAN.md` backwards, so it never touches batch 8's area. One section per task:
what's built, what's flagged off, what the owner must do.

## Local Skills Exchange (minutes §15 and §32; plan Phase 7)

Gradify verifies the skill, never the person or the event.

**Built (all switched off)**
- `kit/exchange/skills.js` (pure): the gate (flag, adults only), a private list of offers and requests, text that
  refuses contact details, places and arrangements to meet, the evidence a session produces (a video link, a photo or
  file link, and optionally a checklist a second adult ticked off), the five criteria, and the reviewer's decision.
- `#/exchange` (`kit/app/exchange-views.js`): confirm you're 18 or over, keep a private list, send evidence for review,
  see the result. The route exists only when the flag is on, and the wallet links to it only then.
- `supabase/functions/skill-check`: `join`, `submit`, and for reviewers `queue` and `review`. A review that meets every
  criterion signs a credential with `skillCredentialFrom` (added to `kit/wallet/vc.js`, signed and saved exactly like
  `issue-credential`), so the wallet and `verify.html` show it. It also writes one `skill_verified` ledger row, graded
  "Verified by project". `verify.html` now describes a project-graded credential as reviewed work, not marked answers.
- `20261218120000_local_exchange.sql`: `exchange_members`, `skill_checks` (learner reads own, only the function writes)
  and the `skill_verified` ledger event, which learners cannot write themselves.
- Tests: `tests/exchange.test.mjs` (includes a real-PostgreSQL rehearsal of the migration).

**Deliberately not built** (each needs moderation and an age check Gradify doesn't have)
- No public directory of people, no search, no "classes near you", no matching, messaging, locations or meeting
  arrangement. Offers and requests live only in the learner's own profile; there's no table for them.
- No file upload (no storage bucket): evidence is a https link the learner hosts. A reviewer opens it as untrusted.
- No skill-specific criteria: the five criteria are generic. Trade criteria would need an industry partner.
- A second adult's checklist is recorded for the reviewer but never decides anything by itself.

**Flagged off**
- `LOCAL_EXCHANGE = false` in `gradify.config.js` (the app), and the function refuses unless `LOCAL_EXCHANGE=on`.

**The owner must**
1. Decide whether to run this at all, and who the reviewers are. Reviewing is human work; set their user ids in the
   function secret `EXCHANGE_REVIEWERS`. There is no reviewer screen yet: reviewers call `queue` and `review` (a small
   internal page is the next step).
2. Accept that "18 or over" is the learner's own word. Gradify can't verify age. The app also refuses learners whose
   level is GCSE or A level (or Year 12 or 13) and the children's sites. Stronger age assurance, and legal review of
   the liability and data-protection position (photos and video of people, a second adult named), come before launch.
3. Apply the migration, deploy the function (`supabase functions deploy skill-check`), set `LOCAL_EXCHANGE=on`
   and `EXCHANGE_REVIEWERS`, then set `LOCAL_EXCHANGE = true` in `gradify.config.js` and publish.
4. Keep the credential signing key from batch 7 in place (`CREDENTIAL_SIGNING_JWK`); skill credentials use the same key.
5. Decide what, if anything, follows: any matching or meeting feature needs a moderation queue, reporting and a real age
   check first, and the minutes' liability warning (§15) applies.
