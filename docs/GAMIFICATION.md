# Gamification: the Gradify game engine and the Journey page

> **Changed 8 December 2026 (strategy minutes §17, §19):** learners are only ever compared with themselves. Streaks,
> streak shields, "keep your streak" nudges, the weekly XP league and leaderboards are gone. Learners see **Momentum**
> instead ("12 of the last 14 days", where a miss takes one day off and nothing resets), plus Past Self and Personal Bests
> (`kit/game/self.js`, `tests/self.test.mjs`). Duels became co-op Pairs with one shared count, and club and group boards
> show one shared total and your own part of it. The streak sections below describe how the old run count is still
> worked out for records. No screen shows it as a chain to protect.

Written 7 November 2026. The engine is `kit/game/`, the page is `journey.html` (getgradify.com/journey.html), the styles are `kit/styles/game.css`, and the tests are `tests/game.test.mjs`.

## What existed

Before this, each course had its own game inside `kit/course/course.js`:
- an XP table;
- a level curve (level n needs 50·n·(n+1) XP);
- 8 badges;
- a weekly challenge;
- a day streak and a daily goal (the streak has since been retired for Momentum, see the table below);
- a simulated league with invented rivals.

Each course kept its own log of awards (`S.log` in `gradify.course.<slug>`). Each award is paid once:
- a question only on a first-try solve;
- a lesson once;
- a quiz once per pass.

Nothing tied the courses together.

## What this adds, without a second XP system

The engine **reads the courses' own logs** as the only record of learning XP. It does not count anything twice, and it keeps no competing ledger.

Its own rewards (quests, achievements, the daily challenge) go in one separate ledger, `gradify.game`. Each reward is keyed by what it is for, and a key can be paid only once:
- `quest:2026-11-07:lessons`;
- `ach:scholar`;
- `challenge:2026-11-07`.

So reloading a page, repeating a request or opening a second tab can't pay the same reward twice. The tests check this, including after the ledger is saved and reloaded.

| Feature | Where | How it works |
|---|---|---|
| XP and levels | `engine.js` | Total XP = every course's log plus paid game rewards. It uses the course engine's own level curve; a test checks they are identical. Shows level, XP, today's gain and XP to the next level. |
| Ranks | `engine.js` `RANKS`, `RANK_TITLES` | Eight named ranks by level: Novice to Luminary. A subject can rename them without changing the thresholds. History's run Chronicler, Archivist and so on to Laureate of History; maths and law have their own titles. |
| Momentum | `engine.js` `momentumOf`, `habits().momentum` | A trend, never a chain: the days learned out of the last 14 ("9 of the last 14 days"), with the fortnight before for context. A day counts when the learner earns learning XP; game rewards don't count. A quiet day nudges the number, it never resets it to zero, and no screen, widget, notification or share card is loss-framed. Streaks were retired as a user-facing mechanic (roadmap P18; strategy minutes §17, §19, §35). |
| Stored run (not shown) | `engine.js` `habits` | `streak`, `best`, `restBank` and `restDays` are still worked out so saved data and the older badges (`consistency`, `streak-30`, `streak-100`, course `streak3/7/30`, trophies `streak7/30`) keep working and nobody loses what they earned. Nothing displays them and nothing nudges on them. |
| Goals | `engine.js` | Flexible daily goal (20 to 120 XP), and a weekly goal of five days at the daily goal, so two days off are normal. |
| Learning calendar and records | `engine.js`, `journey.js` | A twelve-week heatmap with rest days marked. Records: days learned, best day, best week and consistent weeks (three or more study days). |
| Daily and weekly quests | `quests.js` | Built from the learner's courses and evidence. A quest is only offered if it can be done: no "complete two lessons" when all are done, and no weak-topic quest without a measured weakness. Weaknesses come from `kit/learning/targets.js` (Target my weaknesses), imported, not copied. After three or more days away, the quests are gentler. |
| Personalisation | `quests.js` `nextSteps` | One or two clear next steps, from evidence: a gentle route back after time away, a weak foundation first, the quiz after a finished module, a stretch when recent answers are 85% or more right, otherwise the next lesson in the most recently studied subject. |
| Achievements | `achievements.js` | A registry (`registerAchievement`) of 17 achievements in four groups, including First Steps, Curious Mind, Scholar, Consistency, Perfectionist, Comeback, Deep Focus, Explorer and Mastery. Each has a name, description, condition, XP, icon, tier and progress shown on locked ones. Mastery uses the shared mastery engine. Comeback needs early answers mostly wrong, then later ones mostly right. |
| Daily challenge | `challenges.js` | A registry (`registerChallenge`) of kinds:<br>• **Weakness recovery** comes first when there's a measured weakness. It uses `practiceSet` from `targets.js`.<br>• **Speed round:** five questions in 90 seconds, from completed lessons.<br>• **Mixed revision.**<br>• **History chronology:** four dated events to put in order, built from established, single-year evidence lines in the history notes.<br>The challenge is stable for the day and pays up to 50 XP once a day. Questions render and mark with the shared question engine. |
| Journey page | `journey.js`, `journey.html` | Level ring, XP, +today, XP to next level and rank; Momentum; daily goal ring and goals met this week; achievements; active and claimable quests; next steps; today's and this week's quests; the daily challenge; subjects with rank, level and lesson progress; next achievement; calendar; personal records; recent rewards; the full collection. |
| Reward moments | `journey.js`, `game.css` | XP toasts in one polite live region (at most three), achievement unlock animation and a level-up dialog. They are short, dismissible with Escape, and still under `prefers-reduced-motion`. |

**Anti-farming:**
- Learning XP is only what the course engine already pays, once per question, lesson or pass.
- Quests read real activity: attempts, lessons and labs.
- Achievements are computed from evidence each time.
- Game rewards don't feed Momentum or goals, so they can't inflate the habit numbers.

**Tested:**
- `tests/game.test.mjs` (9 tests): level curve parity with the course engine; ranks; XP across courses; Momentum (a miss adjusts the line, never resets it) and the stored run; goals, calendar and records; pay-once, including after a reload; quest adaptation and completion; achievement conditions, progress, the registry and comeback; the history chronology challenge, stable per day and marked by the shared engine.
- `tests/momentum.test.mjs`: no streak nudge or inbox item, Momentum shown on the widget, journey and dots, share card pills and daily brief free of streak and loss wording, and a scan that no user-facing string in the UI source says "streak".
- **Browser:** an invented two-subject learner across ten days. Rendering, claiming and reload with no duplicate XP, achievement unlocks, the challenge, phone width, named controls, and focus visible on the first 20 tab stops.

## Social: what was decided

The course "league" is simulated: its rivals are invented, and the page says so. There is no friends graph in the backend, and many learners are under 18. I built **personal bests** (best day, best week, days learned) and no public or friends leaderboard.

A safe friends leaderboard needs:
- an opt-in setting, off by default and unavailable to under-18 accounts unless a parent or school enables it;
- a `friendships` table with mutual consent and row-level security;
- a weekly XP view that exposes only display name and weekly XP to accepted friends.

That's a backend change for the owner to approve. It isn't in this release.

## Integration with the course pages (applied 8 November 2026)

Target my weaknesses had landed on `main`, and no open branch touched `kit/course/course.js`, so the integration was applied. `kit/learning/targets.js` and the weakness code in `course.js` are unchanged.

1. **One level curve.** `course.js`, the study app (`kit/app/main.js`) and LifeOS (`kit/lifeos/mine.js`) all take `levelOf` from `kit/game/engine.js`. The study app and LifeOS previously used a different curve, √(xp/50), so the same learner saw three level numbers. LifeOS now shows the engine's rank names. A test fails if any page defines its own curve again.
2. **Momentum in the course pages.** Course pages show Momentum from `habits().momentum` (days learned in the last 14). The stored run is still read for the older badges; existing XP records are read as they are and nothing is rewritten.
3. **Journey links.** A "Your journey" card sits in every course sidebar, and every My progress page links to it.
4. **Account sync.** When signed in, the Journey logs each paid game reward to the account as an activity row of kind `game-<reward key>`.
   - It skips rewards already synced from this device, and rewards the account already holds (from another device).
   - Migration `20261107120000_game_rewards.sql` adds a unique index on `(user_id, kind)` for game rewards, so the database refuses a second payment even when two tabs sync at once.
   - The migration applies and verifies on real PostgreSQL in `tests/pg-rehearsal.test.mjs`.
   - It reaches the live database only when the owner runs the migrations (docs/BACKEND-STATUS.md).

## Topic quests and the mastery system (19 November 2026)

- **Topic quest** (`topicQuest` in `kit/game/quests.js`): one topic a day, the module of the learner's next open lesson,
  in three steps that each need learning evidence from that topic today: *Understand* (finish a lesson in it, +25),
  *Remember* (10 correct flashcard recalls, +35) and *Apply* (80% or more across 5 of its questions, +40). Keys hold
  the day, course and unit, so each step pays once, through the same ledger as every other quest (`claim`). Shown on
  each course's Home and on the Journey. Nothing pays for time on the page or lessons merely opened.
- **Mastery levels** (`kit/learning/mastery-map.js`): every chapter is Not started, Learning, Practising, Proficient or
  Mastered, from the lesson statuses in `kit/learning/topic-status.js`; slipping answers flag it Needs revision.
- **No inflation**: only a first try at a question counts towards mastery and the topic quest (trying options until one
  is right is practice, not evidence; a fresh sitting later is a new first try). A lesson needs right answers across
  three or more distinct questions, a chapter needs most of its lessons mastered, and the quest counts distinct
  questions and cards, so repeating a narrow set can't master anything. Topic quest XP goes through the same `claim`
  ledger as every quest (`tests/mastery-map.test.mjs`).
- **The world grows with mastery**: on a subject site's map (`kit/earth/subject-map.js` courseWorld), regions glow by the
  mean mastery of their chapters and mastered chapters become landmarks, so the world reflects learning, not time.



## Streaks retired (P18)

Streaks are no longer a user-facing mechanic. The strategy minutes (§17, §19, §35) retract Duolingo-style streaks: loss-framed chains cause "gamified obligation" and "streak panic". What changed:

- **Notifications.** The "Streak at risk" nudge is gone from `kit/intel/nudges.js` and its server copy `supabase/functions/_shared/nudges.js` (kept identical by `npm run sync`), and the "Keep your N-day streak" inbox item is gone from `kit/intel/inbox.js`. A saved `kinds.streak` preference or a streak item saved by an older version is ignored, not deleted.
- **Screens.** The Today widget (id `s-streak` is kept so saved boards still load) is now "Momentum"; the session-complete card, Journey, course pages, LifeOS, flashcard home, habits and the Dots board show Momentum ("9 of the last 14 days") instead of a day count, "best streak" or "keep it" copy. Rest-day banks and streak shields are no longer shown or announced; days set aside count as on.
- **Share cards.** The Dots sticker pill reads "9 of 14 days", and the poster and daily brief no longer carry a streak.
- **Stored data.** Nothing is deleted. `streak`, `best`, `restBank`, `D.freeze` and achievement ids such as `streak-30` stay in storage and in the engine so earned badges and old saves keep working.
- **Not changed here.** The marketing and SEO pages under `features/` (including the "Streaks" entry in `kit/data/features.js`), campaign copy and the generated course JSON still use the word; they are tracked separately.
