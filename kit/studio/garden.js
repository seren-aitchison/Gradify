// The Widget Garden (strategy minutes §24): what a home-screen widget would show. "The widget is a mirror, not a nag."
// It shows the next step (the default), a tiny canvas of your forest, a Momentum ring, a Past Self number, one card's ring,
// the last verified milestone, or a calm "Rest Day". Never a streak count, a red badge or "you haven't opened the app in X days".
// This file is the content only, drawn in the Studio as a preview. A web app can't put a widget on a phone's Home Screen: that
// needs the native app, so HOME_SCREEN_WIDGET stays false and the Studio says so plainly.
export const HOME_SCREEN_WIDGET = false;
export const GARDEN_KINDS = [
  { id: "next", name: "Next step", line: "The one thing to do next." },
  { id: "canvas", name: "Tiny canvas", line: "Your forest, small." },
  { id: "momentum", name: "Momentum", line: "How many of the last 14 days." },
  { id: "past-self", name: "Past self", line: "Your accuracy, against last month's." },
  { id: "ring", name: "Card ring", line: "One card's progress." },
  { id: "milestone", name: "Last milestone", line: "The last thing that was checked." },
  { id: "rest", name: "Rest Day", line: "Nothing, on purpose." },
];
/**
 * @param {string} kind  one of GARDEN_KINDS
 * @param {{ next?: { title: string, mins?: number }, momentum?: { n: number, of: number }, review?: { accuracy: number|null, month: { accuracy: number|null, answers: number } },
 *           trees?: number, ring?: { label: string, value: number }, milestone?: string, resting?: boolean }} d
 * @returns {{ kind, title, big: string, line: string, ring?: number }}
 */
export function gardenWidget(kind, d = {}) {
  if (d.resting || kind === "rest") return { kind: "rest", title: "Rest Day", big: "Rest", line: "Nothing today. That's part of the plan." };
  if (kind === "momentum" && d.momentum) return { kind, title: "Momentum", big: `${d.momentum.n} of ${d.momentum.of}`, line: "days in the last 14", ring: d.momentum.n / d.momentum.of };
  if (kind === "past-self" && d.review?.accuracy != null && d.review.month?.accuracy && d.review.month.answers >= 10) {
    const pct = Math.round(((d.review.accuracy - d.review.month.accuracy) / d.review.month.accuracy) * 100);
    return { kind, title: "Past self", big: `${pct >= 0 ? "+" : "−"}${Math.abs(pct)}%`, line: "accuracy, against the month before" };
  }
  if (kind === "canvas" && d.trees) return { kind, title: "Your forest", big: String(d.trees), line: d.trees === 1 ? "tree planted" : "trees planted" };
  if (kind === "ring" && d.ring) return { kind, title: d.ring.label, big: `${Math.round(d.ring.value * 100)}%`, line: "of this card", ring: d.ring.value };
  if (kind === "milestone" && d.milestone) return { kind, title: "Last milestone", big: "Checked", line: d.milestone };
  if (kind === "next" && d.next) return { kind, title: "Next", big: d.next.title, line: d.next.mins ? `About ${d.next.mins} min` : "When you're ready" };
  return { kind: "rest", title: "Rest Day", big: "Rest", line: "Nothing to show yet, and nothing owed." };
}
