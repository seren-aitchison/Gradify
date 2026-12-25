// The whole website is bundled into the phone apps (scripts/build-app.mjs). Capacitor's server, on iPhone and on Android, sends every
// address without a file extension to the root page, which would send most of the site's links to the home screen. So the app build
// names every file (/subjects/ → /subjects/index.html) and this follows every link in the built app to a file that exists.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, existsSync, statSync } from "node:fs";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, posix } from "node:path";
import { buildApp, nameFiles } from "../scripts/build-app.mjs";
import { appPath, localPath } from "../kit/native/bridge.js";

const walk = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(d, e.name)) : [join(d, e.name)]));

test("folder links name their file; everything else is left alone, and inline scripts are never touched", () => {
  assert.equal(nameFiles('<a href="/subjects/">x</a>'), '<a href="/subjects/index.html">x</a>');
  assert.equal(nameFiles('<a href="../gcse/maths/#top">x</a> <a href="/a/?q=1#z">y</a>'), '<a href="../gcse/maths/index.html#top">x</a> <a href="/a/index.html?q=1#z">y</a>');
  for (const keep of ['href="/"', 'href="/pricing.html"', 'href="https://example.com/x/"', 'href="//cdn.example/x/"', 'href="mailto:a@b.c"', 'href="#/today"', 'href="/img/a.png"']) assert.equal(nameFiles(`<a ${keep}>`), `<a ${keep}>`, keep);
  assert.equal(nameFiles('<a href="./">x</a> <a href="../">y</a>'), '<a href="./index.html">x</a> <a href="../index.html">y</a>');
  assert.equal(nameFiles('<meta http-equiv="refresh" content="0; url=/features/streaks/">'), '<meta http-equiv="refresh" content="0; url=/features/streaks/index.html">');
  assert.equal(nameFiles('<meta http-equiv="refresh" content="0; url=3d.html">'), '<meta http-equiv="refresh" content="0; url=3d.html">');
  const inline = '<script>const a = `<a href="/x/">`;</script><style>a[href="/y/"]{}</style>';
  assert.equal(nameFiles(inline), inline, "the page's CSP holds a hash of each inline script");
});
test("links a script makes at run time get the same treatment, and a link to getgradify.com opens the bundled page", () => {
  assert.equal(appPath("/subjects/"), "/subjects/index.html"); assert.equal(appPath("/subjects/?x=1#a"), "/subjects/index.html?x=1#a"); assert.equal(appPath("/"), "/"); assert.equal(appPath("/app.html#/today"), "/app.html#/today");
  assert.equal(localPath("https://getgradify.com/subjects/"), "/subjects/index.html"); assert.equal(localPath("https://www.getgradify.com/app.html#/today"), "/app.html#/today"); assert.equal(localPath("https://example.com/subjects/"), null);
});
test("every internal link, asset and redirect in the built app is a file that exists (query strings and #fragments ignored)", async () => {
  const out = await mkdtemp(join(tmpdir(), "app-routes-"));
  try {
    const root = join(out, "www"); await buildApp(root);
    const bad = new Map(); let links = 0;
    for (const f of walk(root).filter((p) => p.endsWith(".html"))) {
      const base = "/" + f.slice(root.length + 1);
      const html = readFileSync(f, "utf8").replace(/<script\b(?![^>]*\bsrc=)[\s\S]*?<\/script>|<style\b[\s\S]*?<\/style>/gi, "");   // inline scripts hold templates, not links; <script src> is kept so assets are checked
      const refs = [...html.matchAll(/\s(?:href|src|data-src|poster)="([^"#?]*)(?:[#?][^"]*)?"/g)].map((m) => m[1]);
      for (const m of html.matchAll(/<meta[^>]+http-equiv="refresh"[^>]*content="[^"]*?url=([^"#?]+)/gi)) refs.push(m[1]);
      for (const h of refs) { if (!h || /^(https?:|mailto:|tel:|data:|javascript:|\/\/)/.test(h)) continue;
        const p = posix.normalize(h.startsWith("/") ? h : posix.join(posix.dirname(base), h)); links++;
        const file = join(root, p);
        const ok = p === "/" || p === "." ? true : existsSync(file) && statSync(file).isFile();
        if (!ok) bad.set(p, base);
      }
    }
    assert.ok(links > 100000, `followed ${links} links`);
    assert.deepEqual([...bad].slice(0, 10), [], `${bad.size} links open nothing`);
  } finally { await rm(out, { recursive: true, force: true }); }
});
