// The veterinary diagram plan: one file per unit in kit/diagrams/plans/veterinary/, written by
// scripts/diagrams/veterinary/uNN.py (scripts/diagrams/specwriter.py). Rows: [lessonId, renderer, diagramId, what it shows],
// [lessonId, "reuse", diagramId, what it shows] for a diagram placed from another course (spec.also), or
// [lessonId, null, reason] for a lesson assessed without one. Run: node scripts/diagrams/coverage.mjs veterinary
import { PLAN as U01 } from "./veterinary/u01.mjs";
import { PLAN as U02 } from "./veterinary/u02.mjs";
import { PLAN as U03 } from "./veterinary/u03.mjs";
import { PLAN as U04 } from "./veterinary/u04.mjs";
import { PLAN as U05 } from "./veterinary/u05.mjs";
import { PLAN as U06 } from "./veterinary/u06.mjs";
import { PLAN as U07 } from "./veterinary/u07.mjs";
import { PLAN as U08 } from "./veterinary/u08.mjs";
import { PLAN as U09 } from "./veterinary/u09.mjs";
import { PLAN as U10 } from "./veterinary/u10.mjs";
import { PLAN as U11 } from "./veterinary/u11.mjs";
import { PLAN as U12 } from "./veterinary/u12.mjs";
export const NAME = "Veterinary";
export const PLAN = [...U01, ...U02, ...U03, ...U04, ...U05, ...U06, ...U07, ...U08, ...U09, ...U10, ...U11, ...U12];
