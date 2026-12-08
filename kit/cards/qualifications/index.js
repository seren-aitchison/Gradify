// The Qualifications card: the academic profile (kit/data/academic.js) and the deadlines that come with it.
import { face } from "../shared/face.js";

export function qualificationsFace({ offering = null, deadline = null } = {}) {
  if (deadline) return face(`${deadline.title}: ${deadline.days === 0 ? "today" : deadline.days === 1 ? "tomorrow" : `in ${deadline.days} days`}`, "#/plan", { cta: "Open the plan" });
  if (offering) return face(`Your ${offering}`, "#/my", { cta: "Open" });
  return face("Add what you're studying for", "#/academic", { cta: "Add it" });
}
export { qualificationsFace as todayFace };
