// The card-level permission matrix: institution vs partner vs self (strategy minutes §12 offered it "as a follow-up
// spec"). Each card has its own access list; an institution can only ever read the one card it assigned, and only four
// fields of it (micro-segmentation: a breach in one card doesn't expose the others). Pure data plus one function.
//   yes      allowed
//   no       never
//   grant    only while a live grant covers it (kit/institutions/grants.js), which the person made by accepting
//   link     only the fields the holder picked on a Proof page they made, until it expires or they switch it off
//   planned  not built yet: the minutes describe it, the code doesn't do it
export const AUDIENCES = ["self", "partner", "institution"];
export const ACTIONS = {
  read_own_cards: { what: "Read all of the person's own cards", self: "yes", partner: "no", institution: "no" },
  read_assigned_card: { what: "Read the name, status and time of the card the institution assigned", self: "yes", partner: "no", institution: "grant" },
  read_other_cards: { what: "Read any other card (Learn, Habits, Wellbeing, Fitness, Life Admin, Qualifications)", self: "yes", partner: "no", institution: "no" },
  read_evidence_ledger: { what: "Read the evidence ledger (every event, with grades and metrics)", self: "yes", partner: "no", institution: "no" },
  read_usage_patterns: { what: "Read usage patterns: time on task, hours, which days, accuracy", self: "yes", partner: "no", institution: "no" },
  read_account_details: { what: "Read the account: user id, email, profile", self: "yes", partner: "no", institution: "no" },
  read_proof_fields: { what: "Read the fields the holder picked on a Proof page", self: "yes", partner: "link", institution: "no" },
  create_template: { what: "Create a card template and its deadline rule", self: "no", partner: "no", institution: "yes" },
  assign_to_group: { what: "Assign a card to a group and send the invitations", self: "no", partner: "no", institution: "yes" },
  set_assigned_deadline: { what: "Set or change the deadline on a card it assigned", self: "no", partner: "no", institution: "yes" },
  change_personal_deadline: { what: "Change a deadline the person set themselves", self: "yes", partner: "no", institution: "no" },
  accept_or_decline: { what: "Accept or decline an invitation", self: "yes", partner: "no", institution: "no" },
  revoke_grant: { what: "Switch an institution's access off, at any time", self: "yes", partner: "no", institution: "no" },
  complete_card: { what: "Mark an assigned card done", self: "yes", partner: "no", institution: "no" },
  keep_record_after_leaving: { what: "Keep the completion record after leaving the institution", self: "yes", partner: "no", institution: "no" },
  delete_record: { what: "Delete the person's completion record", self: "yes", partner: "no", institution: "no" },
  cosign_credential: { what: "Co-sign a credential (Evidence Grade: partner)", self: "no", partner: "planned", institution: "planned" },
};
/** Is it allowed? `via` says what's behind it: { grant } for the grant case, { link } for a live Proof link. */
export function can(audience, action, via = {}) {
  const a = ACTIONS[action]; if (!a || !AUDIENCES.includes(audience)) return false;
  const v = a[audience];
  if (v === "yes") return true;
  if (v === "grant") return Boolean(via.grant);
  if (v === "link") return Boolean(via.link);
  return false;
}
/** The matrix as table rows, for the admin page and the docs. */
export const matrixRows = () => Object.entries(ACTIONS).map(([id, a]) => ({ id, what: a.what, self: a.self, partner: a.partner, institution: a.institution }));
/** What an institution could ever read: every action it holds, and the card and fields they apply to. */
export const institutionReach = () => ({ card: "compliance", fields: ["name", "card", "status", "at"],
  actions: Object.entries(ACTIONS).filter(([, a]) => a.institution === "yes" || a.institution === "grant").map(([id]) => id) });
