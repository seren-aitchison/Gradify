// Supabase Edge Function: study-tools
// POST { mode: "summarise" | "predict" | "exam" | "podcast" | "rewrite" | "gaps", text, ...options } → { result, model }
//   summarise  { kind: "lecture" | "video" | "article" | "document", title?, length?: "short" | "full", text }
//   predict    { exam, examDate?, weeks?, hoursPerWeek?, level?, text }   (syllabus, past papers, slides, notes)
//   exam       { title?, count?, style?: "mcq" | "short" | "extended" | "mixed", topics?, level?, text }
//   podcast    { title?, minutes?, level?, text }
//   rewrite    { action: "simplify" | "expand" | "shorten" | "fix" | "structure" | "custom", instruction?, text }
//   gaps       { syllabus, text, level? }
//   meal       { image: { data: base64, type } }  → a rough calorie and macro estimate of one meal photo (own "food" allowance)
// Every reply carries { usage }; a refusal carries { error, reason, ... } (docs/APP-API.md). Prompts, schemas and
// answer cleaning are in _shared/tools.js (tested without Claude in tests/study-tools.test.mjs). Counted against
// the "tools" allowance (public.ai_limits), on the model public.ai_feature_models names for it. Off for every account
// until the owner switches Gradify AI on and sets ANTHROPIC_API_KEY (docs/AI.md): until then every request is
// refused with `ai_off` before any Claude call, and the key is never read.
import Anthropic from "npm:@anthropic-ai/sdk@0.133.0";
import { createClient } from "npm:@supabase/supabase-js@2.117.0";
import { MODEL, MAX_OUTPUT, DEFAULT_CHARS, SYSTEM_PROMPT, SCHEMAS, userPrompt, clean, invalid } from "../_shared/tools.js";
import * as meal from "../_shared/meal.js";
import { runAi, ledger, estimateTokens, fail } from "../_shared/ai.js";

const ALLOWED = (Deno.env.get("GRADIFY_ALLOWED_ORIGINS") ?? "https://getgradify.com,http://localhost:8080").split(",");
let client: Anthropic | null = null;
const anthropic = () => (client ??= new Anthropic()); // reads ANTHROPIC_API_KEY, only when a request is allowed through

const cors = (req: Request) => {
  const origin = req.headers.get("origin") ?? "";
  return { "Access-Control-Allow-Origin": ALLOWED.includes(origin) ? origin : ALLOWED[0], "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type", "Access-Control-Allow-Methods": "POST, OPTIONS", "Vary": "Origin" };
};
const json = (req: Request, body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { ...cors(req), "Content-Type": "application/json" } });
const textOf = (msg: Anthropic.Beta.BetaMessage) => msg.content.filter((b) => b.type === "text").map((b) => (b as { text: string }).text).join("");
const EFFORT: Record<string, "low" | "medium" | "high"> = { summarise: "medium", predict: "high", exam: "high", podcast: "medium", rewrite: "low", gaps: "medium" };

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors(req) });
  if (req.method !== "POST") return json(req, { error: "Use POST." }, 405);
  const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_ANON_KEY")!, { global: { headers: { Authorization: req.headers.get("Authorization") ?? "" } } });
  const { data: { user } } = await db.auth.getUser();
  if (!user) return json(req, { error: "Please sign in to use Gradify AI.", reason: "signed_out" }, 401);

  let body: any;
  try { body = await req.json(); } catch { return json(req, { error: "Bad request." }, 400); }
  const mode = String(body?.mode ?? "");
  // meal: a rough nutrition estimate from one photo (kit/ai/meal.js, _shared/meal.js); own allowance, "food". The photo is used for this request only and never stored.
  if (mode === "meal") {
    const bad = meal.invalid(body);
    if (bad) return json(req, { error: bad }, 400);
    try {
      const out = await runAi(ledger(createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!), user.id), {
        mode, site: String(body.site ?? "").slice(0, 40) || null, estInput: estimateTokens(meal.SYSTEM_PROMPT) + 1600, maxOutput: meal.MAX_OUTPUT, model: meal.MODEL,
        call: (model: string) => anthropic().beta.messages.stream({
          model, max_tokens: meal.MAX_OUTPUT, betas: ["server-side-fallback-2026-07-01"], fallbacks: "default",
          output_config: { effort: "low", format: { type: "json_schema", schema: meal.SCHEMA } },
          system: [{ type: "text", text: meal.SYSTEM_PROMPT, cache_control: { type: "ephemeral" } }],
          messages: [{ role: "user", content: [{ type: "image", source: { type: "base64", media_type: body.image.type, data: body.image.data } }, { type: "text", text: "Estimate this meal." }] }],
        }).finalMessage(),
        parse: (msg: Anthropic.Beta.BetaMessage) => {
          const result = meal.clean(JSON.parse(textOf(msg)));
          if (result.is_food && !result.kcal) fail(502, "Gradify AI couldn't estimate that photo. Please try again or type the numbers.", "empty");
          return { result, model: msg.model };
        },
      });
      return json(req, out.body, out.status);
    } catch (e) { console.error("study-tools meal", e); return json(req, { error: "Something went wrong. Please try again." }, 500); }
  }
  const problem = invalid(mode, body);
  if (problem) return json(req, { error: problem }, 400);
  const site = String(body.site ?? "").slice(0, 40) || null;
  const admin = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
  const deps = ledger(admin, user.id);

  try {
    const prompt = userPrompt(mode, body);
    // material longer than the learner's plan allows is refused before any Claude call (the use is given back)
    const check = async (claim: { plan: string }) => {
      const { data } = await db.from("ai_plan_caps").select("pack_chars").eq("plan", claim.plan).maybeSingle();
      const limit = data?.pack_chars ?? DEFAULT_CHARS;
      const sent = String(body.text ?? "").length + String(body.syllabus ?? "").length;
      if (sent > limit) fail(413, `That's too much for one go (${Math.round(sent / 1000)}k characters; the ${claim.plan === "pro" ? "Ultra" : "Free"} limit is ${Math.round(limit / 1000)}k). Try one lecture or chapter at a time.`, "too_long");
    };
    const out = await runAi(deps, {
      mode, site, check, estInput: estimateTokens(SYSTEM_PROMPT, prompt), maxOutput: MAX_OUTPUT[mode as keyof typeof MAX_OUTPUT], model: MODEL,
      // streams so long answers don't hit HTTP timeouts; opts into server-side fallback like study-pack
      call: (model: string) => anthropic().beta.messages.stream({
        model, max_tokens: MAX_OUTPUT[mode as keyof typeof MAX_OUTPUT], betas: ["server-side-fallback-2026-07-01"], fallbacks: "default",
        output_config: { effort: EFFORT[mode], format: { type: "json_schema", schema: SCHEMAS[mode as keyof typeof SCHEMAS] } },
        system: [{ type: "text", text: SYSTEM_PROMPT, cache_control: { type: "ephemeral" } }],
        messages: [{ role: "user", content: [{ type: "text", text: prompt }] }],
      }).finalMessage(),
      parse: (msg: Anthropic.Beta.BetaMessage) => {
        const result = clean(mode, JSON.parse(textOf(msg)));
        const empty = mode === "exam" ? !result.questions.length : mode === "podcast" ? !result.turns.length : mode === "predict" ? !result.topics.length : mode === "rewrite" ? !result.text : false;
        if (empty) fail(502, "Gradify AI's answer wasn't usable. Please try again.", "empty");
        return { result, model: msg.model };
      },
    });
    return json(req, out.body, out.status);
  } catch (e) {
    console.error("study-tools", e);
    return json(req, { error: "Something went wrong. Please try again." }, 500);
  }
});
