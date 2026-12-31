// The social layer's rules and words (docs/STRATEGY-BUILD-PLAN.md batch 8; strategy minutes, "social without the
// scoreboard"). Pure: no DOM, no network. The server (supabase/migrations/20261218130000_social_layer.sql) enforces
// every rule here again; this module only decides what to show and how to say it.
// Solo is the default and the best version: Anonymous is framed as a choice, not a lesser tier.

/** The visibility spectrum, most private first. One tap moves along it. */
export const MODES = {
  anonymous: { label: "Anonymous", line: "Your progress is yours. Share it when you're ready.", detail: "No profile, no Gradify ID, nothing anyone can find. Everything works exactly the same." },
  private_profile: { label: "Private profile", line: "A name and a mask, for the people you choose.", detail: "People you connect with by Gradify ID see your name and mask. You can give and receive props and join circles. Nothing you do is posted." },
  selective: { label: "Selective", line: "You pick, card by card, what your connections can see.", detail: "Like a private profile, plus Proof of Day from the cards you switch on. Everything else stays private." },
  public: { label: "Open to connections", line: "Your connections can see your Proof of Day from any card.", detail: "Still only people you've connected with. There is no public directory, no search and no follower count." },
};
export const MODE_ORDER = ["anonymous", "private_profile", "selective", "public"];

/** Who can send a connection request with your Gradify ID. */
export const STATUSES = {
  open: { label: "Open", line: "Anyone you give your code to can ask to connect." },
  circle: { label: "Circles only", line: "Only people who share a circle with you." },
  closed: { label: "Closed", line: "No new requests. Your connections stay." },
};

/** Props: effort, not outcome. No counts, gone after 48 hours. */
export const PROP_TAGS = {
  showed_up: { label: "Showed up", line: "for turning up today" },
  kept_going: { label: "Kept going", line: "for sticking with it" },
  breakthrough: { label: "Breakthrough", line: "for something that clicked" },
  reset: { label: "Good reset", line: "for coming back after a break" },
};
export const PROP_HOURS = 48;

/** Circle goals: one shared number, counted the same way for everyone. */
export const GOALS = {
  study_days: { label: "Study days", unit: (n) => `${n} study day${n === 1 ? "" : "s"}`, line: "Each day someone studies counts once for them." },
  sessions: { label: "Review sessions", unit: (n) => `${n} session${n === 1 ? "" : "s"}`, line: "Every finished review session (not practice) counts." },
  workouts: { label: "Workouts", unit: (n) => `${n} workout${n === 1 ? "" : "s"}`, line: "Every workout someone saves in Fitness counts. Only the total is shown." },
  packs: { label: "Study packs", unit: (n) => `${n} pack${n === 1 ? "" : "s"}`, line: "Every study pack made from notes counts." },
};
export const CIRCLE_SIZE = { min: 2, max: 10 };

/** Cards someone can choose to share in Selective mode. */
export const SHARE_CARDS = { learn: "Courses", habits: "Habits", fitness: "Fitness", wellbeing: "Wellbeing", qualifications: "Qualifications" };

// sites for children never show the social layer at all
const CHILD_SITES = /^(JuniorGradify)$/;
export const childSite = (site) => CHILD_SITES.test(String(site || ""));

/** Whether this person can post a Proof of Day from a card, and if not, why (in words to show). */
export function canPost(p, card = "learn") {
  if (!p || p.mode === "anonymous") return { ok: false, why: "Anonymous keeps everything to you. Choose Selective or Open to connections to post." };
  if (p.mode === "private_profile") return { ok: false, why: "A private profile doesn't post. Choose Selective or Open to connections to post." };
  if (!p.age_ok || !p.policy) return { ok: false, why: "Posting needs you to confirm you're 16 or over and to agree to the community policy." };
  if (p.mode === "selective" && (p.rules || {})[card] !== "connections") return { ok: false, why: `${SHARE_CARDS[card] || "This card"} is private. Switch it on under Selective to post from it.` };
  return { ok: true };
}

/** The caption the post writes for itself from a wallet item: what was done, never a score against anyone. */
export function proofCaption(item) {
  if (!item) return "";
  const t = String(item.title || "").trim().slice(0, 80), m = item.metrics || {};
  if (item.type === "pack_completed") return `Made a study pack${t ? `: ${t}` : ""}${m.items ? ` (${m.items} cards)` : ""}.`;
  if (item.type === "drill_completed") return `Finished a review session${t && t !== "Review session" ? ` on ${t}` : ""}${m.items ? `, ${m.items} cards` : ""}.`;
  if (item.type === "habit_done") return `Kept a habit${t ? `: ${t}` : ""}.`;
  if (item.type === "swipe") return `Worked through a Learn swipe${t ? ` on ${t}` : ""}.`;
  return t ? `${t}.` : "Showed up today.";
}

/** Server reasons in plain words. */
export const REASONS = {
  "signed out": "Sign in to use this.", offline: "This needs an account and a connection. Your study works without it.",
  anonymous: "You're anonymous right now. Choose a private profile or more to do this.", closed: "That person isn't taking requests right now.",
  expired: "That code has been used or has expired. Ask for a fresh one.", self: "That's your own code.",
  "too many": "You've reached the limit for now. Try again later.", name: "Pick a display name (2 to 30 characters).",
  mode: "Your visibility doesn't allow posting.", policy: "Confirm you're 16 or over and agree to the community policy first.",
  "private card": "That card is private under Selective.", photo: "That photo couldn't be used. Try another.",
  missing: "That circle doesn't exist or has ended.", full: "That circle is full (10 people).", "bad request": "Something didn't look right. Try again.",
};
export const reasonText = (r) => REASONS[r] || "That didn't work. Try again in a moment.";

/** A circle's shared bar: share of the goal, and the words under it. Never per person. */
export function circleBar(c) {
  const target = Math.max(1, Number(c.target) || 1), total = Math.max(0, Number(c.total) || 0), g = GOALS[c.goal] || GOALS.sessions;
  const pct = Math.min(100, Math.round((total / target) * 100));
  const done = Boolean(c.dissolved_at) || total >= target;
  const left = Math.max(0, Math.ceil((Date.parse(c.ends_at) - Date.now()) / 864e5));
  return { pct, done, line: done ? `Done: ${g.unit(total)} together. This circle has dissolved.` : `${g.unit(total)} of ${target} together${Number.isFinite(left) ? `, ${left} day${left === 1 ? "" : "s"} left` : ""}.` };
}

/** "3 hours ago" style, for things that fade. */
export function ago(at, now = Date.now()) {
  const m = Math.max(0, Math.round((now - Date.parse(at)) / 6e4));
  if (m < 60) return m <= 1 ? "just now" : `${m} minutes ago`;
  const h = Math.round(m / 60); return h < 24 ? `${h} hour${h === 1 ? "" : "s"} ago` : "yesterday";
}
