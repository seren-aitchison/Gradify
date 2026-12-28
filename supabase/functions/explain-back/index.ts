// Supabase Edge Function: explain-back
// POST { reference: { topic, points[], terms[], pitfalls[] }, said }  → { result, usage }
//   said is TEXT: what the learner said or typed. Speech is turned into text before it gets here, on the learner's
//   device where the browser can, otherwise by the existing `transcribe` function with its own caps. No audio comes here.
// result: { points[{ index, point, verdict, evidence, comment }], misconceptions[], missingTerms[], covered, partly, of,
//   feedback, nextStep, cards[] (2-4 PROPOSED flashcards), proposedOnly: true }
// Docs: docs/EXPLAIN-IT-BACK.md. Modelled on study-pack.
//
// OFF until the owner sets the secret GRADIFY_EXPLAIN_BACK to "on": until then it answers { reason: "feature_off" } (503)
// after checking the sign-in and before reading the request or claiming a use, so it costs nothing.
// Then every control in _shared/ai.js applies: the owner's AI switch, paid plan (Ultra only: migration
// 20270102090000_explain_back.sql gives Gradify Pro no allowance), consent and age 13+, caps, rate limits.
// Writes nothing: not the explanation, not the cards, and above all never the learner's mastery evidence
// (docs/architecture/LEARNER-INTELLIGENCE.md). The service role is used for the usage ledger only.
import Anthropic from "npm:@anthropic-ai/sdk@0.133.0";
import { createClient } from "npm:@supabase/supabase-js@2.117.0";
import { MODEL, MODE, RESULT_SCHEMA, SYSTEM_PROMPT, userPrompt, checkRequest, normalise } from "../_shared/explainback.js";
import { runAi, ledger, estimateTokens } from "../_shared/ai.js";

const ALLOWED = (Deno.env.get("GRADIFY_ALLOWED_ORIGINS") ?? "https://getgradify.com,http://localhost:8080").split(",");
let client: Anthropic | null = null;
const anthropic = () => (client ??= new Anthropic());

const cors = (req: Request) => {
  const origin = req.headers.get("origin") ?? "";
  return { "Access-Control-Allow-Origin": ALLOWED.includes(origin) ? origin : ALLOWED[0], "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type", "Access-Control-Allow-Methods": "POST, OPTIONS", "Vary": "Origin" };
};
const json = (req: Request, body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { ...cors(req), "Content-Type": "application/json" } });
const MAX_OUTPUT = 2500;

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors(req) });
  if (req.method !== "POST") return json(req, { error: "Use POST." }, 405);

  const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_ANON_KEY")!, { global: { headers: { Authorization: req.headers.get("Authorization") ?? "" } } });
  const { data: { user } } = await db.auth.getUser();
  if (!user) return json(req, { error: "Please sign in to use Gradify AI.", reason: "signed_out" }, 401);

  // the owner's cost switch
  if ((Deno.env.get("GRADIFY_EXPLAIN_BACK") ?? "off") !== "on") return json(req, { error: "Explain it back isn't switched on yet. Everything else on Gradify works as normal.", reason: "feature_off" }, 503);

  let body: unknown;
  try { body = await req.json(); } catch { return json(req, { error: "Bad request." }, 400); }
  let request;
  try { request = checkRequest(body); } catch (e) { return json(req, { error: (e as Error).message }, (e as { status?: number }).status ?? 400); }

  const admin = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
  const deps = ledger(admin, user.id);
  const prompt = userPrompt(request);
  const out = await runAi(deps, {
    mode: MODE, site: null, estInput: estimateTokens(SYSTEM_PROMPT, prompt), maxOutput: MAX_OUTPUT, model: MODEL,
    call: (model: string) => anthropic().beta.messages.stream({
      model, max_tokens: MAX_OUTPUT, betas: ["server-side-fallback-2026-07-01"], fallbacks: "default",
      output_config: { effort: "medium", format: { type: "json_schema", schema: RESULT_SCHEMA } },
      system: [{ type: "text", text: SYSTEM_PROMPT, cache_control: { type: "ephemeral" } }],
      messages: [{ role: "user", content: [{ type: "text", text: prompt }] }],
    }).finalMessage(),
    parse: (msg: Anthropic.Beta.BetaMessage) => ({ result: normalise(JSON.parse(msg.content.filter((b) => b.type === "text").map((b) => (b as { text: string }).text).join("")), request) }),
  });
  return json(req, out.body, out.status);
});
