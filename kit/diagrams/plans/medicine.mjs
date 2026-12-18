// The medicine diagram plan: one file per unit in kit/diagrams/plans/medicine/, written by
// scripts/diagrams/medicine/uNN.py (scripts/diagrams/specwriter.py). Rows: [lessonId, renderer, diagramId, what it shows],
// [lessonId, "reuse", diagramId, what it shows] for a diagram placed from another course (spec.also), or
// [lessonId, null, reason] for a lesson assessed without one. Run: node scripts/diagrams/coverage.mjs medicine
import { PLAN as U01 } from "./medicine/u01.mjs";
import { PLAN as U02 } from "./medicine/u02.mjs";
import { PLAN as U03 } from "./medicine/u03.mjs";
import { PLAN as U04 } from "./medicine/u04.mjs";
import { PLAN as U05 } from "./medicine/u05.mjs";
import { PLAN as U06 } from "./medicine/u06.mjs";
import { PLAN as U07 } from "./medicine/u07.mjs";
import { PLAN as U08 } from "./medicine/u08.mjs";
import { PLAN as U09 } from "./medicine/u09.mjs";
export const NAME = "Medicine";
export const PLAN = [...U01, ...U02, ...U03, ...U04, ...U05, ...U06, ...U07, ...U08, ...U09];
