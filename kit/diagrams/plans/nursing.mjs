// The nursing diagram plan: one file per unit in kit/diagrams/plans/nursing/, written by
// scripts/diagrams/nursing/uNN.py (scripts/diagrams/specwriter.py). Rows: [lessonId, renderer, diagramId, what it shows],
// [lessonId, "reuse", diagramId, what it shows] for a diagram placed from another course (spec.also), or
// [lessonId, null, reason] for a lesson assessed without one. Run: node scripts/diagrams/coverage.mjs nursing
import { PLAN as U01 } from "./nursing/u01.mjs";
import { PLAN as U02 } from "./nursing/u02.mjs";
import { PLAN as U03 } from "./nursing/u03.mjs";
export const NAME = "Nursing";
export const PLAN = [...U01, ...U02, ...U03];
