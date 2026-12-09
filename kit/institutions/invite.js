// What the person is told when an institution assigns a card, and the "Work" tag (strategy minutes §12, step 4).
// Plain, calm, no loss framing, no countdown pressure: a date, what they'd be sharing, and the choice. Pure.
import { seesLine } from "./grants.js";
import { daysBetween } from "./rules.js";

export const WORK_TAG = "Work";
const day = (d) => new Date(`${d}T12:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", timeZone: "UTC" });

/** The invitation, as shown and as sent as a notification. `institution` is the institution's name as it gave it. */
export function inviteCopy({ institution, card, due }) {
  return { title: `${institution} has assigned you a card`, body: `${card}${due ? `. Due ${day(due)}.` : "."}`,
    note: seesLine(), accept: "Accept", decline: "No thanks" };
}
/** The line on the card once it's in the wallet. Nothing about what's left to lose. */
export function dueLine({ due, status }, today = new Date().toISOString().slice(0, 10)) {
  if (status === "completed") return "Done";
  if (!due) return "";
  const n = daysBetween(today, due);
  return n < 0 ? `Was due ${day(due)}` : n === 0 ? "Due today" : n === 1 ? "Due tomorrow" : `Due ${day(due)}`;
}
/** Leaving, in words: what stops and what stays. */
export const LEAVE_COPY = { title: "Leave this institution", stops: "They stop seeing anything about you, straight away.", stays: "Your completion records stay in your wallet, and they're still yours." };
