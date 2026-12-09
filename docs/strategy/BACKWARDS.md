# Built backwards: status notes

One section per task. This file is written by the session that builds the strategy minutes from the end backwards.

## Gradify Intelligence, the rest of the catalogue (minutes §29, thresholds §35)

**Already built before this task** (kept, not rebuilt): Morning Door, Restart, Return Loop, Re-entry Ramp, Wind Down,
Tomorrow Preview, Reset, Quiet Mode, 10-second win (`kit/intel/daily.js`, `nudges.js`); Compass, Compass Memory, Quiet
Insight lines, Seasons and Fallows (`kit/wallet/`); Knowledge and Dependency graphs, invisible spaced repetition, Why
This Now, Impact ranking, Readiness, Trajectory (`kit/intel/memory.js`, `debt.js`, `graph.js`, `priority.js`,
`readiness.js`); the plan-versus-actual Calibration (`calibrate.js`); weekday habit patterns (`kit/game/habits.js`).

**Built now** (pure, tested in `tests/intelligence-rest.test.mjs`, aggregated by `kit/intel/signals.js`, shown on Today by
`kit/app/signals-views.js`): State Detection, Friction Detector, Unblock Engine (`state.js`); Adaptive Pace, peak-window
offer, Fade, Minimum Effective Dose, Micro-Goal weekly logic (`pace.js`); Load Balance, Time Debt, Recovery Intelligence,
One Thing Filter, Goal Gradient, Confidence Calibration (`load.js`); Pattern Mirror, Learning Fingerprint (decay,
error type, recovery speed, transfer), Latent Goal (`patterns.js`); the Calibration session (`calsession.js`).

**Rules held in code** (`offers.js`): one offer at a time; told beats inferred (`toldOf`); every inference is a question
with "Tap and tell me I'm wrong" and a "wrong" answer rests it 60 days; numbers only under "Why?"; no "I noticed"; nothing
leaves the device (answers are saved on the learner's own profile, no analytics events); Load Balance never removes a
card (a pause shows "Nothing is lost" and a Resume button); a day's minutes can only be lowered by what the learner agreed to.

**Thresholds as built** are in each file's header (for example Load Balance: 3+ cards and two signs; Fade: three weeks at
90%+; Micro-Goal: 5 sessions of 5 to 10 minutes). The owner can tune them.

**Not built** (listed honestly): Recovery Loop and Recovery Curve, Rhythm Map-driven Life Admin placement, Opportunity
Window beyond the door time, Temporal Empathy, Priority Whisper/Opportunity Cost/Confidence Mirror copy, Counterfactual,
Effort Curve, Trajectory copy, Serendipity, Cross-Card Synthesis, Goal Drift, Forgetting to Remember, Recalibration,
Generosity. "Habits at 100% vs 5 at 60%" dose comparison needs per-week habit data. The pace "optional review" label
(`optionalLabel`) is written and tested but not drawn in the planner.

**Flagged off or partial:**
- Regenerating a card's explanation needs Gradify AI: Today passes `ai: false`, so the card offer shows the source line
  instead. Turn it on by passing the AI switch into `signalsOf` in `renderToday` once the AI cost model is approved.
- Friction's "habit always skipped on a weekday" and Load Balance's skipped-habits sign need the habit patterns passed in
  (`habits` in `signalsOf`); Today does not pass them yet.
- The Calibration session's diagram-versus-text step is skipped (`format: null`) because cards carry no diagram yet.
- Live State Detection runs on Today (latest session) and in card ordering through Adaptive Pace; it is not yet a live
  in-session overlay.

**Owner must:** decide the thresholds; decide whether these offers should sit behind Pro (they are ungated now); no
migrations, keys or deploys are needed. `sw.js` SHELL lists the new files.
