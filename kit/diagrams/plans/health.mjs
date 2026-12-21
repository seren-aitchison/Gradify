// The health diagram plan: one file per unit in kit/diagrams/plans/health/, written by
// scripts/diagrams/health/uNN.py (scripts/diagrams/specwriter.py); this index by scripts/diagrams/plan-index.py.
// Run: node scripts/diagrams/coverage.mjs health
import { PLAN as U01 } from "./health/u01.mjs";
export const NAME = "Health and Wellbeing";
export const PLAN = [...U01];
