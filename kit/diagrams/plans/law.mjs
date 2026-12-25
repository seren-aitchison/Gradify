// The law diagram plan: one file per unit in kit/diagrams/plans/law/, written by
// scripts/diagrams/law/uNN.py (scripts/diagrams/specwriter.py). Rows: [lessonId, renderer, diagramId, what it shows],
// [lessonId, "reuse", diagramId, what it shows] for a diagram placed from another course (spec.also), or
// [lessonId, null, reason] for a lesson assessed without one. Run: node scripts/diagrams/coverage.mjs law
import { PLAN as U01 } from "./law/u01.mjs";
export const NAME = "Law";
export const PLAN = [...U01];
