// The pharmacy diagram plan: one file per unit in kit/diagrams/plans/pharmacy/, written by
// scripts/diagrams/pharmacy/uNN.py (scripts/diagrams/specwriter.py). Rows: [lessonId, renderer, diagramId, what it shows],
// [lessonId, "reuse", diagramId, what it shows] for a diagram placed from another course (spec.also), or
// [lessonId, null, reason] for a lesson assessed without one. Run: node scripts/diagrams/coverage.mjs pharmacy
import { PLAN as U01 } from "./pharmacy/u01.mjs";
import { PLAN as U02 } from "./pharmacy/u02.mjs";
import { PLAN as U03 } from "./pharmacy/u03.mjs";
import { PLAN as U04 } from "./pharmacy/u04.mjs";
import { PLAN as U05 } from "./pharmacy/u05.mjs";
import { PLAN as U06 } from "./pharmacy/u06.mjs";
import { PLAN as U07 } from "./pharmacy/u07.mjs";
import { PLAN as U08 } from "./pharmacy/u08.mjs";
import { PLAN as U09 } from "./pharmacy/u09.mjs";
import { PLAN as U10 } from "./pharmacy/u10.mjs";
import { PLAN as U11 } from "./pharmacy/u11.mjs";
import { PLAN as U12 } from "./pharmacy/u12.mjs";
import { PLAN as U13 } from "./pharmacy/u13.mjs";
import { PLAN as U14 } from "./pharmacy/u14.mjs";
import { PLAN as U15 } from "./pharmacy/u15.mjs";
import { PLAN as U16 } from "./pharmacy/u16.mjs";
import { PLAN as U17 } from "./pharmacy/u17.mjs";
import { PLAN as U18 } from "./pharmacy/u18.mjs";
import { PLAN as U19 } from "./pharmacy/u19.mjs";
export const NAME = "Pharmacy";
export const PLAN = [...U01, ...U02, ...U03, ...U04, ...U05, ...U06, ...U07, ...U08, ...U09, ...U10, ...U11, ...U12, ...U13, ...U14, ...U15, ...U16, ...U17, ...U18, ...U19];
