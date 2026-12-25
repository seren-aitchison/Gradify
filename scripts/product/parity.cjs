// The website and the phone app must look and behave alike (docs/MOBILE.md). This opens the four destinations at phone
// width twice, as the website and as the app (a stand-in Capacitor, with an iPhone's safe areas), in light and dark, and
// fails on: anything but four tabs with one lit; sideways scrolling; a tab or folder too small for a thumb; the tab bar
// under the home indicator; the quick-tools button on top of the tab bar; web-only footers showing in the app; a page
// error. Screenshots go to tests/reports/product/ for comparison with the iOS Simulator by eye.
// Usage: node scripts/product/parity.cjs   (exit code 1 on any failure)
const http = require("http"), fs = require("fs"), path = require("path");
const { chromium } = require("playwright");
const ROOT = path.resolve(__dirname, "../..");
const T = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".png": "image/png", ".webp": "image/webp", ".woff2": "font/woff2", ".webmanifest": "application/manifest+json" };
const file = (p) => fs.statSync(p, { throwIfNoEntry: false })?.isFile() && p;
const server = http.createServer((q, r) => { const p = path.join(ROOT, decodeURIComponent(new URL(q.url, "http://x").pathname)); const f = file(p) || file(path.join(p, "index.html")); if (!f) { r.writeHead(404); return r.end(); } r.writeHead(200, { "content-type": T[path.extname(f)] || "application/octet-stream" }); fs.createReadStream(f).pipe(r); });
const SAFE = { top: 59, bottom: 34, left: 0, right: 0 };   // an iPhone with a Dynamic Island
const SCREENS = [["today", "Today"], ["path", "Path"], ["path/d1", "Path"], ["tools", "Studio"], ["@me", "Me"]];

// a learner with one deck, part of it really reviewed, so done and unfinished stages both show
function seed() {
  const day = 864e5, iso = (d) => new Date(Date.now() - d * day).toISOString(), cards = [], reviews = [];
  for (const [topic, right] of [["Cell structure", 10], ["Membrane transport", 2], ["Enzymes and metabolic pathways", 0], ["DNA replication", 0]]) for (let i = 0; i < 4; i++) {
    const id = `c${cards.length + 1}`;
    cards.push({ id, document_id: "d1", topic, kind: i % 2 ? "cloze" : "definition", front: `${topic} ${i}`, back: "a", created_at: iso(10), updated_at: iso(1), reps: right ? 3 : 0, lapses: 0, ease: 2.5, interval_days: right > 5 ? 20 : 0, due_at: iso(right > 5 ? -10 : 1), suspended: false, last_rating: right ? "good" : null });
    for (let r = 0; r < right; r++) reviews.push({ id: reviews.length + 1, card_id: id, rating: "good", reviewed_at: iso(r % 9), ms: 3000, interval_days: 10 + r * 3, confidence: "sure", mode: "scheduled" });
  }
  return { profile: { goal: "exam", xp: 120, site: "Gradify", daily_minutes: 20, learner: { skipped_at: iso(1) } }, documents: [{ id: "d1", title: "Biology: cells and molecules", site: "Gradify", created_at: iso(10), pages: 4 }], cards, reviews, packs: [], activity: [], blocks: [], goals: [] };
}

(async () => {
  await new Promise((ok) => server.listen(0, "127.0.0.1", ok));
  const B = `http://127.0.0.1:${server.address().port}`, browser = await chromium.launch(), bad = [];
  fs.mkdirSync(path.join(ROOT, "tests/reports/product"), { recursive: true });
  for (const app of [false, true]) for (const theme of ["light", "dark"]) {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, serviceWorkers: "block", reducedMotion: "reduce" });
    await ctx.route(/^https?:\/\/(?!127\.0\.0\.1)/, (x) => x.abort());
    await ctx.addInitScript(([data, theme, app]) => {
      if (app) window.Capacitor = { isNativePlatform: () => true, getPlatform: () => "ios", Plugins: {} };
      if (location.protocol !== "http:" || localStorage.getItem("gradify.v1")) return;
      localStorage.setItem("gradify.theme", theme); localStorage.setItem("gradify.v1", JSON.stringify(data));
    }, [seed(), theme, app]);
    const page = await ctx.newPage(), errors = [];
    page.on("pageerror", (e) => errors.push(e.message.split("\n")[0]));
    if (app) await (await ctx.newCDPSession(page)).send("Emulation.setSafeAreaInsetsOverride", { insets: SAFE });
    for (const [hash, tab] of SCREENS) {
      const at = `${app ? "app" : "web"} ${theme} #/${hash}`;
      await page.goto(`${B}/app.html#/${hash}`); await page.waitForTimeout(1500);
      const m = await page.evaluate(() => {
        const shown = (e) => e && e.getClientRects().length && getComputedStyle(e).visibility !== "hidden";
        const box = (e) => e.getBoundingClientRect();
        const bar = document.querySelector(".tabbar"), tabs = [...bar.querySelectorAll("a")], dock = document.querySelector(".qd-b");
        const small = [...document.querySelectorAll(".tabbar a, .hub-folder > summary, .hub-row, .pm-head, .td-dots")].filter((e) => shown(e) && box(e).height < 44).map((e) => e.className || e.tagName);
        return { tabs: tabs.length, lit: tabs.filter((a) => a.getAttribute("aria-current") === "true").map((a) => a.textContent.trim()), wide: document.documentElement.scrollWidth - innerWidth, small,
          underTabs: Math.round(innerHeight - Math.max(...tabs.map((a) => box(a).bottom))), dockOver: shown(dock) ? Math.round(Math.max(0, Math.min(Math.min(box(dock).right, box(bar).right) - Math.max(box(dock).left, box(bar).left), Math.min(box(dock).bottom, box(bar).bottom) - Math.max(box(dock).top, box(bar).top)))) : 0,
          underDock: shown(dock) ? Math.round(innerHeight - box(dock).bottom) : null,
          native: document.documentElement.dataset.native === "1", footer: [...document.querySelectorAll("footer.hub-foot")].some(shown) };
      });
      const check = (ok, what) => { if (!ok) bad.push(`${at}: ${what}`); };
      check(m.tabs === 4, `${m.tabs} tabs`);
      check(m.lit.length === 1 && m.lit[0] === tab, `lit ${JSON.stringify(m.lit)}, expected ${tab}`);
      check(m.wide <= 0, `scrolls sideways by ${m.wide}px`);
      check(!m.small.length, `too small to tap: ${m.small.join(", ")}`);
      check(m.dockOver <= 0, `quick-tools button overlaps the tab bar by ${m.dockOver}px`);
      if (app && m.underDock != null) check(m.underDock >= SAFE.bottom, `quick-tools button ${m.underDock}px from the bottom, inside the home indicator`);
      check(m.native === app, `app mode is ${m.native}`);
      if (app) { check(m.underTabs >= SAFE.bottom, `tabs ${m.underTabs}px from the bottom, inside the home indicator`); check(!m.footer, "web footer shows in the app"); }
      await page.screenshot({ path: path.join(ROOT, "tests/reports/product", `parity-${app ? "app" : "web"}-${theme}-${hash.replace(/\W+/g, "-")}.png`) });
    }
    if (app) {
      // a bundled content page: its web footer must be gone (app.html has none, so the check above can't show it)
      await page.goto(`${B}/tools/index.html`); await page.waitForTimeout(1500);
      const f = await page.evaluate(() => ({ native: document.documentElement.dataset.native === "1", footers: document.querySelectorAll("footer.hub-foot").length, shown: [...document.querySelectorAll("footer.hub-foot")].filter((e) => e.getClientRects().length).length }));
      if (!f.footers) bad.push("tools page: no footer to check");
      if (!f.native || f.shown) bad.push(`app ${theme} /tools/: native ${f.native}, ${f.shown} web footers showing`);
    }
    for (const e of errors) bad.push(`${app ? "app" : "web"} ${theme}: ${e}`);
    await ctx.close();
  }
  await browser.close(); server.close();
  console.log(bad.length ? `${bad.length} parity checks failed:\n${bad.join("\n")}` : "web and app match on every checked screen");
  process.exitCode = bad.length ? 1 : 0;
})();
