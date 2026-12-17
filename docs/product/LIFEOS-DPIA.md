# Gradify Life: data protection impact assessment

UK GDPR Article 35 and the ICO's DPIA guidance. Gradify Life processes special category data (health) and data about
other people (contacts, birthdays, notes), at scale, with automated suggestions, so a DPIA is required before launch.
This is the working assessment, kept next to the code it describes (docs/product/LIFEOS.md). Review it when Life
gains a new kind of data, a new recipient or a new automation.

## 1. What is processed, and why

| Data | Examples | Purpose | Lawful basis | Article 9 condition |
| --- | --- | --- | --- | --- |
| Tasks, events, goals, notes, journal | "Essay plan", "Sue's birthday" | Plan the learner's life with their studying | Contract (6(1)(b)) | — |
| Health | sleep, mood, medication, appointments | Wellbeing patterns, reminders, lighter plans | Contract | Explicit consent (9(2)(a)), asked in the app before the area is on |
| Money | bills, subscriptions, transactions | Bills radar, spending, subscription checks | Contract | — (treated with the same care) |
| People | names, birthdays, last contact, gift ideas | Birthdays, keeping in touch | Contract; legitimate interests for the third parties' minimal details | — |
| Documents | passport number and expiry | Expiry reminders | Contract | — |
| Shared space items | a household shopping list | Shared lists | Contract (with each member) | — |
| Weather location (opt-in) | coordinates to ~1km | Weather on the dashboard | Consent | — |

Data minimisation: imports keep only the records the learner keeps; photos are shrunk to a ≤10 KB preview; calendar
imports keep only what Smart Plan already keeps; weather coordinates are rounded and never stored.

## 2. Where it goes

- The learner's device (browser storage) and, signed in, their account (`learner_state`, kind `life`), owner-only RLS
  (supabase/migrations/20261130120000_learner_state_life.sql).
- Shared spaces: `life_spaces`, `life_space_members`, `life_space_items`, visible only to members
  (supabase/migrations/20261130130000_life_spaces.sql, tests/life-spaces-db.test.mjs).
- Open-Meteo (weather, opt-in), the browser's speech service (voice, opt-in). No AI provider: Life's intelligence runs
  on the device (kit/life/), and sensitive areas and private records can never be sent to an AI (kit/life/privacy.js
  `aiMayRead`).
- Never: advertisers, data brokers, model training.

## 3. Risks and how they're reduced

| Risk | Likelihood / severity | Measures | Residual |
| --- | --- | --- | --- |
| Breach of the account database exposes health or money records | Low / high | Optional end-to-end encryption: AES-256-GCM per-area keys, wrapped by a master key from a PBKDF2 (600,000 iterations) passphrase, padded to fixed sizes, bound to each record's id (kit/life/crypto.js); RLS; TLS | Low with E2EE on for record contents (settings, rules and area switches stay readable; plan blocks show only "Private: area"); medium without |
| Someone with the unlocked phone reads private areas | Medium / medium | Device lock (WebAuthn, user verification), auto-lock after idle, a panic "Lock now" | Low |
| A lost passphrase locks the learner out | Medium / medium | One-time recovery code; exports | Accepted, explained before turning it on |
| An automation acts wrongly (sends, pays, deletes) | — / high | Three tiers: housekeeping runs and is logged; plan changes are suggested; messages, money and deletion are never automatic, only drafted (kit/life/automation.js) | Very low |
| Misleading suggestions or forecasts | Medium / low | Facts and estimates are shown apart and labelled; every suggestion says why; rollback from history | Low |
| Other people's data (contacts) kept without their knowledge | Medium / low | Only what the learner enters or imports; prompts to keep only what they'd expect; erase by area | Low |
| Health inferences (burnout, mood) cause distress | Low / medium | Plain wording, no scores, a pointer to a GP; patterns only with enough data and with a confidence level | Low |
| Shared space shows more than intended | Low / medium | Only items put in a space are shared; owner removes members; new invite codes; tested RLS | Low |
| Data kept longer than needed | Medium / low | Kept until deleted; erase by area with a verifiable receipt; crypto-shredding of an area's key | Low |

## 4. Rights

Access and portability: Life › Privacy › Export (JSON, plus .ics for events). Erasure: by area or all of Life, with a
receipt that can be verified later. Rectification: every record is editable. Objection and withdrawal of consent:
per area, in Life › Privacy; withdrawing switches the area off. Automated decision-making: none with legal or
similarly significant effects; suggestions are always the learner's to accept.

## 5. Sign-off

To be signed off by Gradify Ltd's data protection lead before Gradify Life is released to anyone (adults included:
health data is processed whatever the learner's age), with an extra review before it is offered to learners under 18.
Reviewed again before any live bank, email or health connection, or any cloud AI for Life, is added. Until signed off,
Life stays unreleased: the privacy notice's Life section describes it, but the feature should not be promoted.
