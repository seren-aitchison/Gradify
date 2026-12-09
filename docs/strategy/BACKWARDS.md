# Strategy build: the backwards batches

Each batch built from the end of the roadmap writes its status here, under its own heading. Anything that needs the
owner's decision sits behind a flag in `kit/data/features.js` (`FLAGS`) that starts off.

## Local Skills Exchange, physical products, going global (§15, §30, §31)

### Built

| Item | Where | Status |
|---|---|---|
| P60 practical-skill evidence: a checklist confirmed item by item by a named peer or assessor; graded "Verified by project", never "assessment" | `kit/wallet/skill.js`, `kit/app/skills-views.js` (`#/skills`, `#/skills/check/<token>`), `supabase/migrations/20261225120000_skill_checks.sql` | Built, behind `FLAGS.skillChecks` (off) |
| Video or project evidence kept in the learner's own storage: Gradify keeps a link and an optional SHA-256 fingerprint | same | Built |
| Generosity Intelligence: one quiet, optional line offering to tutor something mastered, in the existing tutors tab | `kit/wallet/skill.js` `teachSuggestion`, `kit/app/community.js` | Built (subjects now; practical skills once the flag is on) |
| Printable planner and binder inserts: weekly planner, revision topic sheet, Momentum tracker; A5 or A4; a palette from one colour | `kit/game/inserts.js`, `kit/app/print-views.js` (`#/print`, linked from the plan) | Built, live |
| Supplier brief for the planner and binder, and the Device-as-a-Service pitch (no hardware code) | `docs/strategy/PHYSICAL.md` | Written |
| Qualification framework levels (RQF, SCQF) with EQF levels, from the official referencing reports | `kit/cards/qualifications/frameworks.js`, shown on `#/qualifications` | Built, live |
| Europass (ELM) copy of a signed credential, beside Open Badges 3.0 | `kit/wallet/elm.js`, wallet credentials | Built, behind `FLAGS.europassExport` (off) |
| What localises and in what order | `docs/strategy/GLOBAL.md` | Written |

### Waiting on the owner

- **`FLAGS.skillChecks`:** apply `20261225120000_skill_checks.sql` (docs/ACTIVATION.md), then decide whether peer
  checks count as "Verified by project" (assessor-only is the stricter choice; `kit/wallet/skill.js` `skillGrade` is the
  one place to change), and settle the liability wording on the screen. No events, listings or meet-ups are built and
  none should be (R15).
- **`FLAGS.europassExport`:** run one downloaded copy through Europass's credential validator. A sealed European
  Digital Credential would mean onboarding to the Europass issuing infrastructure; that's a partnership decision.
- **The planner and binder as a product:** choosing a supplier, prices and margins (docs/strategy/PHYSICAL.md). The
  minutes' market figures for planners are unchecked; check them before using them anywhere.

### Left out, and why

- Degree, EPQ, BTEC National and certificate levels on the Qualifications card: not verified against an official source
  in this batch (a degree's level also depends on the award). Add them only with a cited source.
- Other countries' frameworks (IB, SAT, Gaokao and so on): the sequence in GLOBAL.md puts them after employer proof.
- Any hardware or device-management code: the Device Layer is deferred (R61).
