// Supabase Edge Function: issue-credential (docs/STRATEGY-BUILD-PLAN.md 4.2, batch 7)
// Signs an Open Badges 3.0 credential (a W3C Verifiable Credential, eddsa-jcs-2022, did:web:getgradify.com) for a
// signed-in learner, from their own course assessment answers as the database holds them: never from numbers the app
// sends. Only answers marked automatically against an answer key count (kit/wallet/grade.js assessedAttempt), and only
// once there are enough of them (30 answers on 3 days). The credential is saved, so verify.html can show it and the
// learner can switch it off; at most 20 live credentials and 5 a day each.
//
// Body: { subject?: course slug or null for all, holder?: a name to show on it, or null }
// Environment: CREDENTIAL_SIGNING_JWK (the private Ed25519 JWK from scripts/credential-keys.mjs; its public half is in
// .well-known/did.json), SUPABASE_URL, SUPABASE_ANON_KEY, SUPABASE_SERVICE_ROLE_KEY, GRADIFY_ALLOWED_ORIGINS.
// Deploy: supabase functions deploy issue-credential
import { createClient } from "npm:@supabase/supabase-js@2.117.0";
import { assessedSummary, credentialReady, CREDENTIAL_MIN } from "../_shared/grade.js";
import { credentialFrom, importSigningKey, publicFromJwk, multikey, sign } from "../_shared/vc.js";

const ALLOWED = (Deno.env.get("GRADIFY_ALLOWED_ORIGINS") ?? "https://getgradify.com,http://localhost:8080").split(",");
const cors = (req: Request) => {
  const origin = req.headers.get("origin") ?? "";
  return { "Access-Control-Allow-Origin": ALLOWED.includes(origin) ? origin : ALLOWED[0], "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type", "Access-Control-Allow-Methods": "POST, OPTIONS", "Vary": "Origin" };
};
const json = (req: Request, body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { ...cors(req), "Content-Type": "application/json" } });

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors(req) });
  if (req.method !== "POST") return json(req, { error: "Use POST." }, 405);
  const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_ANON_KEY")!, { global: { headers: { Authorization: req.headers.get("Authorization") ?? "" } } });
  const { data: { user } } = await db.auth.getUser();
  if (!user) return json(req, { error: "Sign in to make a signed credential.", reason: "signed_out" }, 401);
  const raw = Deno.env.get("CREDENTIAL_SIGNING_JWK");
  if (!raw) return json(req, { error: "Signed credentials aren't switched on yet.", reason: "not_set_up" }, 503);

  let body: any;
  try { body = await req.json(); } catch { return json(req, { error: "Bad request." }, 400); }
  const subject = typeof body.subject === "string" && /^[a-z0-9-]{1,40}$/.test(body.subject) ? body.subject : null;
  const holder = typeof body.holder === "string" ? body.holder.replace(/[<>]/g, "").trim().slice(0, 80) || null : null;
  const admin = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);

  // limits: 20 live, 5 a day
  const { data: mine } = await admin.from("credentials").select("created_at, revoked_at").eq("user_id", user.id);
  if ((mine ?? []).filter((c: any) => !c.revoked_at).length >= 20) return json(req, { error: "You have 20 live credentials. Switch one off first.", reason: "too_many" }, 429);
  if ((mine ?? []).filter((c: any) => Date.now() - Date.parse(c.created_at) < 864e5).length >= 5) return json(req, { error: "That's five today. Try again tomorrow.", reason: "too_many" }, 429);

  // the learner's own answers, read with their own token (row-level security), in pages
  const rows: any[] = [];
  for (let from = 0; from < 50000; from += 1000) {
    let q = db.from("assessment_attempts").select("created_at, subject, score, question_id, context, marking_method, marking_status").order("created_at").range(from, from + 999);
    if (subject) q = q.eq("subject", subject);
    const { data, error } = await q;
    if (error) return json(req, { error: "Your answers couldn't be read just now." }, 500);
    rows.push(...(data ?? []));
    if (!data || data.length < 1000) break;
  }
  const names = typeof body.name === "string" && subject ? { [subject]: body.name.replace(/[<>]/g, "").slice(0, 60) } : {};
  const s = assessedSummary(rows, { subject, names }).all;
  if (!credentialReady(s)) return json(req, { error: `A signed credential needs at least ${CREDENTIAL_MIN.answers} marked answers on ${CREDENTIAL_MIN.days} different days.`, reason: "not_enough" }, 422);

  const jwk = JSON.parse(raw), id = crypto.randomUUID();
  const vc = await sign(credentialFrom(s!, { id, holder }), await importSigningKey(jwk));
  const { error } = await admin.from("credentials").insert({ id, user_id: user.id, subject, credential: vc, valid_until: vc.validUntil, key: multikey(publicFromJwk(jwk)) });
  if (error) return json(req, { error: "The credential couldn't be saved. Try again in a moment." }, 500);
  return json(req, { ok: true, id, credential: vc });
});
