// Browser check of Gradify Life's lock and dictation, run on the working tree:
//   node scripts/check-life-lock.mjs        (npm run check:life)
// Serves this folder on a free local port and opens the app in Chromium (Playwright). With end-to-end encryption on, it
// checks that private content on show goes when Life locks, without navigating: a record page and the journal (a screen
// outside #/life…) after the idle lock, and a record after the panic lock. Then, with a stand-in speech recogniser, that
// dictation stops on navigation and when Voice is turned off. Nothing reaches a live account: every Supabase request
// is answered here. It also checks a Life action runs once after moving between screens.
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { createRequire } from "node:module";

const root = new URL("../", import.meta.url).pathname;
const TYPES = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".jpg": "image/jpeg", ".png": "image/png", ".json": "application/json", ".webmanifest": "application/manifest+json" };
const server = createServer(async (req, res) => {
  const path = normalize(decodeURIComponent(new URL(req.url, "http://x").pathname)).replace(/^(\.\.[/\\])+/, "");
  try { const body = await readFile(join(root, path.endsWith("/") ? `${path}index.html` : path)); res.writeHead(200, { "Content-Type": TYPES[extname(path)] || "application/octet-stream" }); res.end(body); }
  catch { res.writeHead(404); res.end("not found"); }
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const base = `http://127.0.0.1:${server.address().port}`;
const PASS = "correct horse battery staple";

const { chromium } = createRequire(import.meta.url)("playwright");
const browser = await chromium.launch();
const failures = [];
const ok = (c, m) => { console.log(c ? "PASS" : "FAIL", m); if (!c) failures.push(m); };

async function page({ speech = false } = {}) {
  const ctx = await browser.newContext({ viewport: { width: 1300, height: 950 }, timezoneId: "Europe/London", serviceWorkers: "block" });
  await ctx.route(/supabase\.co\//, (r) => r.fulfill({ status: 200, body: "{}" }));
  if (speech) await ctx.addInitScript(() => {
    window.__recs = [];
    window.SpeechRecognition = class { constructor() { this.state = "new"; window.__recs.push(this); } start() { this.state = "listening"; } stop() { this.state = "stopped"; setTimeout(() => this.onend?.(), 0); } abort() { this.state = "aborted"; setTimeout(() => this.onend?.(), 0); } };
  });
  const p = await ctx.newPage(), errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  const go = async (h, w = 1000) => { await p.goto(`${base}/app.html${h}`); await p.waitForTimeout(w); };
  return { p, ctx, errors, go, text: () => p.textContent("#view") };
}
const btn = (p, name) => p.locator(".gx-dfoot button", { hasText: name });
const basic = async (p) => { if (await p.locator("#l-basic").count()) { await p.click("#l-basic"); await p.waitForTimeout(400); } };

// ---------- the lock ----------
{
  const { p, ctx, errors, go, text } = await page();
  await go("#/life", 2000); await basic(p);
  await p.fill("#l-ask input", "log headache 4"); await p.press("#l-ask input", "Enter"); await p.waitForTimeout(600);
  if (await btn(p, "Yes, turn on").count()) { await btn(p, "Yes, turn on").click(); await p.waitForTimeout(500); }
  await go("#/lifesecurity");
  await p.fill("#sc-on [name=p]", PASS); await p.fill("#sc-on [name=p2]", PASS); await p.click("#sc-on button");
  await p.waitForSelector(".l-code", { timeout: 30000 }); await btn(p, "kept it safe").click(); await p.waitForTimeout(800);
  const unlock = async () => { await go("#/life", 1500); await p.fill("#l-unlock [name=p]", PASS); await p.click("#l-unlock button"); await p.waitForSelector("#l-unlock", { state: "detached", timeout: 30000 }); };
  const idle = async () => { await p.evaluate(() => localStorage.setItem("gradify.life.lockAfter", "0.03")); await p.keyboard.press("Shift"); await p.waitForTimeout(3500); await p.evaluate(() => localStorage.setItem("gradify.life.lockAfter", "10")); };

  await go("#/lifesearch?q=headache", 1200);
  const href = await p.locator(".l-list a.l-main").first().getAttribute("href"); await go(href, 1200);
  ok(/headache/i.test(await text()), "a private record is open");
  await idle();
  ok(!/headache/i.test(await text()) && p.url().endsWith(href), "idle lock: the open record goes from the same screen");

  await unlock();
  await go("#/journal", 1200); await p.fill("#jn [name=notes]", "Felt anxious about the exams"); await p.click("#jn button:not([data-mood])"); await p.waitForTimeout(1500);
  await go("#/journal", 1500);
  const shown = async () => /anxious about the exams/.test((await p.inputValue("#jn [name=notes]").catch(() => "")) + (await text()));
  ok(await shown(), "a journal reflection is on show");
  await idle();
  ok(!(await shown()) && p.url().endsWith("#/journal"), "idle lock: the journal (outside #/life…) no longer shows it, without navigating");

  await unlock();
  await go("#/lifesecurity"); await p.click("#sc-panic"); await p.waitForTimeout(800);
  await go(href, 1200); ok(!/headache/i.test(await text()), "panic lock: the record is hidden");
  ok(!errors.length, `no page errors${errors.length ? `: ${errors.join(" | ")}` : ""}`);
  await ctx.close();
}

// ---------- actions run once, however the screen was reached ----------
// (the router hands each screen a stand-in for #view; a Life click handler left over from an earlier screen would
// open every dialog, and do every action, once for each screen visited)
{
  const { p, ctx, errors, go } = await page();
  await go("#/life", 2000); await basic(p);
  await p.fill("#l-ask input", "log £45 spent groceries"); await p.press("#l-ask input", "Enter"); await p.waitForTimeout(600);
  if (await btn(p, "Yes, turn on").count()) { await btn(p, "Yes, turn on").click(); await p.waitForTimeout(500); }
  for (const h of ["#/life", "#/life/finance", "#/lifetasks/today", "#/life/finance"]) { await p.evaluate((x) => { location.hash = x; }, h); await p.waitForTimeout(1200); }
  await p.locator('[data-life="add"][data-domain="finance"]').first().click(); await p.waitForTimeout(700);
  ok(await p.locator(".gx-modal").count() === 1, `after visiting four screens, + Add opens one dialog (${await p.locator(".gx-modal").count()})`);
  ok(!errors.length, `no page errors${errors.length ? `: ${errors.join(" | ")}` : ""}`);
  await ctx.close();
}

// ---------- dictation ----------
{
  const { p, ctx, errors, go } = await page({ speech: true });
  const states = () => p.evaluate(() => window.__recs.map((r) => r.state));
  await go("#/life", 2000); await basic(p);
  await go("#/lifeinbox", 1500);
  await p.locator(".l-voice").first().click(); await p.waitForTimeout(200);
  ok((await states()).at(-1) === "listening", "dictation starts");
  await p.evaluate(() => { location.hash = "#/life"; }); await p.waitForTimeout(800);
  ok((await states()).at(-1) === "aborted", "navigating away stops it");
  await go("#/lifeinbox", 1500); await p.locator(".l-voice").first().click(); await p.waitForTimeout(200);
  await p.evaluate(async () => (await import("./kit/app/life-tools.js")).setVoiceAllowed(false)); await p.waitForTimeout(300);
  ok((await states()).at(-1) === "aborted", "turning Voice off stops it");
  ok(!errors.length, `no page errors${errors.length ? `: ${errors.join(" | ")}` : ""}`);
  await ctx.close();
}

await browser.close(); server.close();
if (failures.length) { console.error(`\n${failures.length} failed`); process.exit(1); }
console.log("\nAll Life lock and dictation checks passed.");
