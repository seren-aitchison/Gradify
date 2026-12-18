// The medicine diagram plan: one file per unit in kit/diagrams/plans/medicine/, written by
// scripts/diagrams/medicine/uNN.py (scripts/diagrams/specwriter.py); this index by scripts/diagrams/plan-index.py.
// Run: node scripts/diagrams/coverage.mjs medicine
import { PLAN as U01 } from "./medicine/u01.mjs";
import { PLAN as U02 } from "./medicine/u02.mjs";
import { PLAN as U03 } from "./medicine/u03.mjs";
export const NAME = "Medicine";
export const PLAN = [...U01, ...U02, ...U03];
