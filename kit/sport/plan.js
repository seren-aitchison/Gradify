// Fitness plan: when the goal weight is reached at a chosen rate, and which days of the first week hold a workout.
// Pure functions (no DOM, no storage). The goal date is a CALCULATION from the weight, the goal and the weekly rate the
// learner picks, not a prediction: real weight moves unevenly, so the screen says "about" and shows the sum.

/** Weekly rates offered, in kg a week. Never more than 1% of body weight a week when losing; gaining is slower. */
export const RATES = [0.25, 0.5, 0.75, 1];
export const maxRate = (kg, losing) => Math.max(0.25, Math.round(Math.min(1, kg * (losing ? 0.01 : 0.005)) * 4) / 4);

/** { weeks, date, kgToGo, losing, rate } from today's weight, the goal and a weekly rate; null without both weights. */
export function goalDate({ kg, goal, rate = 0.5, at = Date.now() } = {}) {
  kg = Number(kg); goal = Number(goal); rate = Number(rate);
  if (!(kg > 0) || !(goal > 0) || !(rate > 0) || kg === goal) return null;
  const losing = goal < kg, r = Math.min(rate, maxRate(kg, losing)), toGo = Math.abs(kg - goal), weeks = Math.ceil(toGo / r);
  return { weeks, date: new Date(at + weeks * 7 * 864e5), kgToGo: Math.round(toGo * 10) / 10, losing, rate: r };
}

/** Days of the week (0 = the day you start) that hold a workout: spaced out, never more than two in a row. */
const SPACING = { 1: [0], 2: [0, 3], 3: [0, 2, 4], 4: [0, 1, 3, 5], 5: [0, 1, 3, 4, 5], 6: [0, 1, 2, 4, 5, 6] };
export const firstWeek = ({ perWeek = 3, start = new Date() } = {}) => {
  const n = Math.min(6, Math.max(1, Math.round(perWeek))), on = new Set(SPACING[n]);
  return Array.from({ length: 7 }, (_, i) => ({ i, date: new Date(+start + i * 864e5), workout: on.has(i) }));
};
