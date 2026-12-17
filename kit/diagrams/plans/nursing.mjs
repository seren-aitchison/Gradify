// The nursing diagram plan: one file per unit in kit/diagrams/plans/nursing/, written by
// scripts/diagrams/nursing/uNN.py (scripts/diagrams/specwriter.py). Rows: [lessonId, renderer, diagramId, what it shows],
// [lessonId, "reuse", diagramId, what it shows] for a diagram placed from another course (spec.also), or
// [lessonId, null, reason] for a lesson assessed without one. Run: node scripts/diagrams/coverage.mjs nursing
import { PLAN as U01 } from "./nursing/u01.mjs";
import { PLAN as U02 } from "./nursing/u02.mjs";
import { PLAN as U03 } from "./nursing/u03.mjs";
import { PLAN as U04 } from "./nursing/u04.mjs";
import { PLAN as U05 } from "./nursing/u05.mjs";
import { PLAN as U06 } from "./nursing/u06.mjs";
import { PLAN as U07 } from "./nursing/u07.mjs";
import { PLAN as U08 } from "./nursing/u08.mjs";
import { PLAN as U09 } from "./nursing/u09.mjs";
import { PLAN as U10 } from "./nursing/u10.mjs";
import { PLAN as U11 } from "./nursing/u11.mjs";
import { PLAN as U12 } from "./nursing/u12.mjs";
import { PLAN as U13 } from "./nursing/u13.mjs";
import { PLAN as U14 } from "./nursing/u14.mjs";
import { PLAN as U15 } from "./nursing/u15.mjs";
import { PLAN as U16 } from "./nursing/u16.mjs";
import { PLAN as U17 } from "./nursing/u17.mjs";
export const NAME = "Nursing";
export const PLAN = [...U01, ...U02, ...U03, ...U04, ...U05, ...U06, ...U07, ...U08, ...U09, ...U10, ...U11, ...U12, ...U13, ...U14, ...U15, ...U16, ...U17];
