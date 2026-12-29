// Which pages may need 'unsafe-eval' in their Content-Security-Policy (scripts/build-site.mjs, cspFor). Most pages never
// compile code at run time, so their policy can refuse eval and new Function outright. This follows a page's scripts
// through every module they can load and returns the reason the first one that might need eval does, or null.
//
// A module counts as needing eval when it:
//   - calls new Function or eval (the diagram renderers compile their spec expressions this way);
//   - imports a path built at run time that isn't listed in DYNAMIC below (so where it leads can't be known);
//   - uses WebAssembly, Tesseract or a worker made from a blob (a blob worker runs under this page's policy).
// A module a page can't be traced to at all (missing, outside the site, an inline script that imports at run time) counts
// too. Every doubt keeps 'unsafe-eval': a page loses it only when every module it can reach is known not to need it.
// Comments are ignored. A worker started from its own URL is not a reason: it doesn't inherit a <meta> policy.
import { readFileSync, existsSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";

const REPO = fileURLToPath(new URL("..", import.meta.url));

// imports that assets/seo.js makes only when the page has a matching element: counted only for pages whose HTML has it.
// tests/csp-eval.test.mjs checks each is still guarded by that element in seo.js.
export const GUARDED = {
  "assets/seo.js": [
    [/\sdata-topic\b/, "assets/topic.js", "[data-topic]"], [/\sdata-sheet\b/, "assets/sheet.js", "[data-sheet]"],
    [/\sdata-handoff\b/, "assets/handoff-drop.js", "[data-handoff]"], [/\sdata-ref\b/, "assets/reference.js", "[data-ref]"],
    [/\sdata-primary\b/, "assets/primary.js", "[data-primary]"], [/<article\b[^>]*class="[^"]*\blesson-page\b/, "kit/course/lesson-page.js", "article.lesson-page"],
    [/\sdata-tool-hub\b/, "assets/hub.js", "[data-tool-hub]"], [/\sdata-study-picker\b/, "kit/ui/study-picker.js", "[data-study-picker]"],
  ],
};

// every file a run-time import path can load, for the modules whose paths are bounded
const files = (root, dir) => readdirSync(root + dir).filter((f) => f.endsWith(".js")).map((f) => dir + f);
const courseApps = (root) => readdirSync(root + "kit/courses/", { withFileTypes: true }).filter((e) => e.isDirectory()).map((e) => `kit/courses/${e.name}/course.js`);
export const DYNAMIC = {
  "assets/seo.js": () => [],   // /assets/<data-mod>.js for each [data-tool]: added per page in evalReason
  "kit/core/glass-icons.js": (root) => files(root, "kit/icons3d/"),
  "kit/core/theme-boot.js": () => ["kit/core/access-panel.js", "kit/ui/tips.js", "kit/ui/responsive.js", "kit/ui/liquid-gl.js", "kit/ui/motifs.js", "kit/ui/join.js", "kit/ui/trail.js", "kit/ui/play.js", "kit/ui/jump.js"],
  "kit/learning/learner-data.js": courseApps,
};

// an import( whose argument isn't one complete quoted path: "/kit/" + name, `../${x}.js`, a variable
const RUNTIME_IMPORT = /import\(\s*(?!(?:"[^"\n]*"|'[^'\n]*'|`[^`$\n]*`)\s*\))/;
const IMPORT = /(?:^|[;\n}\s])(?:import|export)\s[^'"`;]*?from\s*["']([^"']+)["']|(?:^|[;\n\s])import\s*["']([^"']+)["']|import\(\s*["'`]([^"'`$]+)["'`]\s*\)/g;
const INLINE = /<script\b(?![^>]*\ssrc=)([^>]*)>([\s\S]*?)<\/script>/gi;

export function evalTracer(root = REPO) {
  const modules = new Map(), pages = new Map();
  const resolve = (spec, from) => (spec.startsWith("/") ? spec.slice(1) : new URL(spec, `file:///${from}`).pathname.slice(1)).split(/[?#]/)[0];

  function module(path) {
    if (modules.has(path)) return modules.get(path);
    if (!existsSync(root + path)) { const m = { deps: [], why: `can't find ${path}` }; modules.set(path, m); return m; }
    const src = readFileSync(root + path, "utf8").replace(/\/\*[\s\S]*?\*\//g, "").replace(/^\s*\/\/.*$/gm, "");
    let why = null;
    if (/new Function\s*\(|(?<![.\w])eval\s*\(/.test(src)) why = "compiles code";
    else if (RUNTIME_IMPORT.test(src) && !DYNAMIC[path]) why = "imports a path built at run time";
    else if (/WebAssembly|tesseract|Worker\([^)]*(?:createObjectURL|blob:)/.test(src)) why = "uses WebAssembly or a blob worker";
    const guarded = new Set((GUARDED[path] || []).map(([, t]) => t)), deps = [];
    for (const m of src.matchAll(IMPORT)) {
      const spec = m[1] || m[2] || m[3];
      if (!/^[./]/.test(spec)) { why ||= `imports ${spec}`; continue; }
      const d = resolve(spec, path); if (!guarded.has(d)) deps.push(d);
    }
    if (DYNAMIC[path]) deps.push(...DYNAMIC[path](root));
    const m = { deps, why }; modules.set(path, m); return m;
  }

  /** Why the page at `page` (its path, e.g. guides/x/index.html) might need 'unsafe-eval', or null if it can't. */
  return function evalReason(html, page) {
    const entries = new Set();
    for (const m of html.matchAll(/<script\b[^>]*\ssrc="([^"]+)"/gi)) entries.add(m[1]);
    for (const m of html.matchAll(/<link\b[^>]*rel="modulepreload"[^>]*href="([^"]+)"/gi)) entries.add(m[1]);
    for (const [, attrs, body] of html.matchAll(INLINE)) {
      if (/application\/(ld\+)?json/.test(attrs)) continue;
      if (/new Function|(?<![.\w])eval\s*\(/.test(body) || RUNTIME_IMPORT.test(body)) return "an inline script compiles code or imports a path built at run time";
      for (const i of body.matchAll(IMPORT)) entries.add(i[1] || i[2] || i[3]);
    }
    if ([...entries].some((e) => /(^|\/)assets\/seo\.js/.test(e))) {
      for (const [re, t] of GUARDED["assets/seo.js"]) if (re.test(html)) entries.add(`/${t}`);
      for (const m of html.matchAll(/<[^>]*\sdata-tool\b[^>]*>/g)) entries.add(`/assets/${m[0].match(/data-mod="([^"]+)"/)?.[1] || "study-tools"}.js`);
    }
    const todo = [];
    for (const e of entries) {
      if (/^(https?:)?\/\//.test(e)) return `loads ${e}`;
      if (!/^[./]/.test(e) && !/\.m?js$/.test(e)) return `imports ${e}`;
      todo.push(resolve(e, page));
    }
    const key = [...new Set(todo)].sort().join("|");
    if (!pages.has(key)) pages.set(key, walk(todo));
    return pages.get(key);
  };

  function walk(todo) {
    const seen = new Set(), from = new Map();
    while (todo.length) {
      const p = todo.pop(); if (seen.has(p)) continue; seen.add(p);
      const m = module(p);
      if (m.why) { const chain = [p]; for (let q = from.get(p); q && !chain.includes(q); q = from.get(q)) chain.unshift(q); return `${m.why} (${chain.join(" → ")})`; }
      for (const d of m.deps) { if (!from.has(d)) from.set(d, p); todo.push(d); }
    }
    return null;
  }
}
