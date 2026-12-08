// The Habits card: the habits board on the Journey page (kit/game/habits-view.js). Today's one action.
import { face } from "../shared/face.js";

export function habitsFace({ due = 0, done = 0 } = {}) {
  if (due) return face(`Today: ${due} ${due === 1 ? "habit" : "habits"} to tick off`, "journey.html#habits", { cta: "Open habits" });
  return face(done ? "Today's habits are done" : "Pick one small habit to start with", "journey.html#habits", { cta: done ? "See the board" : "Choose one" });
}
export { habitsFace as todayFace };
