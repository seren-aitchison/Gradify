// The medicine diagram plan: one file per unit in kit/diagrams/plans/medicine/, written by
// scripts/diagrams/medicine/uNN.py (scripts/diagrams/specwriter.py). Rows: [lessonId, renderer, diagramId, what it shows],
// [lessonId, "reuse", diagramId, what it shows] for a diagram placed from another course (spec.also), or
// [lessonId, null, reason] for a lesson assessed without one. Run: node scripts/diagrams/coverage.mjs medicine
import { PLAN as U01 } from "./medicine/u01.mjs";
export const NAME = "Medicine";
export const PLAN = [...U01];
