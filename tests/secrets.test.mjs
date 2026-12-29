// No privileged credential may ever be committed, in site code or anywhere else in the repository. Runs in CI
// before every deploy, so a leaked key stops the site being published. What's allowed: the Supabase project
// URL and its public anon (or publishable) key in gradify.config.js, which row-level security makes safe.
import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFile } from "node:fs/promises";
import { keyKind } from "../kit/data/backend-check.js";
import { SECRET_PATTERNS } from "../scripts/build-site.mjs";

const root = new URL("../", import.meta.url);
const files = execFileSync("git", ["ls-files", "-z"], { cwd: root, encoding: "utf8" }).split("\0").filter(Boolean)
  .filter((f) => !/\.(png|jpe?g|gif|webp|glb|gltf|bin|ico|woff2?|ttf|pdf|mp4|wasm)$/i.test(f));

// the same patterns the site build refuses to publish (scripts/build-site.mjs)
const PATTERNS = SECRET_PATTERNS;
const JWT = /eyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}/g;

test("no privileged credential is committed anywhere in the repository", async () => {
  const found = [];
  for (const f of files) {
    let text; try { text = await readFile(new URL(f, root), "utf8"); } catch { continue; }
    for (const [name, re] of PATTERNS) if (re.test(text)) found.push(`${f}: ${name}`);
    // a JWT is only allowed if it is a public anon key, and only in the site config
    for (const jwt of text.match(JWT) || []) {
      const kind = keyKind(jwt);
      if (kind === "secret") found.push(`${f}: service_role JWT`);
      else if (f !== "gradify.config.js") found.push(`${f}: a JWT outside gradify.config.js (${kind})`);
    }
  }
  assert.deepEqual(found, [], `remove these and rotate the credentials:\n${found.join("\n")}`);
});

test("the site config holds only the public project URL and anon key", async () => {
  const src = await readFile(new URL("gradify.config.js", root), "utf8");
  const key = (src.match(/SUPABASE_ANON_KEY\s*=\s*["'`]([^"'`]*)["'`]/) || [])[1] ?? "";
  assert.ok(key === "" || ["anon", "publishable"].includes(keyKind(key)), "gradify.config.js must only ever hold the anon (publishable) key");
  assert.doesNotMatch(src, /service_role|ANTHROPIC|sk-ant/i);
});

// The only functions allowed the service role, and why. Subscriptions have no learner write policy on purpose:
// Stripe's webhook has no signed-in learner, and checkout links a learner to their Stripe customer, which a learner
// must never be able to set themselves. Adding to this list needs the same justification.
// The AI functions use it only for the Gradify AI usage ledger (ai_claim_for / ai_settle_for / the response cache), which
// learners must not be able to write: everything else they do (sign-in, saved packs) uses the learner's own token.
const SERVICE_ROLE_ALLOWED = new Set(["supabase/functions/billing-webhook/index.ts", "supabase/functions/billing-checkout/index.ts",
  "supabase/functions/course-tutor/index.ts", "supabase/functions/study-pack/index.ts", "supabase/functions/study-tools/index.ts", "supabase/functions/photo-mark/index.ts", "supabase/functions/push-send/index.ts",
  "supabase/functions/youtube-notes/index.ts", "supabase/functions/issue-credential/index.ts", "supabase/functions/skill-check/index.ts",
  "supabase/functions/transcribe/index.ts", "supabase/functions/explain-back/index.ts"]);
// explain-back uses the service role for the usage ledger only, like study-pack (approved by the owner on 27 Dec 2026).
// issue-credential and skill-check sign and store credentials, which learners must never be able to write themselves
// (the credentials table has no learner write policy); skill-check also reads the evidence queue for reviewers.
// Both were approved by the owner on 9 Dec 2026.
// transcribe (approved by the owner on 27 Dec 2026, on condition that the caller's sign-in is checked first): like the other AI functions, only the server may
// count or give back a learner's usage; it measures the audio itself and takes the learner from their token.
// photo-mark is an AI function like study-pack: it uses the service role only for the usage ledger. Approved by the owner
// on 27 Dec 2026.

test("server functions act as the signed-in learner, never with the service role (billing writes excepted)", async () => {
  for (const f of files.filter((x) => x.startsWith("supabase/functions/") && /\.(ts|js)$/.test(x))) {
    if (SERVICE_ROLE_ALLOWED.has(f)) continue;
    const src = await readFile(new URL(f, root), "utf8");
    assert.doesNotMatch(src, /SERVICE_ROLE/, `${f} must not use the service-role key: row-level security has to apply to every query`);
  }
  for (const f of SERVICE_ROLE_ALLOWED) {
    const src = await readFile(new URL(f, root), "utf8");
    // even these identify the learner from their own token, never from the request body
    if (f.includes("transcribe")) { assert.ok(src.indexOf("auth.getUser()") > -1 && src.indexOf("auth.getUser()") < src.indexOf("SERVICE_ROLE"), `${f} must check the sign-in before using the service role`); assert.match(src, /if \(!user\) return/); assert.match(src, /p_uid: user\.id/); assert.doesNotMatch(src, /p_uid: body/); assert.deepEqual([...src.matchAll(/admin\.(\w+)\b/g)].map((m) => m[1]), ["rpc", "rpc"], `${f} uses the service role only to count`); assert.doesNotMatch(src, /admin\.from/); }
    if (f.includes("checkout")) assert.match(src, /auth\.getUser\(\)/, `${f} must identify the learner from their token`);
    // handleStripeEvent verifies the signature before anything else (tests/billing-lifecycle.test.mjs)
    if (f.includes("webhook")) assert.match(src, /handleStripeEvent|verifyStripeEvent/, `${f} must verify Stripe's signature before writing`);
    // push-send runs on a schedule, with no learner signed in: it must check the scheduler's secret before anything,
    // read only what notifications need, and write only to the subscriptions table (what was sent; gone devices)
    if (f.includes("push-send")) {
      const body = src.slice(src.indexOf("Deno.serve"));
      assert.ok(body.indexOf("x-cron-secret") > -1 && body.indexOf("x-cron-secret") < body.indexOf("createClient"), `${f} must check x-cron-secret before connecting`);
      const tables = [...src.matchAll(/\.from\("(\w+)"\)/g)].map((m) => m[1]);
      // plus the learner's own dots brief. A partner's ripple is never pushed (no social-obligation notifications), so
      // it reads no one else's profile
      for (const t of tables) assert.ok(["push_subscriptions", "cards", "plan_blocks", "activity", "dot_briefs", "profiles"].includes(t), `${f} reads ${t}, which notifications don't need`);
      // from profiles, only the Life Admin tasks (the Life Admin reminder): never the rest of the learner record
      for (const m of src.matchAll(/\.from\("profiles"\)\.select\("([^"]*)"\)/g)) assert.equal(m[1], "admin:learner->admin", `${f} may read only learner->admin from profiles`);
      assert.equal([...src.matchAll(/\.from\("profiles"\)/g)].length, [...src.matchAll(/\.from\("profiles"\)\.select\("admin:learner->admin"\)/g)].length, `${f} reads profiles only for learner->admin`);
      assert.doesNotMatch(src, /community_profiles|dot_pings/, `${f} never pushes a partner's ripple`);
      // the one function it may call: plus_allowed_for(), a read-only check that the learner's plan includes reminders
      assert.doesNotMatch(src.replace(/\.rpc\("plus_allowed_for", \{ uid: userId \}\)/g, ""), /\.insert\(|\.upsert\(|\.rpc\(/, `${f} must not add rows or call functions`);
      for (const m of src.matchAll(/\.from\("(\w+)"\)\.(update|delete)\(([^)]*)\)/g)) {
        // what was sent: the subscriptions' record and a brief's sent day; nothing else
        const ok = m[1] === "push_subscriptions" || (m[2] === "update" && m[1] === "dot_briefs" && m[3].trim() === "{ sent_day: day }");
        assert.ok(ok, `${f} may only change push_subscriptions and what-was-sent markers (${m[1]})`);
      }
    }
    // youtube-notes runs signed out: the service role is only for its rate limit, one call to youtube_take (which
    // records a keyed hash of the caller and nothing else); it reads and writes no table
    if (f.includes("youtube-notes")) {
      assert.deepEqual([...src.matchAll(/\.rpc\("(\w+)"/g)].map((m) => m[1]), ["youtube_take"], `${f} may only call youtube_take`);
      assert.doesNotMatch(src, /\.from\(/, `${f} must not touch any table`);
    }
    if (f.includes("tutor") || f.includes("study-pack") || f.includes("study-tools") || f.includes("photo-mark")) {
      assert.match(src, /auth\.getUser\(\)/, `${f} must identify the learner from their token`);
      // the service-role client is handed to the ledger and used for nothing else
      const uses = [...src.matchAll(/\badmin\b/g)].length, allowed = [...src.matchAll(/const admin = createClient|ledger\(admin, user\.id\)/g)].length;
      assert.equal(uses, allowed, `${f} may use the service role only through ledger(admin, user.id)`);
    }
  }
});

test("browser code never reads server-only secrets", async () => {
  for (const f of files.filter((x) => /^(kit|assets)\/.*\.js$/.test(x) || /\.html$/.test(x))) {
    const src = await readFile(new URL(f, root), "utf8");
    assert.doesNotMatch(src, /ANTHROPIC_API_KEY|Deno\.env|process\.env\.(ANTHROPIC|SUPABASE_SERVICE)/, `${f} references a server-only secret`);
  }
});

test("push-send compares the scheduler's secret in constant time, and refuses everything when none is set", async () => {
  const src = await readFile(new URL("supabase/functions/push-send/index.ts", root), "utf8");
  const body = src.slice(src.indexOf("Deno.serve"));
  assert.match(body, /if \(!await sameSecret\(req\.headers\.get\("x-cron-secret"\), Deno\.env\.get\("PUSH_CRON_SECRET"\)\)\) return new Response\("Forbidden", \{ status: 403 \}\);/);
  assert.doesNotMatch(src, /get\("x-cron-secret"\)\s*[!=]==/, "no plain string comparison of the secret");
  // the real sameSecret, compiled from the TypeScript
  const { transform } = await import("esbuild");
  const { code } = await transform(src.match(/export async function sameSecret[\s\S]*?\n\}/)[0], { loader: "ts", format: "esm" });
  const { sameSecret } = await import(`data:text/javascript,${encodeURIComponent(code)}`);
  assert.equal(await sameSecret("s3cret-value", "s3cret-value"), true);
  for (const [given, expected] of [["s3cret-valuX", "s3cret-value"], ["s3cret", "s3cret-value"], ["", "s3cret-value"], [null, "s3cret-value"], [null, undefined], ["", ""], ["anything", undefined], ["anything", ""]])
    assert.equal(await sameSecret(given, expected), false, `${JSON.stringify(given)} vs ${JSON.stringify(expected)}`);
});
