// The whole website is bundled into the phone apps (scripts/build-app.mjs). Capacitor's own router would send every address
// without a file extension to the root page (more than half of the site's links); the app supplies its own (see
// scripts/app-routes.mjs and AppViewController.swift). This follows every link in the built app through that rule.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, posix } from "node:path";
import { buildApp } from "../scripts/build-app.mjs";
import { routeFor } from "../scripts/app-routes.mjs";

const walk = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(d, e.name)) : [join(d, e.name)]));

test("every internal link in the built app opens the page it names, never the home screen or a missing file", async () => {
  const out = await mkdtemp(join(tmpdir(), "app-routes-"));
  try {
    const root = join(out, "www"); await buildApp(root);
    assert.equal(routeFor(root, "/"), "/index.html"); assert.equal(routeFor(root, "/subjects/"), "/subjects/index.html"); assert.equal(routeFor(root, "/pricing"), "/pricing.html");
    assert.equal(routeFor(root, "/no/such/page/"), "/404.html");
    const bad = new Map(); let links = 0;
    for (const f of walk(root).filter((p) => p.endsWith(".html"))) {
      const base = "/" + f.slice(root.length + 1);
      for (const m of readFileSync(f, "utf8").matchAll(/\shref="([^"#?]+)[^"]*"/g)) {
        const h = m[1]; if (/^(https?:|mailto:|tel:|data:|javascript:|\/\/)/.test(h) || h.includes("${")) continue;   // other sites, and templates inside inline scripts
        const p = posix.normalize(h.startsWith("/") ? h : posix.join(posix.dirname(base), h)); links++;
        const r = routeFor(root, p); const ok = r && (posix.extname(p) ? true : r !== "/404.html" && r !== "/index.html" || p === "/");
        if (!ok) bad.set(p, base);
      }
    }
    assert.ok(links > 100000, `followed ${links} links`);
    assert.deepEqual([...bad].slice(0, 10), [], `${bad.size} links open nothing`);
  } finally { await rm(out, { recursive: true, force: true }); }
});

test("the Swift router follows the same rule", () => {
  const s = readFileSync(new URL("../ios/App/App/AppViewController.swift", import.meta.url), "utf8");
  assert.match(s, /override func router\(\) -> Router \{ GradifyRouter\(\) \}/);
  for (const part of ["pathExtension.isEmpty", "target + \"/index.html\"", "target + \".html\"", "/404.html"]) assert.ok(s.includes(part), part);
  assert.match(readFileSync(new URL("../ios/App/App/Base.lproj/Main.storyboard", import.meta.url), "utf8"), /customClass="AppViewController"/);
});
