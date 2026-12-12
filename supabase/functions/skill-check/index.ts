// Supabase Edge Function: skill-check (the Local Skills Exchange; strategy minutes §15, docs/STRATEGY-BUILD-PLAN.md Phase 7)
// Gradify verifies the skill, never the person or the event. Switched off until LOCAL_EXCHANGE=on.
//
// Learner actions (signed in, an adult, not on a children's site):
//   { action: "join" }                      confirm they're 18 or over (their own word; Gradify can't verify an age)
//   { action: "submit", submission, site? } evidence for one skill, cleaned by the same code the app uses
// Reviewer actions (the user ids in EXCHANGE_REVIEWERS only):
//   { action: "queue" }                     open submissions: the evidence and an id, never who sent it
//   { action: "review", id, met: [criterion ids], note? }   decide; all criteria met signs a credential,
//                                           saves it (the wallet and verify.html read it), and writes one ledger row
// Environment: LOCAL_EXCHANGE ("on"), EXCHANGE_REVIEWERS (comma-separated user ids), CREDENTIAL_SIGNING_JWK (as for
// issue-credential), SUPABASE_URL, SUPABASE_ANON_KEY, SUPABASE_SERVICE_ROLE_KEY, GRADIFY_ALLOWED_ORIGINS.
// Deploy: supabase functions deploy skill-check
import { createClient } from "npm:@supabase/supabase-js@2.117.0";
import { newSubmission, decide, criterionText, skillEvidence, CRITERIA } from "../_shared/skills.js";
import { skillCredentialFrom, importSigningKey, publicFromJwk, multikey, sign } from "../_shared/vc.js";

const ALLOWED = (Deno.env.get("GRADIFY_ALLOWED_ORIGINS") ?? "https://getgradify.com,http://localhost:8080").split(",");
const cors = (req: Request) => {
  const origin = req.headers.get("origin") ?? "";
  return { "Access-Control-Allow-Origin": ALLOWED.includes(origin) ? origin : ALLOWED[0], "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type", "Access-Control-Allow-Methods": "POST, OPTIONS", "Vary": "Origin" };
};
const json = (req: Request, body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { ...cors(req), "Content-Type": "application/json" } });
const CHILD_SITES = /^(JuniorGradify|YouthGradify)$/;

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors(req) });
  if (req.method !== "POST") return json(req, { error: "Use POST." }, 405);
  if (Deno.env.get("LOCAL_EXCHANGE") !== "on") return json(req, { error: "The Local Skills Exchange isn't switched on yet.", reason: "off" }, 503);
  const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_ANON_KEY")!, { global: { headers: { Authorization: req.headers.get("Authorization") ?? "" } } });
  const { data: { user } } = await db.auth.getUser();
  if (!user) return json(req, { error: "Sign in first.", reason: "signed_out" }, 401);
  let body: any;
  try { body = await req.json(); } catch { return json(req, { error: "Bad request." }, 400); }
  const admin = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
  const reviewers = (Deno.env.get("EXCHANGE_REVIEWERS") ?? "").split(",").map((s) => s.trim()).filter(Boolean);

  // ---------- reviewers ----------
  if (body.action === "queue" || body.action === "review") {
    if (!reviewers.includes(user.id)) return json(req, { error: "Not allowed." }, 403);
    if (body.action === "queue") {
      const { data } = await admin.from("skill_checks").select("id, skill, submission, submitted_at").eq("status", "submitted").order("submitted_at").limit(30);
      return json(req, { ok: true, criteria: CRITERIA, queue: data ?? [] });   // no user id, no email: the skill, not the person
    }
    const id = typeof body.id === "string" ? body.id : "";
    const { data: check } = await admin.from("skill_checks").select("*").eq("id", id).eq("status", "submitted").maybeSingle();
    if (!check) return json(req, { error: "That one isn't waiting for review." }, 404);
    if (check.user_id === user.id) return json(req, { error: "You can't review your own evidence." }, 403);
    const d = decide(Array.isArray(body.met) ? body.met : []);
    const note = typeof body.note === "string" ? body.note.replace(/[<>]/g, "").trim().slice(0, 600) : "";
    const missingNote = d.missing.map((m: string) => criterionText(m)).join(" ");
    if (d.status === "verified") {
      const raw = Deno.env.get("CREDENTIAL_SIGNING_JWK");
      if (!raw) return json(req, { error: "Signed credentials aren't set up yet.", reason: "not_set_up" }, 503);
      const jwk = JSON.parse(raw), cid = crypto.randomUUID();
      const vc = await sign(skillCredentialFrom({ skill: check.skill, criteria: d.met.map(criterionText), items: (check.submission.items ?? []).length, at: Date.now() }, { id: cid }), await importSigningKey(jwk));
      const { error: e1 } = await admin.from("credentials").insert({ id: cid, user_id: check.user_id, subject: null, credential: vc, valid_until: vc.validUntil, key: multikey(publicFromJwk(jwk)) });
      if (e1) return json(req, { error: "The credential couldn't be saved." }, 500);
      const row = skillEvidence({ id: check.id, skill: check.skill });
      await admin.from("learning_events").insert({ user_id: check.user_id, event: row.event, card: row.card, grade: row.grade, ref: row.ref, source: row.source, metrics: row.metrics, detail: row.detail }).then(() => null, () => null);
      await admin.from("skill_checks").update({ status: "verified", met: d.met, reviewer_note: note || null, credential_id: cid, decided_at: new Date().toISOString() }).eq("id", id);
      return json(req, { ok: true, status: "verified", credential: cid });
    }
    await admin.from("skill_checks").update({ status: "not_yet", met: d.met, reviewer_note: (note || `Not shown yet: ${missingNote}`).slice(0, 600), decided_at: new Date().toISOString() }).eq("id", id);
    return json(req, { ok: true, status: "not_yet", missing: d.missing });
  }

  // ---------- learners: adults only ----------
  if (CHILD_SITES.test(typeof body.site === "string" ? body.site : "")) return json(req, { error: "The Local Skills Exchange isn't available on this site.", reason: "child_site" }, 403);
  if (body.action === "join") {
    if (body.adult !== true) return json(req, { error: "Confirm you're 18 or over to go on.", reason: "needs_adult" }, 403);
    await admin.from("exchange_members").upsert({ user_id: user.id }, { onConflict: "user_id", ignoreDuplicates: true });
    return json(req, { ok: true });
  }
  if (body.action === "submit") {
    const { data: member } = await admin.from("exchange_members").select("user_id").eq("user_id", user.id).maybeSingle();
    if (!member) return json(req, { error: "Confirm you're 18 or over first.", reason: "needs_adult" }, 403);
    const r = newSubmission(body.submission ?? {});
    if (!r.submission) return json(req, { error: r.error }, 422);
    const { data: mine } = await admin.from("skill_checks").select("status, submitted_at").eq("user_id", user.id);
    if ((mine ?? []).filter((c: any) => c.status === "submitted").length >= 3) return json(req, { error: "You have three waiting for review. Wait for one to be checked first.", reason: "too_many" }, 429);
    if ((mine ?? []).filter((c: any) => Date.now() - Date.parse(c.submitted_at) < 7 * 864e5).length >= 5) return json(req, { error: "That's five this week. Try again next week.", reason: "too_many" }, 429);
    const { data, error } = await admin.from("skill_checks").insert({ user_id: user.id, skill: r.submission.skill, submission: r.submission }).select("id").single();
    if (error) return json(req, { error: "It couldn't be saved. Try again in a moment." }, 500);
    return json(req, { ok: true, id: data.id });
  }
  return json(req, { error: "Unknown action." }, 400);
});
