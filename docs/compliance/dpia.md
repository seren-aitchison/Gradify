# Data Protection Impact Assessment (DRAFT)

**Status: draft for the owner to check, complete and sign.** Follows the steps of the ICO's DPIA template
(ico.org.uk, "Data protection impact assessments"). Written on 17 December 2026 from Gradify's code and its privacy
page (`privacy.html`); it isn't legal advice. Where this file and the privacy page disagree, one of them is wrong:
fix it.

**Controller:** Seren Aitchison, trading as Gradify (sole trader, UK). Contact: privacy@getgradify.com.

## Why a DPIA is needed

The ICO requires one for processing that's likely to be high risk. Gradify meets several of the ICO's triggers:

- **Children's data:** accounts from age 13, and a service designed for school pupils (the Children's code applies).
- **Special category data:** Gradify Life's health area, body check-ins, workouts, and mood and period tracking.
- **New technology:** AI features that send learners' notes and answers to Anthropic's Claude API.
- **Profiling:** spaced repetition, mastery estimates and study plans worked out from what each learner does.
- **Data matched across sources:** calendar files, imports and course progress combined into one plan.

## 1. The processing

| What | Data | Where it's kept | Lawful basis |
|---|---|---|---|
| Using Gradify without an account | Progress, notes, cards, settings | The learner's own browser only | Not sent to Gradify |
| Account | Email, sign-in (Supabase, optional Google), year or stage, "over 13" | Supabase | Contract |
| Study data | Notes, flashcards and review schedule, course progress, attempts, plans | Supabase | Contract |
| Gradify AI (not switched on yet) | Notes, answers, lesson text, conversation, progress summary; usage counts and cost per request | Sent to Anthropic (US) per request; usage counts in Supabase | Contract |
| Gradify Life health and wellbeing | Health records, body check-ins, workouts, mood, period, the Wellbeing card's words | Supabase (optionally end-to-end encrypted) | **Explicit consent** (asked before the area is switched on) |
| Community features | Display name, mask, connections, messages, posts, photos, reports | Supabase | Contract; consent for optional profile |
| Payments | Stripe customer number, plan, status, renewal | Supabase; card details only at Stripe | Contract; legal obligation (tax records) |
| Analytics and ad measurement | Events, device, approximate location | Google | **Consent** (cookie banner) |
| Anonymous counts | Page, referrer, device type, date | Supabase | Legitimate interests |
| Launch lists and tips emails | Email, list, date | Supabase | Consent |

Retention is set out on the privacy page under "How long things are kept".

### Gradify Learn and answer marking (added 28 December 2026; not switched on)

| What | Data | Where | Lawful basis (proposed, to confirm) |
|---|---|---|---|
| Classes, families, schools | Pupils' nicknames, points, attendance, work incl. photos, video and voice; family messages; staff names. Pupils may be **under 13** | Supabase | The school is controller and Gradify its processor: see `schools-agreement.md` |
| Wrong-code counter | Hash of the network address, kept about a day | Supabase | Legitimate interests (security) |
| Answer marking by AI | The question, scheme and typed, drawn or photographed answer, for one request | Sent to Anthropic; not stored by Gradify | Contract |

## 2. Consultation

- Learners and parents: not yet consulted. **Action:** ask a few users (and a parent of a 13 to 15 year old) to read
  the privacy page and the sign-up flow, and record what they said.
- Processors: Supabase, Stripe, Anthropic, Google, GitHub; each has a data processing agreement in its standard
  terms. **Action:** keep a copy or link of each, and record that UK transfer safeguards (the UK addendum or
  IDTA) are covered for the US ones.

## 3. Necessity and proportionality

- Gradify works with no account at all, and keeps that data on the device. Accounts add sync across devices.
- Health and wellbeing areas are off until the learner switches them on, with explicit consent, and are never sent
  to an AI or used for advertising.
- AI features run only when a learner chooses them, need an account, and the privacy page lists exactly what's sent.
- Analytics and advertising measurement run only after consent, and Do Not Track and Global Privacy Control are
  respected.
- Learners can download and delete their data in the app; closing an account is by email.

## 4. Risks

| Risk to learners | Likelihood | Severity | Overall |
|---|---|---|---|
| A child's messages or posts seen by, or contact from, an adult they don't know (community features) | Possible | Severe | **High** |
| Health or period data exposed through a breach | Remote | Severe | Medium |
| Notes sent to Anthropic contain other people's personal data (for example patients, for health students) | Possible | Significant | Medium |
| A 13 to 15 year old doesn't understand what they agreed to (AI, analytics, community) | Probable | Minimal to significant | Medium |
| Data kept longer than needed (no automatic deletion for most account data) | Possible | Minimal | Low |
| Photos, voice or messages of young children exposed, or seen by the wrong family | Remote | Severe | Medium |
| A teacher account is taken over and a whole class's records read | Possible | Severe | **High** |
| A child discloses harm in their work or a message and nobody acts | Possible | Severe | **High** |
| Account closure depends on an email being handled within a month | Possible | Minimal | Low |
| The shared week (`leaderboard`) returned every matching learner's name and totals, so typing a school's name listed the learners there | Was possible | Significant | **Fixed** (see measures) |

## 5. Measures

| Risk | Measure | Effect | Status |
|---|---|---|---|
| Child contact | Community switch, closed until the Online Safety Act actions are done (`docs/compliance/online-safety-act.md`); then separate adults from under-18s | Removes the risk while closed | Switch built; **apply and close it** |
| Health data breach | Explicit consent; optional end-to-end encryption in Life; row-level security on every table | Reduced | In place |
| Third-party data in AI requests | The warning on the privacy page; add the same warning next to the AI input boxes | Reduced | **Add the in-app warning before AI launches** |
| Children's understanding | A short, plain summary for under-16s at sign-up, and high-privacy defaults (analytics off until accepted: in place; community profile anonymous by default: in place) | Reduced | **Write the summary** |
| Wrong family sees a child's data | Database functions check every request; single-use family codes; tests in `tests/learn-db.test.mjs` | Reduced | Built; **migration not applied** |
| Teacher account takeover | Turn on leaked-password protection in Supabase; offer two-step sign-in to staff | Reduced | **To do** |
| Disclosure of harm | Help lines shown on the writer's device; **the school must name who reads pupils' work and messages, and how fast** | Partly reduced | **To agree with each school** |
| Children's data requests | In-app download for pupils and parents | Reduced | Built |
| Retention | Account closure from the app, not only by email | Reduced | **Build when possible** |
| Leaderboard rows | `leaderboard` now returns only the caller's own row and one unnamed total (`20261231130000_leaderboard_totals_only.sql`) | Removed | **Built; apply the migration** |

## 6. Sign-off

| Item | Name / date | Notes |
|---|---|---|
| Measures approved by | | |
| Residual risks approved by | | If any risk stays high, the ICO must be consulted before going ahead |
| DPO advice | Not required (a sole trader whose core activity isn't large-scale monitoring or special category processing); recorded here | |
| Review date | | At least yearly, and before Gradify AI or any new community feature launches |
