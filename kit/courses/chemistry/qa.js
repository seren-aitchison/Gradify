import { PUBLISHED } from "./published.js";   // lessons published by the content engine (scripts/content/publish.mjs)
// SciGradify Chemistry quality assurance record, one entry per written school. The stages (docs/CURRICULUM_QA.md):
//   written   — notes exist for every planned lesson (derived from course.js `written`)
//   tested    — technical checks pass (derived: npm test + npm run qa)
//   reviewed  — a structured content review against the checklist is complete; record who, when, findings
//   sources   — every factual claim and figure checked against the lesson's cited sources
//   signoff   — a qualified subject expert (a university chemistry lecturer or experienced teacher) has approved it
// A school is "ready for publication" only when all five are complete; until then the course labels it a
// draft. Record facts, never aspirations: leave a stage null until it has actually happened.
export const QA = {
  u20: { standard: 2, reviewed: null, sources: null, signoff: null },
  u18: { standard: 2, reviewed: null, sources: null, signoff: null },
  u19: { standard: 2, reviewed: null, sources: null, signoff: null },
  u17: { standard: 2, reviewed: null, sources: null, signoff: null },
  u16: { standard: 2, reviewed: null, sources: null, signoff: null },
  u15: { standard: 2, reviewed: null, sources: null, signoff: null },
  u14: { standard: 2, reviewed: null, sources: null, signoff: null },
  u13: { standard: 2, reviewed: null, sources: null, signoff: null },
  u12: { standard: 2, reviewed: null, sources: null, signoff: null },
  u11: { standard: 2, reviewed: null, sources: null, signoff: null },
  u10: { standard: 2, reviewed: null, sources: null, signoff: null },
  u09: { standard: 2, reviewed: null, sources: null, signoff: null },
  u08: { standard: 2, reviewed: null, sources: null, signoff: null },
  u07: { standard: 2, reviewed: null, sources: null, signoff: null },
  u06: { standard: 2, reviewed: null, sources: null, signoff: null },
  u05: { standard: 2, reviewed: null, sources: null, signoff: null },
  u04: { standard: 2, reviewed: null, sources: null, signoff: null },
  u03: { standard: 2, reviewed: null, sources: null, signoff: null },
  // written to standard 2; checks pending
  u01: { standard: 2, reviewed: null, sources: null, signoff: null },
  u02: { standard: 2, reviewed: null, sources: null, signoff: null },
};
if (PUBLISHED.id) QA[PUBLISHED.id] = PUBLISHED.qa;
