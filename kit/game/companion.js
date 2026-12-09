// The companion (strategy minutes §25, rule R48; docs/strategy/ROADMAP.md P57). Pure: no DOM, no storage.
// A mirror of rhythm, not a pet that needs feeding. It gets tired when the learner is overloaded (the study-load
// signals from kit/app/cards-view.js loadSignals), calm when they're consistent, sleeps on a quiet day and wakes up
// after a break. It never dies, never gets sick, never sulks and never guilt-trips. Tap it for one line from the
// learner's own data, compared only with their own past, and never an inference stated as fact.
//   companion(signals) → { mood, line }      insight(signals) → one line
//   signals: loadSignals(...) plus { days14, quiet, away }
//     longDay, todayH, longestDayH, lateNights, streakDays (days in a row, used only as a load signal), examIn
export const MOODS = ["sleeping", "waking", "tired", "calm", "bright"];

/** Overloaded: a long day, three late nights this week, or a long unbroken run of days. Load, never diagnosis. */
export const overloaded = (s = {}) => Boolean(s.longDay) || (s.lateNights || 0) >= 3 || (s.streakDays || 0) >= 6;
/** Consistent: six or more of the last 14 days, without the overload. */
export const consistent = (s = {}) => (s.days14 || 0) >= 6 && !overloaded(s);

export function companion(s = {}) {
  if (s.quiet) return { mood: "sleeping", line: "Fast asleep. Quiet mode suits it." };
  if ((s.away || 0) >= 3) return { mood: "waking", line: "Just woken up, and glad of the company. No catching up needed." };
  if (overloaded(s)) {
    const why = s.longDay ? "Big day." : (s.lateNights || 0) >= 3 ? "A few late nights." : "A busy run of days.";
    return { mood: "tired", line: `${why} The companion is tired. A lighter day is allowed, and a 10-minute reset might help.` };
  }
  if (consistent(s)) return { mood: "calm", line: "Calm and steady. Whatever rhythm this is, it's working." };
  return { mood: "bright", line: "Here, no opinions today. Just company." };
}

const h1 = (n) => (Math.round(n * 10) / 10).toLocaleString("en-GB");
/** One line on tap: a fact from the learner's own data, or a kind one when there isn't one. */
export function insight(s = {}) {
  if (s.quiet) return "Quiet days don't count against anything.";
  if ((s.away || 0) >= 3) return "Everything you did before the break is still in your wallet.";
  if (s.longDay && s.todayH) return `About ${h1(s.todayH)} hours of reviews today. Your call whether that's enough for one day.`;
  if ((s.lateNights || 0) >= 3) return `${s.lateNights} nights this week ran past 11pm. An earlier session tomorrow is an option.`;
  if ((s.streakDays || 0) >= 6) return "Lots of days without a break lately. A day off keeps everything you've done.";
  if (s.examIn != null && s.examIn >= 0 && s.examIn <= 14) return `${s.examIn === 0 ? "The exam is today" : `${s.examIn} ${s.examIn === 1 ? "day" : "days"} to the exam`}. Steady beats heroic.`;
  if ((s.days14 || 0) > 0) return `You showed up on ${s.days14} of the last 14 days.`;
  return "Nothing to report. It's happy to sit here.";
}
