// Institutions: the rules and words shared by the admin page (institution.html) and the learner's Work screen (#/work).
// Pure: no DOM, no network. The server (supabase/migrations/20261221120000_institutions.sql) enforces every rule here
// again; this module only decides what to show and how to say it.
// The institution is a guest in the learner's wallet (strategy minutes §12, rule R09): it sees only the member's
// chosen name, the cards it assigned, each card's status and a timestamp, and what the learner chooses to submit.

// Seats, invoices and a data processing agreement: an owner decision (docs/strategy/BACKWARDS.md, batch 9). Off, the
// admin page says the pilot is free and offers no contract; nothing is charged anywhere.
export const CONTRACTS_ON = false;

export const KINDS = { school: "School", college: "College", university: "University", employer: "Employer", other: "Other organisation" };

/** What an institution can see, in the learner's words: shown before they say yes, and on the Work screen. */
export const SEES = [
  "The name you give them here",
  "The cards they assign you",
  "Whether each card is waiting, accepted, done or not taken on, and when that changed",
  "Anything you choose to submit when you finish a card (you can take it back)",
];
/** The same list, in the admin's words (institution.html). */
export const ADMIN_SEES = [
  "The name each member chose to show you",
  "The cards you assign them",
  "Whether each card is waiting, accepted, done or not taken on, and when that changed",
  "Anything they choose to submit when they finish a card (they can take it back)",
];
export const NEVER_SEES = "Never your other cards, your study, your notes, your scores, your email or anything else in Gradify.";
export const LEAVE_LINE = "If you leave, they lose access straight away. Everything you completed stays on your record.";

/** The admin's words for a card's status (the dashboard only ever gets these five). */
export const ADMIN_STATUS = {
  offered: "Waiting for them",
  accepted: "Accepted",
  declined: "Not taken on",
  done: "Done",
  expired: "Expired",
};

const REASONS = {
  "signed out": "Sign in first.",
  offline: "This needs an account and a connection.",
  forbidden: "You can't do that for this institution.",
  expired: "That code has been used or has expired. Ask for a new one.",
  consent: "Tick the box to say yes first.",
  junior: "This isn't available on JuniorGradify.",
  already: "You're already a member.",
  name: "Add a name.",
  title: "Give the card a title.",
  "done rule": "Say what counts as done.",
  "valid months": "Say how many months the training stays valid (1 to 120).",
  "too many": "That's the limit for now.",
  missing: "That isn't there any more.",
  "not accepted": "Accept the card first.",
};
export const reasonText = (r) => REASONS[r] || "That didn't work just now. Try again in a moment.";

/** A one-time code as typed: letters and digits only, upper case. */
export const cleanCode = (s) => String(s || "").toUpperCase().replace(/[^0-9A-F]/g, "").slice(0, 10);

/** The template form, checked before it's sent. */
export function templateFrom(f = {}) {
  const clean = (s, n) => String(s || "").replace(/[<>]/g, "").trim().slice(0, n);
  const kind = f.kind === "compliance" ? "compliance" : "task";
  const months = kind === "compliance" ? Number(f.valid_months) : null;
  const t = { title: clean(f.title, 80), done_rule: clean(f.done_rule, 400), due_date: /^\d{4}-\d{2}-\d{2}$/.test(f.due_date || "") ? f.due_date : null, kind, valid_months: months };
  const problem = t.title.length < 2 ? "title" : t.done_rule.length < 2 ? "done rule" : kind === "compliance" && !(Number.isInteger(months) && months >= 1 && months <= 120) ? "valid months" : null;
  return { template: t, problem };
}

/** The dashboard as a grid: one row per member, one column per template, each cell a card's status and time. */
export function dashboardGrid(dash = {}) {
  const members = dash.members || [], templates = dash.templates || [], cards = dash.cards || [];
  const byMember = new Map(members.map((m) => [m.id, new Map()]));
  const titleToTemplate = new Map(templates.map((t) => [t.title, t.id]));
  for (const c of cards) {
    const row = byMember.get(c.member); if (!row) continue;
    const tid = titleToTemplate.get(c.card) || c.card;
    const prev = row.get(tid);
    if (!prev || Date.parse(c.at) > Date.parse(prev.at)) row.set(tid, c);
  }
  return { columns: templates.map((t) => ({ id: t.id, title: t.title, kind: t.kind, due_date: t.due_date })),
    rows: members.map((m) => ({ id: m.id, name: m.name, cells: templates.map((t) => byMember.get(m.id).get(t.id) || null) })) };
}

/** Counts per template for the admin (no ranking of people, no percentages of anyone). */
export function templateSummary(dash = {}) {
  const out = {};
  for (const t of dash.templates || []) out[t.id] = { offered: 0, accepted: 0, declined: 0, done: 0, expired: 0 };
  const ids = new Map((dash.templates || []).map((t) => [t.title, t.id]));
  for (const c of dash.cards || []) { const id = ids.get(c.card); if (id && out[id] && c.status in out[id]) out[id][c.status]++; }
  return out;
}
