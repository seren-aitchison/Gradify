# Learner intelligence: the centre of Gradify AI

Status: **the design, and the Phase 0 seams it rests on.** The learner intelligence service described here is not
built. What exists today is listed honestly below.

Gradify AI is not a set of AI tools that each keep their own idea of the learner. There is one learner, one record of
what they've done, one view of what they know and what to do next, and every feature (tutor, cards, exams, voice,
research, labs, Smart Plan) is a way of reading that view and adding to that record.

```
                what the learner does (answers, reviews, attempts, lessons, goals, time)
                                              │  written by the feature the learner used
                                              ▼
                       EVIDENCE  (append-only where it can be)
                                              │
                                              ▼
              LEARNER MODEL  (worked out, never typed in by a model)
              mastery · forgetting · gaps and prerequisites · pace · goals · preferences
                          │                                   │
                          ▼                                   ▼
          CONTEXT for a request (small, relevant)     NEXT ACTION (Smart Plan, reviews)
                          │
                          ▼
     ONE DOOR  ai_claim_for → model → ai_settle_for          (tutor, packs, exams, voice, research…)
                          │
                          ▼
          answer with sources  →  learner acts  →  new evidence
```

## Five rules

1. **Evidence comes from the learner.** An AI answer, explanation or generated card is content, never proof that the
   learner knows anything. Mastery moves when the learner answers. A test holds the AI functions to this
   (`tests/ai-entitlement.test.mjs`).
2. **The model is derived.** Mastery, forgetting and priorities are calculated from evidence, so they can be
   recalculated, explained ("why is this weak?") and corrected. A model's opinion of the learner is not stored as fact.
3. **Memory belongs to the learner.** Anything remembered that isn't evidence (a goal, a preference, "explain with
   examples") is visible, editable and deletable by them, and says where it came from.
4. **A feature gets only the context it needs.** A short, structured summary for this request, not the whole record.
   This is what keeps cost, privacy and prompt injection in hand.
5. **One door.** No feature calls a model another way, so entitlement, consent, cost, routing and reporting apply to
   all of them without being rebuilt.

## What exists today

| Part | Where | Gap |
|---|---|---|
| Evidence: card reviews, question attempts, lessons done | `reviews`, `assessment_attempts`, `course_progress`; classes in `kit/learning/evidence-class.js` | Three shapes; no single read across them on the server |
| What the learner is doing, on every device | `learner_state` (`docs/product/LEARNER-STATE.md`) | Sync needs its migration applied |
| Learner model: mastery, forgetting, targets, concepts | `kit/learning/`, `kit/intel/` | Runs in the browser, so only what the device has loaded |
| Next action | `kit/intel/planner.js`, `autopilot.js` | Not yet told by AI features what was taught |
| Context to the model | coach, degree and director tutor modes send summaries built in the browser | Each builds its own; most modes send none |
| One door, entitlement, consent, cost, reporting | `_shared/ai.js`, `20270101090000_ai_paid_only.sql` | Built in Phase 0 |

## What Phase 0 laid down

| Later capability | What it plugs into |
|---|---|
| Any new AI feature (voice, research, Course Brain, labs) | A row in `ai_features`, its modes in `ai_modes`, allowances in `ai_limits`. No schema change |
| Ultra-only features | A limit for `pro` and none for `plus`: the claim answers `not_in_plan` |
| Several models and routing | `ai_feature_models`, and `ai_plan_models` for a plan's own model. Routing by difficulty belongs inside the claim |
| Quality: finding wrong answers | `ai_feedback`, linked to the request, its mode and model |
| Citations | Required by the spec; not yet enforced for learner material (Course Brain, Phase 1) |
| Privacy | Versioned consent: sending something new (learner memory, a new provider) raises `consent_version` and asks again |

Not provided for yet, and needing their own design: live voice (a long session is not one claim and one settle),
background jobs (document ingestion that outlives a request), per-passage storage for Course Brain, shared workspaces
(consent and cost when one learner's material is another's context), and third-party integrations.

## Next (Phase 1)

1. **One evidence read.** A server view over the three evidence tables, keyed by the resource ids in
   `kit/core/resource.js`.
2. **One context builder.** `learnerContext(topic)` returning a small, versioned shape; every tutor mode uses it
   instead of building its own, and the learner can see exactly what it says.
3. **Memory the learner controls**, as `learner_state` entries.
4. **Course Brain passages** with page and timestamp positions, so an answer can cite them.

Each starts with a real consumer. No interface is added before a feature uses it.
