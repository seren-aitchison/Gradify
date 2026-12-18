// Supabase Edge Function: push-send
// Runs on a schedule (every 15 minutes; see docs/NOTIFICATIONS.md) and sends each learner the few notifications worth
// sending now, by the same rules as the app (kit/intel/nudges.js, copied to _shared by `npm run sync`):
// the Morning Door (one message just before they usually start), a session about to start, tomorrow's deadline, or a
// topic about to slip. Never a "keep your streak" nudge, never social obligation, never comparison.
// ONE a day in all, never in quiet hours, on a rest day or in Quiet Mode. The dots board's morning brief (supabase/
// migrations/20261209120000_dots_rivals.sql) is that one only when nothing else is sent; a ripple from a partner is
// never pushed (it waits, quietly, on the board: "props arrive silently", strategy minutes §18).
//
// Environment: VAPID_PUBLIC_KEY, VAPID_PRIVATE_KEY, VAPID_SUBJECT (mailto: or https: contact for push services),
// PUSH_CRON_SECRET (the scheduler sends it as the x-cron-secret header), SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY.
// Deploy: supabase functions deploy push-send --no-verify-jwt   (it checks x-cron-secret itself)
import webpush from "npm:web-push@3.6.7";
import { createClient } from "npm:@supabase/supabase-js@2.117.0";
import { decideNudges, summaryFromRows, localClock, prefsOf, inQuiet } from "../_shared/nudges.js";
import { classDigest } from "../_shared/class-digest.js";

const SITE = (Deno.env.get("GRADIFY_SITE_URL") ?? "https://getgradify.com").replace(/\/+$/, "");

// The scheduler's secret, compared in constant time: both sides are hashed to 32 bytes first, so neither the time taken
// nor an early exit reveals how much of a guess was right, or how long the secret is. With no secret set, nothing passes.
export async function sameSecret(given: string | null, expected: string | undefined): Promise<boolean> {
  if (!expected || given === null) return false;
  const digest = async (s: string) => new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)));
  const [a, b] = await Promise.all([digest(given), digest(expected)]);
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a[i] ^ b[i];
  return diff === 0;
}

Deno.serve(async (req) => {
  if (!await sameSecret(req.headers.get("x-cron-secret"), Deno.env.get("PUSH_CRON_SECRET"))) return new Response("Forbidden", { status: 403 });
  webpush.setVapidDetails(Deno.env.get("VAPID_SUBJECT")!, Deno.env.get("VAPID_PUBLIC_KEY")!, Deno.env.get("VAPID_PRIVATE_KEY")!);
  const db = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
  const now = Date.now();
  const { data: subs, error } = await db.from("push_subscriptions").select("*");
  if (error) return new Response(error.message, { status: 500 });

  const byUser = new Map<string, any[]>();
  for (const s of subs ?? []) if (prefsOf(s.prefs).on) (byUser.get(s.user_id) || byUser.set(s.user_id, []).get(s.user_id)!).push(s);
  let sent = 0, gone = 0;
  for (const [userId, devices] of byUser) {
    // reminders when Gradify is closed are Gradify Pro (supabase/migrations/20261117120000_plus_plan.sql: true for
    // everyone until plans are enforced; before that migration, the function doesn't exist and nobody is held back)
    const { data: allowed, error: planError } = await db.rpc("plus_allowed_for", { uid: userId });
    if (!planError && allowed === false) continue;
    const tz = devices[0].tz, prefs = devices[0].prefs;
    const { day, minute } = localClock(now, tz), p = prefsOf(prefs), quiet = inQuiet(minute, p);
    // what this learner has been sent today, on any device
    const kinds = [...new Set(devices.filter((d) => d.sent_day === day).flatMap((d) => d.sent_kinds || []))];
    const since = new Date(now - 400 * 864e5).toISOString();
    const [cards, blocks, activity, admin] = await Promise.all([
      db.from("cards").select("document_id, topic, reps, last_rating, due_at, suspended").eq("user_id", userId).then((r) => r.data ?? []),
      db.from("plan_blocks").select("day, start_min, end_min, title, cal, done").eq("user_id", userId).gte("day", new Date(now - 864e5).toISOString().slice(0, 10)).lte("day", new Date(now + 22 * 864e5).toISOString().slice(0, 10)).then((r) => r.data ?? []),
      db.from("activity").select("at").eq("user_id", userId).gte("at", since).then((r) => r.data ?? []),
      // Life Admin tasks for the Opportunity Window (kit/intel/nudges.js adminRemind): only the tasks, nothing else
      db.from("profiles").select("admin:learner->admin").eq("id", userId).maybeSingle().then((r) => r.data?.admin ?? null, () => null),
    ]);
    const nudges = decideNudges(summaryFromRows({ cards, blocks, activity, admin, now, tz }), { now, tz, prefs, sent: { day, kinds } });
    // the dots board's morning brief (quietly none before the migration: the query just errors)
    const extra: { kind: string; title: string; body: string; url: string; tag: string }[] = [];
    // the brief the learner asked for stands in for the Morning Door, only when nothing else goes today
    if (!nudges.length && !kinds.length && !quiet && p.restDay !== day && p.quietDay !== day && !(p.fallowUntil && day < p.fallowUntil) && minute >= p.digestHour * 60 && minute < p.digestHour * 60 + 120) {
      const { data: brief } = await db.from("dot_briefs").select("body, for_day, sent_day").eq("user_id", userId).maybeSingle();
      if (brief && brief.for_day === day && brief.sent_day !== day) {
        extra.push({ kind: "brief", title: "Good morning", body: brief.body, url: "journey.html#dots", tag: "brief" });
        await db.from("dot_briefs").update({ sent_day: day }).eq("user_id", userId);
      }
    }
    // a teacher with something waiting in their classes (supabase/migrations/20261231410000_class_digest.sql): the same one-a-day slot,
    // used only when nothing else is going today. Learners with no classes get zero counts, so nothing is sent.
    if (!nudges.length && !extra.length && !kinds.length && !quiet) {
      const { data: digest, error: digestError } = await db.rpc("class_digest_for", { p_user: userId });
      const note = digestError ? null : classDigest(digest, { day, minute, prefs: p });
      if (note) extra.push(note);
    }
    // one a day in all: anything already sent today (any kind, any device) means nothing more
    const send = kinds.length ? [] : [...nudges, ...extra].slice(0, 1);
    if (!send.length) continue;
    for (const n of send) for (const d of devices) {
      try {
        await webpush.sendNotification({ endpoint: d.endpoint, keys: { p256dh: d.p256dh, auth: d.auth } },
          JSON.stringify({ title: n.title, body: n.body, url: `${SITE}/${n.url}`, tag: n.tag }), { TTL: 3600, urgency: n.kind === "session" ? "high" : "normal" });
        sent++;
      } catch (e) {
        const code = (e as { statusCode?: number }).statusCode;
        if (code === 404 || code === 410) { await db.from("push_subscriptions").delete().eq("id", d.id); gone++; }
      }
    }
    const newKinds = [...kinds, ...send.map((n) => n.kind)];
    await db.from("push_subscriptions").update({ sent_day: day, sent_kinds: newKinds }).eq("user_id", userId);
  }
  return new Response(JSON.stringify({ learners: byUser.size, sent, removed: gone }), { headers: { "Content-Type": "application/json" } });
});
