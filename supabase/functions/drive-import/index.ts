// Supabase Edge Function: drive-import
// POST { url } → { title, kind: "document" | "presentation" | "spreadsheets", text }
// Reads a Google Doc, Slides deck or Sheet that its owner has shared as "anyone with the link", so "Bring your notes"
// can use it as a source. No Google sign-in, no access to anyone's Drive: if the file isn't shared, Google answers with a
// sign-in redirect and the learner is told how to share it. Needs a Gradify sign-in (so it isn't an open proxy), only ever
// fetches docs.google.com export URLs built from a validated id (_shared/drive.js), and keeps nothing.
import { createClient } from "npm:@supabase/supabase-js@2.117.0";
import { driveRef, exportUrl, csvNotes, titleFrom, MAX_CHARS } from "../_shared/drive.js";

const ALLOWED = (Deno.env.get("GRADIFY_ALLOWED_ORIGINS") ?? "https://getgradify.com,http://localhost:8080").split(",");
const cors = (req: Request) => {
  const origin = req.headers.get("origin") ?? "";
  return { "Access-Control-Allow-Origin": ALLOWED.includes(origin) ? origin : ALLOWED[0], "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type", "Access-Control-Allow-Methods": "POST, OPTIONS", "Vary": "Origin" };
};
const json = (req: Request, body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { ...cors(req), "Content-Type": "application/json" } });
const NAMES: Record<string, string> = { document: "Google Doc", presentation: "Google Slides", spreadsheets: "Google Sheet" };

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors(req) });
  if (req.method !== "POST") return json(req, { error: "Use POST." }, 405);
  const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_ANON_KEY")!, { global: { headers: { Authorization: req.headers.get("Authorization") ?? "" } } });
  const { data: { user } } = await db.auth.getUser();
  if (!user) return json(req, { error: "Please sign in to add a Google file.", reason: "signed_out" }, 401);
  let body: { url?: string }; try { body = await req.json(); } catch { return json(req, { error: "Bad request." }, 400); }
  const ref = driveRef(String(body?.url ?? ""));
  if (!ref) return json(req, { error: "That isn't a link to a Google Doc, Slides deck or Sheet." }, 400);
  try {
    const r = await fetch(exportUrl(ref), { redirect: "manual", headers: { "User-Agent": "Gradify/1.0 (+https://getgradify.com)" }, signal: AbortSignal.timeout(15000) });
    // a redirect means Google wants a sign-in: the file isn't shared with anyone who has the link
    if (r.status >= 300 && r.status < 400 || r.status === 401 || r.status === 403 || r.status === 404)
      return json(req, { error: `Gradify can't open that ${NAMES[ref.kind]}. In Google, press Share, then under "General access" choose "Anyone with the link" (Viewer), and try again.`, reason: "not_shared" }, 422);
    if (!r.ok) return json(req, { error: "Google didn't send the file. Please try again in a minute." }, 502);
    let text = await r.text();
    if (/^\s*<!doctype html|^\s*<html/i.test(text)) return json(req, { error: `Gradify can't open that ${NAMES[ref.kind]}. Share it as "Anyone with the link" (Viewer) and try again.`, reason: "not_shared" }, 422);
    if (ref.kind === "spreadsheets") text = csvNotes(text);
    text = text.replace(/\r\n?/g, "\n").trim();
    if (!text) return json(req, { error: "That file is empty." }, 422);
    return json(req, { title: titleFrom(r.headers.get("content-disposition"), NAMES[ref.kind]), kind: ref.kind, text: text.slice(0, MAX_CHARS), truncated: text.length > MAX_CHARS });
  } catch (e) {
    console.error("drive-import", e);
    return json(req, { error: "Couldn't reach Google. Please try again." }, 502);
  }
});
