// Builds the web folder the iPhone and Android apps load (Capacitor's `webDir`, app-www/): the allowlisted website
// (scripts/build-site.mjs), opening on the app instead of the marketing home page. Run it before `cap sync`.
//   node scripts/build-app.mjs [out-dir]        (default app-www)
// The app is the same code as getgradify.com, bundled so it opens offline. docs/APP-STORE.md has the rest.
import { rm, writeFile, rename, readFile, readdir } from "node:fs/promises";
import { join, resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { build } from "./build-site.mjs";

/** Capacitor's servers (iOS and Android alike) send every address with no file extension to the root page, so /subjects/ would open
 *  the home screen. Inside the app every site link therefore names its file: /subjects/ becomes /subjects/index.html, keeping any
 *  ?query or #hash. Only href="..." paths inside the site are touched; "/" stays (it opens the app), and other sites, mailto: and
 *  pages' own #routes are left alone. Links built by scripts at run time are handled by kit/native/bridge.js (appPath). */
export function nameFiles(html) {
  // never inside <script> or <style>: the page's CSP holds a hash of each inline script, so changing one would block it
  return html.split(/(<script\b[\s\S]*?<\/script>|<style\b[\s\S]*?<\/style>)/i).map((part, i) => (i % 2 ? part : nameFilesIn(part))).join("");
}
function nameFilesIn(html) {
  // a <meta http-equiv="refresh" content="0; url=/features/streaks/"> redirect names a folder too
  html = html.replace(/(<meta[^>]+http-equiv="refresh"[^>]*content="[^"]*?url=)([^"#?]*\/)([#?][^"]*)?(")/gi, (all, a, path, rest = "", z) => (path === "/" || /^(https?:|\/\/)/.test(path) ? all : `${a}${path}index.html${rest}${z}`));
  return html.replace(/(\shref=")([^"#?]*\/)([#?][^"]*)?(")/g, (all, a, path, rest = "", z) => {
    if (path === "/" || /^(https?:|mailto:|tel:|data:|javascript:|\/\/)/.test(path) || path.includes("${")) return all;
    return `${a}${path}index.html${rest}${z}`;
  });
}
async function* htmlFiles(dir) { for (const e of await readdir(dir, { withFileTypes: true })) { const p = join(dir, e.name); if (e.isDirectory()) yield* htmlFiles(p); else if (e.name.endsWith(".html")) yield p; } }

/** the page the app opens on: straight into app.html, keeping any #/route the shell passes */
export const entryPage = () => `<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>Gradify</title><meta name="theme-color" content="#000000"><script>location.replace("app.html" + location.hash);</script></head><body style="background:#000"><noscript><a href="app.html">Open Gradify</a></noscript></body></html>\n`;

export async function buildApp(out) {
  await rm(out, { recursive: true, force: true });
  await build(out);
  for await (const f of htmlFiles(out)) { const h = await readFile(f, "utf8"), n = nameFiles(h); if (n !== h) await writeFile(f, n); }
  await rename(join(out, "index.html"), join(out, "site.html"));   // the marketing home page stays reachable, but isn't the first screen
  await writeFile(join(out, "index.html"), entryPage());
  const cfg = JSON.parse(await readFile(new URL("../capacitor.config.json", import.meta.url), "utf8"));
  return { out, appId: cfg.appId, webDir: cfg.webDir };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const root = resolve(dirname(fileURLToPath(import.meta.url)), ".."), out = resolve(root, process.argv[2] || "app-www");
  const r = await buildApp(out).catch((e) => { console.error(e.message); process.exit(1); });
  console.log(`Built the app's web folder: ${r.out} (${r.appId})`);
}
