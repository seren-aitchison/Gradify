// The Career card (strategy minutes §10, §14, §32 Phase 4; docs/STRATEGY-BUILD-PLAN.md Phase 6). In one sentence, and the
// one that keeps it apart from Qualifications: Qualifications is the record of what you've earned; Career is the next
// move, and practice at saying what your evidence shows. Its screen is #/career (kit/app/career-views.js).
//   careerPrompt(ctx)   the "earned second card" line, offered when the record shows qualification data (state 3)
//   nextStep(ctx)       the Transition Engine's "one next step" for this card: one thing, never a list (§35)
//   careerFace(ctx)     today's one action for the card face
// The minutes overruled a transition-only Transition Engine (Gradify is a daily app), so there is no transition
// detector here: only the one next step, drawn from what the learner already has. Pure: no DOM, no storage.
import { face } from "../shared/face.js";

export const ONE_SENTENCE = "Qualifications is the record of what you've earned; Career is the next move and the practice for saying it.";

/** The contextual line for the second card (state 3 of the card selector), Learn to Career. */
export function careerPrompt(c = {}) {
  return c.course
    ? `You're revising for ${c.course} and you've added what you've earned. Want to turn that into answers you can give in an interview?`
    : "You've added what you've earned. Want to turn it into answers you can give in an interview?";
}

const inDays = (n) => (n === 0 ? "today" : n === 1 ? "tomorrow" : `in ${n} days`);

/**
 * The one next step, in this order, and only the first that applies:
 *  1. a job or apprenticeship deadline in the next 14 days: rehearse for it
 *  2. nothing in the record yet: add what you've earned (that's the raw material)
 *  3. no answer practised yet: practise one
 *  4. a published role that wants something you don't have yet: the shortest path to it
 *  5. the prompt you've practised least
 * @param {{ deadline?: {title, days}|null, items?: object[], stories?: object[], prompts?: object[], roleGap?: {role, path}|null }} ctx
 * @returns {{ action: string, href: string, cta: string, why: string, step: string }}
 */
export function nextStep({ deadline = null, items = [], stories = [], prompts = [], roleGap = null } = {}) {
  if (deadline && deadline.days >= 0 && deadline.days <= 14) return { step: "deadline", action: `${deadline.title}: ${inDays(deadline.days)}. Practise one answer first.`, href: "#/career#practise", cta: "Practise", why: "One answer you've said out loud is worth more than a dozen you've only read." };
  if (!items.length) return { step: "record", action: "Add what you've earned or made, so there's something to say", href: "#/qualifications", cta: "Add it", why: "Interview answers start from evidence. Yours comes from your packs, your marked answers and your qualifications." };
  if (!stories.length) return { step: "first", action: "Say one thing you've done, in 60 seconds", href: "#/career#practise", cta: "Practise", why: prompts[0] ? `Starting from: ${prompts[0].title || prompts[0].skill}.` : "" };
  if (roleGap?.path) return { step: "role", action: `For ${roleGap.role}: ${roleGap.path.action.charAt(0).toLowerCase()}${roleGap.path.action.slice(1)}`, href: roleGap.path.href, cta: "Open", why: roleGap.path.why };
  const next = prompts[0];
  return { step: "again", action: next ? `Next: ${next.skill}` : "Practise another answer", href: "#/career#practise", cta: "Practise", why: next ? `You've practised this one ${next.practised === 0 ? "least: not yet" : `${next.practised} ${next.practised === 1 ? "time" : "times"}`}.` : "" };
}

/** Today's one action on the card face. */
export function careerFace(ctx = {}) {
  const n = nextStep(ctx);
  return face(n.action, n.href, { cta: n.cta, why: n.why });
}
export { careerFace as todayFace };
