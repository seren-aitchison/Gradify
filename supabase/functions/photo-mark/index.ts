// Supabase Edge Function: photo-mark
// POST { question, scheme, subject?, level?, images: [{ data: base64, type: "image/jpeg" | "image/png" | "image/webp" }], answerText? }
//   → { result: { legible, awarded, outOf, points: [{ index, point, marks, awarded, verdict, evidence, comment }],
//                 transcription, feedback, nextStep, concerns, provisional }, model, usage }
//      scheme is the mark scheme as text, one point per line with its marks at the end ("Active site changes shape (2)"),
//      or [{ point, marks }]. Up to 3 photos of one handwritten answer.
// Marking is formative and provisional. Nothing is saved: the photos are sent to Claude for this one request and kept
// nowhere by Gradify (docs/PHOTO-MARKING.md).
// Switched off by default: it answers { reason: "feature_off" } (503) until the secret GRADIFY_PHOTO_MARK is "on", so the
// AI cost is the owner's to start. Once on, every request goes through the same controls as the other AI functions
// (_shared/ai.js: the owner's AI switch, spending caps, rate limits, fair-use cap and the learner's allowance). It is its
// own feature, "photomark", with an allowance on Gradify Ultra only (20270106090000): Free and Gradify Pro are refused.
// The service role is used only for those ledger calls. The Claude API key stays here as a server secret.
import Anthropic from "npm:@anthropic-ai/sdk@0.133.0";
import { createClient } from "npm:@supabase/supabase-js@2.117.0";
import { MODEL, RESULT_SCHEMA, SYSTEM_PROMPT, userPrompt, checkRequest, normalise } from "../_shared/photomark.js";
import { runAi, ledger, estimateTokens } from "../_shared/ai.js";

const MAX_OUTPUT = 3000;
const ALLOWED = (Deno.env.get("GRADIFY_ALLOWED_ORIGINS") ?? "https://getgradify.com,http://localhost:8080").split(",");
// created on first use: a request refused before any Claude call must still get its proper answer
let client: Anthropic | null = null;
const anthropic = () => (client ??= new Anthropic()); // reads ANTHROPIC_API_KEY

function cors(req: Request) {
  const origin = req.headers.get("origin") ?? "";
  return {
    "Access-Control-Allow-Origin": ALLOWED.includes(origin) ? origin : ALLOWED[0],
    "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Vary": "Origin",
  };
}
const json = (req: Request, body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...cors(req), "Content-Type": "application/json" } });

const textOf = (msg: Anthropic.Beta.BetaMessage) => msg.content.filter((b) => b.type === "text").map((b) => (b as { text: string }).text).join("");

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors(req) });
  if (req.method !== "POST") return json(req, { error: "Use POST." }, 405);

  // Who is asking? Their own token.
  const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_ANON_KEY")!, { global: { headers: { Authorization: req.headers.get("Authorization") ?? "" } } });
  const { data: { user } } = await db.auth.getUser();
  if (!user) return json(req, { error: "Please sign in to use Gradify AI.", reason: "signed_out" }, 401);

  // the owner's cost switch, checked before anything is read or claimed
  if ((Deno.env.get("GRADIFY_PHOTO_MARK") ?? "off") !== "on") return json(req, { error: "Photo marking isn't switched on yet. Everything else on Gradify works as normal.", reason: "feature_off" }, 503);

  let body: unknown;
  try { body = await req.json(); } catch { return json(req, { error: "Bad request." }, 400); }
  let r: ReturnType<typeof checkRequest>;
  try { r = checkRequest(body); } catch (e) { return json(req, { error: (e as Error).message }, (e as { status?: number }).status ?? 400); }

  const admin = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
  const deps = ledger(admin, user.id);
  const prompt = userPrompt(r);
  const site = String((body as { site?: unknown })?.site ?? "").slice(0, 40) || null;

  try {
    const out = await runAi(deps, {
      mode: "photomark", site, maxOutput: MAX_OUTPUT,
      // a handwritten page costs roughly 1,500 to 3,000 tokens to read; reserve generously
      estInput: estimateTokens(SYSTEM_PROMPT, prompt) + r.images.length * 3000,
      model: MODEL,
      call: (model: string) => {
        const content: Anthropic.Beta.BetaContentBlockParam[] = [];
        // photos come before the instructions, in the order taken, like the pages of a scanned PDF
        for (const im of r.images) content.push({ type: "image", source: { type: "base64", media_type: im.type as "image/jpeg" | "image/png" | "image/webp", data: im.data } });
        content.push({ type: "text", text: prompt });
        return anthropic().beta.messages.stream({
          model, max_tokens: MAX_OUTPUT,
          betas: ["server-side-fallback-2026-07-01"], fallbacks: "default",
          output_config: { effort: "medium", format: { type: "json_schema", schema: RESULT_SCHEMA } },
          system: [{ type: "text", text: SYSTEM_PROMPT, cache_control: { type: "ephemeral" } }],
          messages: [{ role: "user", content }],
        }).finalMessage();
      },
      parse: (msg: Anthropic.Beta.BetaMessage) => ({ result: normalise(JSON.parse(textOf(msg)), r), model: msg.model }),
    });
    return json(req, out.body, out.status);
  } catch (e) {
    console.error("photo-mark", e);
    return json(req, { error: "Something went wrong. Please try again." }, 500);
  }
});
