// The dentistry diagram plan: one file per unit in kit/diagrams/plans/dentistry/, written by
// scripts/diagrams/dentistry/uNN.py (scripts/diagrams/specwriter.py). Rows: [lessonId, renderer, diagramId, what it shows],
// [lessonId, "reuse", diagramId, what it shows] for a diagram placed from another course (spec.also), or
// [lessonId, null, reason] for a lesson assessed without one. Run: node scripts/diagrams/coverage.mjs dentistry
import { PLAN as U01 } from "./dentistry/u01.mjs";
import { PLAN as U02 } from "./dentistry/u02.mjs";
import { PLAN as U03 } from "./dentistry/u03.mjs";
import { PLAN as U04 } from "./dentistry/u04.mjs";
import { PLAN as U05 } from "./dentistry/u05.mjs";
import { PLAN as U06 } from "./dentistry/u06.mjs";
import { PLAN as U07 } from "./dentistry/u07.mjs";
import { PLAN as U08 } from "./dentistry/u08.mjs";
import { PLAN as U09 } from "./dentistry/u09.mjs";
import { PLAN as U10 } from "./dentistry/u10.mjs";
export const NAME = "Dentistry";
export const PLAN = [...U01, ...U02, ...U03, ...U04, ...U05, ...U06, ...U07, ...U08, ...U09, ...U10];
