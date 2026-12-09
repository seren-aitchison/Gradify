// The Career card (packet P40; strategy minutes §10: "the next move: a coach", against Qualifications, "the record").
// Its screen is #/career (kit/app/career-views.js): the AI Interview Mirror, 60-second story drafts from the wallet,
// and matching a role's needs against the record. Earned when there's qualification data (minutes §10 trigger).
// Behind a flag that starts off: the minutes (§9, R05) open Career only after 100+ weekly active learners have
// completed a pack, which is the owner's call (docs/strategy/BACKWARDS.md). The owner can preview it on one device with
// localStorage "gradify.flag.career" = "on".
import { face } from "../shared/face.js";

export const CAREER_ON = false;
export const careerOn = () => CAREER_ON || (() => { try { return globalThis.localStorage?.getItem("gradify.flag.career") === "on"; } catch { return false; } })();

/** Today's one action: practise the next answer, else draft the first. */
export function careerFace({ stories = [], items = 0 } = {}) {
  if (!items) return face("Add a qualification or answer some marked questions, then turn them into interview answers", "#/qualifications", { cta: "Open" });
  if (!stories.length) return face("Turn your record into a 60-second interview answer", "#/career", { cta: "Draft one", why: "Built only from what your record shows. You edit every word." });
  return face("Practise one interview question out loud", "#/career/mirror", { cta: "Start", why: "Feedback on how you said it, backed by your own record." });
}
export { careerFace as todayFace };
