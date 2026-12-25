// Supabase Edge Function: transcribe
// POST { audio: base64 of a WAV of at most 2 minutes (16 kHz, mono), seconds: its length, language?: "en" } → { text }
// Turns a recording (a lecture, a video's sound, a voice note) into text so "Bring your notes" can use it as a source.
// The browser cuts the recording into pieces and sends them one at a time (kit/notes/audio.js).
// OFF until the owner sets TRANSCRIBE_ENABLED=1 and OPENAI_API_KEY (docs/AI.md): until then every request is refused before
// anything is sent anywhere. Needs a Gradify sign-in. Counted per learner per day (public.transcribe_take: 30 minutes) and
// across everyone (100 hours); a failed piece is given back. The audio is sent to the speech-to-text provider for that
// request only and is never stored by Gradify; the text isn't stored either.
import { createClient } from "npm:@supabase/supabase-js@2.117.0";

const ALLOWED = (Deno.env.get("GRADIFY_ALLOWED_ORIGINS") ?? "https://getgradify.com,http://localhost:8080").split(",");
const cors = (req: Request) => {
  const origin = req.headers.get("origin") ?? "";
  return { "Access-Control-Allow-Origin": ALLOWED.includes(origin) ? origin : ALLOWED[0], "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type", "Access-Control-Allow-Methods": "POST, OPTIONS", "Vary": "Origin" };
};
const json = (req: Request, body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { ...cors(req), "Content-Type": "application/json" } });
const MAX_BYTES = 8_000_000; // 2 minutes of 16 kHz 16-bit mono is 3.8 MB; this leaves room

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors(req) });
  if (req.method !== "POST") return json(req, { error: "Use POST." }, 405);
  if (Deno.env.get("TRANSCRIBE_ENABLED") !== "1") return json(req, { error: "Turning recordings into text isn't switched on yet. You can paste a transcript instead.", reason: "off" }, 503);
  const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_ANON_KEY")!, { global: { headers: { Authorization: req.headers.get("Authorization") ?? "" } } });
  const { data: { user } } = await db.auth.getUser();
  if (!user) return json(req, { error: "Please sign in to turn a recording into text.", reason: "signed_out" }, 401);

  let body: { audio?: string; seconds?: number; language?: string }; try { body = await req.json(); } catch { return json(req, { error: "Bad request." }, 400); }
  const seconds = Math.ceil(Number(body?.seconds)), b64 = typeof body?.audio === "string" ? body.audio : "";
  if (!b64 || !Number.isFinite(seconds)) return json(req, { error: "Bad request." }, 400);
  let bytes: Uint8Array; try { bytes = Uint8Array.from(atob(b64), (c) => c.charCodeAt(0)); } catch { return json(req, { error: "Bad request." }, 400); }
  if (bytes.length > MAX_BYTES || bytes.length < 1000) return json(req, { error: "That piece of audio is the wrong size." }, 413);
  if (String.fromCharCode(...bytes.subarray(0, 4)) !== "RIFF" || String.fromCharCode(...bytes.subarray(8, 12)) !== "WAVE") return json(req, { error: "Send the recording as WAV." }, 415);
  const file = new Blob([bytes], { type: "audio/wav" });
  const language = /^[a-z]{2}$/.test(String(body.language ?? "")) ? String(body.language) : "";

  const { data: claim } = await db.rpc("transcribe_take", { p_seconds: seconds });
  if (!claim?.ok) {
    const msg = claim?.reason === "daily" ? "You've used today's 30 minutes of recording-to-text. It resets tomorrow; meanwhile you can paste a transcript." : claim?.reason === "busy" ? "Recording-to-text is busy today. Try again tomorrow, or paste a transcript." : "That recording can't be sent.";
    return json(req, { error: msg, reason: claim?.reason ?? "refused", left: claim?.left ?? 0 }, claim?.reason === "bad length" ? 400 : 429);
  }
  try {
    const out = new FormData();
    out.append("file", file, "audio.wav"); out.append("model", Deno.env.get("TRANSCRIBE_MODEL") ?? "whisper-1"); out.append("response_format", "json");
    if (language) out.append("language", language);
    const r = await fetch(Deno.env.get("TRANSCRIBE_URL") ?? "https://api.openai.com/v1/audio/transcriptions", { method: "POST", headers: { Authorization: `Bearer ${Deno.env.get("OPENAI_API_KEY") ?? ""}` }, body: out, signal: AbortSignal.timeout(110000) });
    if (!r.ok) throw new Error(`provider ${r.status}`);
    const d = await r.json();
    return json(req, { text: String(d?.text ?? "").trim(), left: claim.left });
  } catch (e) {
    console.error("transcribe", e);
    await db.rpc("transcribe_give_back", { p_seconds: seconds });
    return json(req, { error: "Couldn't turn that piece into text. Please try again." }, 502);
  }
});
