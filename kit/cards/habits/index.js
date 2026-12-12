// The Habits card: the Starter Board (./starter.js) on #/habits. Today's one action.
import { face } from "../shared/face.js";

export function habitsFace({ due = 0, done = 0 } = {}) {
  if (due) return face(`Today: ${due} small ${due === 1 ? "thing" : "things"} on the Starter Board`, "#/habits", { cta: "Open the board", why: "The bare minimum. No judgement." });
  return face(done ? "Today's board is done. Look at you." : "Your Starter Board is ready", "#/habits", { cta: done ? "See the board" : "Open it" });
}
export { habitsFace as todayFace };
