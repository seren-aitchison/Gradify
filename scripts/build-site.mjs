// Builds the public website from an allowlist, and refuses to publish if the result is wrong.
//   node scripts/build-site.mjs <out-dir>     copy the allowlisted files into <out-dir>, then verify it; exit 1 on any problem
//   node scripts/build-site.mjs --check       build into a temporary folder and verify it (CI, before deploying)
//   import { PUBLISH, EXCLUDE, classify, build, verify }   used by tests/deploy.test.mjs
//
// Only files committed to git are published, and only those the allowlist names. Everything else (documentation,
// operational scripts, database migrations, server functions, tests, package files) stays in the repository.
// Every top-level entry in the repository must be listed in PUBLISH or EXCLUDE, so a new folder is never
// published, or silently left out, without a decision.
import { execFileSync } from "node:child_process";
import { mkdir, copyFile, readFile, writeFile, readdir, stat, mkdtemp, rm } from "node:fs/promises";
import { createHash } from "node:crypto";
import { tmpdir } from "node:os";
import { join, dirname, resolve, relative, sep, posix } from "node:path";
import { fileURLToPath } from "node:url";
import { transform, build as esbuild } from "esbuild";
import { evalTracer } from "./csp-eval.mjs";

const REPO = resolve(dirname(fileURLToPath(import.meta.url)), "..");

// what the website needs
export const PUBLISH = {
  files: [
    ".nojekyll", "CNAME", "404.html", "index.html", "app.html", "journey.html", "explore.html", "privacy.html", "terms.html", "quality.html", "pricing.html", "status.html", "ai-usage.html",
    "robots.txt", "favicon.ico", "sitemap.xml", "manifest.webmanifest", "sw.js", "gradify.config.js",
    // search pages and files written by scripts/build-seo.mjs (the IndexNow key file proves the site owns the key)
    "about.html", "ambassadors.html", "teachers.html", "accessibility.html", "employers.html", "site-map.html", "llms.txt", "llms-full.txt", "feed.xml", "send.html", "pack.html", "proof.html", "household.html", "institution.html", "learn.html", "verify.html", "community-policy.html", "e0ae881afb2339548688d1f7ff91a66c.txt",
  ],
  // folders published whole, apart from EXCLUDE.inside. Sub-site folders (lawgradify/, medgradify/ …) are matched by
  // name and must each be registered in kit/core/site.js.
  folders: ["assets", "kit", "sitemaps",
    // the 3D studios, built from platform/ (Astro, React, Three.js)
    "universe",
    // search pages written by scripts/build-seo.mjs (SEO_FOLDERS there)
    "tools", "guides", "compare", "glossary", "templates", "topics", "study-plan", "pdf-to-flashcards", "lecture-notes-to-mind-map", "notes-to-cheat-sheet",
    "checklists", "vs", "questions", "exam-traps", "verified", "exam-boards", "exam-prep", "subjects", "revision", "library", "changelog", "youtube-to-flashcards", "notes-to-study-chant", "notes-to-flashcards", "powerpoint-to-flashcards", "study-guide-maker", "what-is-a-good-gpa", "how-to-take-notes", "harvard-referencing", "gcse", "a-level", "set-texts", "poems", "reference", "how-to-memorise", "how-to-revise", "ap", "test-prep", "times-tables", "ks2", "worksheets", ".well-known", "terms", "research", "lessons", "features"],
  subsite: /^[a-z]+gradify$/,
};

// what stays in the repository, and why
export const EXCLUDE = {
  top: {
    ".github": "CI configuration",
    ".claude": "Claude Code dev-server settings",
    "department": "the local AI agent orchestrator (Python), run on a developer's machine",
    ".gitignore": "repository settings",
    ".mcp.json": "Claude Code MCP server settings",
    "README.md": "repository documentation",
    "platform": "source of the 3D studios; what it builds into universe/ is what's published",
    "ios": "the iPhone app's Xcode project and Swift (docs/APPLE-APP-PLAN.md), built with Xcode, not the website",
    "capacitor.config.json": "the iPhone and Android app wrapper's settings (scripts/build-app.mjs, docs/APP-STORE.md), not the website",
    "extension": "the Chrome extension: packaged and published through the Chrome Web Store, not the website",
    "docs": "internal documentation, plans and audit records",
    "campaign": "marketing: ad copy, video scripts and ad creatives",
    "scripts": "operational and deployment scripts",
    "supabase": "database migrations and server function source",
    "data": "catalogue source data, schemas and fictional fixtures (docs/CATALOGUE.md); not published until the owner approves Stage 3 (G3)",
    "tests": "automated tests",
    "labs": "design research prototypes (the Liquid Glass material lab), opened locally and never published",
    "poc": "proofs of concept (the Next.js migration test), built and checked locally, never published",
    "prompts": "the content engine's model prompts and example lessons (docs/CONTENT-ENGINE.md)",
    "content": "the content engine's research briefs, drafts, ledgers and run records: unpublished until approved",
    "knowledge-engine": "handover files for sessions working on the content engine",
    "package.json": "development tooling",
    "package-lock.json": "development tooling",
  },
  // inside published folders: developer material nothing loads (a trailing / means the whole folder). The sub-site
  // templates are what scripts/new-site.mjs copies; published, they're broken pages. Licences and attributions stay.
  inside: ["kit/README.md", "kit/VERSION", "kit/templates/"],
};
const insideExcluded = (f) => EXCLUDE.inside.some((x) => (x.endsWith("/") ? f.startsWith(x) : f === x));

// patterns that must never appear in a published file (the repository-wide check is tests/secrets.test.mjs)
export const SECRET_PATTERNS = [
  ["Anthropic API key", /sk-ant-[A-Za-z0-9_-]{16,}/],
  ["Supabase secret key", /sb_secret_[A-Za-z0-9_-]{16,}/],
  ["Supabase personal access token", /\bsbp_[a-f0-9]{30,}\b/],
  ["private key", /-----BEGIN [A-Z ]*PRIVATE KEY-----/],
  ["GitHub token", /\b(ghp|gho|ghs|ghu|github_pat)_[A-Za-z0-9_]{20,}/],
  ["service-role key assignment", /SERVICE_ROLE_KEY\s*[=:]\s*["'`]?[A-Za-z0-9_.-]{20,}/],
  ["database connection string with a password", /postgres(?:ql)?:\/\/[^\s'"`:@/]+:[^\s'"`@]+@/],
];
const BINARY = /\.(png|jpe?g|gif|webp|glb|gltf|bin|ico|woff2?|ttf|pdf|mp4|wasm)$/i;

export function tracked(root = REPO) {
  return execFileSync("git", ["ls-files", "-z"], { cwd: root, encoding: "utf8" }).split("\0").filter(Boolean);
}

// The files the site would be built from once the current work is committed: tracked files that still exist, plus new
// files git isn't told to ignore. The tests check this, so local changes are validated before anything is committed;
// publishing itself (the build above, run on a clean checkout) still takes committed files only.
export function workingTree(root = REPO) {
  const git = (...args) => execFileSync("git", ["ls-files", "-z", ...args], { cwd: root, encoding: "utf8" }).split("\0").filter(Boolean);
  const deleted = new Set(git("--deleted"));
  return [...new Set(git("--cached", "--others", "--exclude-standard"))].filter((f) => !deleted.has(f)).sort();
}

// every tracked file → publish, exclude, or unclassified (a new top-level entry nobody has decided about)
export function classify(files) {
  const publish = [], excluded = [], unclassified = new Set();
  for (const f of files) {
    const top = f.split("/")[0], isFolder = f.includes("/");
    if (EXCLUDE.top[top] !== undefined) excluded.push(f);
    else if (insideExcluded(f)) excluded.push(f);
    else if (!isFolder && PUBLISH.files.includes(f)) publish.push(f);
    else if (isFolder && (PUBLISH.folders.includes(top) || PUBLISH.subsite.test(top))) publish.push(f);
    else unclassified.add(top);
  }
  return { publish, excluded, unclassified: [...unclassified].sort() };
}

import { aasa } from "./aasa.mjs";
export async function build(out, { root = REPO, files = tracked(root) } = {}) {
  const { publish, unclassified } = classify(files);
  if (unclassified.length) throw new Error(`not in the allowlist or the exclusions: ${unclassified.join(", ")}. Add each to PUBLISH or EXCLUDE in scripts/build-site.mjs`);
  const digests = [], evalOf = evalTracer(root.endsWith(sep) ? root : root + sep);
  for (const f of publish) {
    await mkdir(dirname(join(out, f)), { recursive: true });
    await copyFile(join(root, f), join(out, f));
    await minifyFile(join(out, f), f);
    if (f.endsWith(".html")) await writeFile(join(out, f), withCsp(await readFile(join(out, f), "utf8"), f, { evalFree: !evalOf(await readFile(join(root, f), "utf8"), f) }));
    if (f !== "sw.js") digests.push([f, createHash("sha256").update(await readFile(join(out, f))).digest("hex")]);
  }
  const bundles = await bundlePages(out, { root, publish, evalOf });
  for (const [f, hash] of bundles) digests.push([f, hash]);
  // universal links: only with a real Apple Team ID (scripts/aasa.mjs); never a placeholder
  const link = aasa(); if (link) { await mkdir(join(out, ".well-known"), { recursive: true }); await writeFile(join(out, ".well-known", "apple-app-site-association"), link); digests.push([".well-known/apple-app-site-association", createHash("sha256").update(link).digest("hex")]); }
  await stampServiceWorker(out, deployVersion(digests), bundles.offline);
  return publish;
}

// ---------- bundled pages ----------
// A course page imports about 130 small modules, which on a phone means 130 requests before the course appears. For
// the published site those pages' module scripts are bundled (esbuild, with code splitting) into kit/bundle/: one
// entry per page plus chunks the pages share, so a learner moving between subjects reuses what they already have.
// Everything a page loads later (a unit's notes, a lab, a vendor library) stays a separate chunk or file, loaded when
// needed. The source files are still published unchanged, so every other page, and the tests, use them as before.
// Each module's import.meta.url is rewritten to its original address, so the data, styles and vendor files it finds
// relative to itself are found exactly as they are in the repository.
export const BUNDLE_DIR = "kit/bundle";
// pages that are one app module rather than a course: app.html (the dashboard) loads about 160 modules unbundled
const BUNDLED_APPS = ["kit/app/main.js"];
const MODULE_SCRIPT = /<script type="module"(?: src="([^"]+)")?>([\s\S]*?)<\/script>\s*/g;
export async function bundlePages(out, { root = REPO, publish, evalOf = evalTracer(root.endsWith(sep) ? root : root + sep) }) {
  const entries = {}, sources = {};
  for (const f of publish.filter((x) => x.endsWith(".html"))) {
    const html = await readFile(join(root, f), "utf8"), dir = posix.dirname(f);
    const course = /<script type="module">[^<]*kit\/course\/course\.js/.test(html);
    if (!course && ![...html.matchAll(MODULE_SCRIPT)].some(([, src]) => src && BUNDLED_APPS.includes(target(f, src)))) continue;   // a course page, or an app below
    const parts = [...html.matchAll(MODULE_SCRIPT)].map(([, src, body]) => (src ? `import ${JSON.stringify(`/${target(f, src)}`)};` : body.replace(/(\bfrom\s*|\bimport\s*\(?\s*)(["'])(\.{1,2}\/[^"']+)\2/g, (m, pre, q, ref) => `${pre}${q}/${target(f, ref)}${q}`)));
    if (!parts.length) continue;
    const name = course ? dir.replace(/\/course$/, "").replace(/\//g, "-") || "course" : [dir === "." ? "" : dir.replace(/\//g, "-"), posix.basename(f, ".html")].filter(Boolean).join("-");
    // each script stays its own module, run in the page's order
    parts.forEach((code, i) => { sources[`${name}/${i}.js`] = code; });
    sources[`${name}.js`] = parts.map((_, i) => `import "./${name}/${i}.js";`).join("\n");
    entries[name] = { page: f, entry: `page:${name}.js`, group: course ? "course" : "app" };
  }
  if (!Object.keys(entries).length) return [];
  const kitRoot = join(root, "kit") + sep;
  // course pages and app pages are bundled apart: in one build their few shared modules split each page into ~50 chunks
  const outputs = {}, appOutputs = new Set();
  for (const group of new Set(Object.values(entries).map((e) => e.group))) {
    const result = await esbuild({
      entryPoints: Object.fromEntries(Object.entries(entries).filter(([, e]) => e.group === group).map(([n, e]) => [n, e.entry])),
      bundle: true, splitting: true, format: "esm", minify: true, legalComments: "none", target: "es2020",
      // a production error reports its bundle line and column (kit/core/errors.js); the map turns that back into the
      // source file, which the site already serves (so the map leaves the sources out). Browsers only fetch it in devtools.
      sourcemap: "linked", sourcesContent: false,
      outdir: join(out, BUNDLE_DIR), entryNames: "[name]-[hash]", chunkNames: "c-[hash]", metafile: true, write: true,
      absWorkingDir: root, logLevel: "silent", external: ["node:*"],   // a node: import only runs under Node (tests, scripts)
      plugins: [{
        name: "gradify-pages",
        setup(b) {
          b.onResolve({ filter: /^page:/ }, (a) => ({ path: a.path.slice(5), namespace: "page" }));
          b.onResolve({ filter: /^\.\// , namespace: "page" }, (a) => ({ path: posix.join(posix.dirname(a.importer), a.path), namespace: "page" }));
          b.onResolve({ filter: /^\//, namespace: "page" }, (a) => ({ path: join(root, a.path.slice(1)) }));
          b.onLoad({ filter: /.*/, namespace: "page" }, (a) => ({ contents: sources[a.path], loader: "js", resolveDir: root }));
          // a module finds its files relative to where it lives in the repository, not where its chunk is published
          b.onLoad({ filter: /\.js$/ }, async (a) => {
            if (!a.path.startsWith(kitRoot) && a.path !== join(root, "gradify.config.js")) return undefined;
            const src = await readFile(a.path, "utf8");
            if (!src.includes("import.meta.url")) return undefined;
            const rel = relative(join(out, BUNDLE_DIR), join(out, relative(root, a.path))).split(sep).join("/");
            return { contents: src.replace(/\bimport\.meta\.url\b/g, `new URL(${JSON.stringify(rel)}, import.meta.url).href`), loader: "js" };
          });
        },
      }],
    });
    Object.assign(outputs, result.metafile.outputs);
    if (group === "app") for (const f of Object.keys(result.metafile.outputs)) if (!f.endsWith(".map")) appOutputs.add(f);
  }
  // each map names its sources relative to where this build ran; the site serves them at their repository path
  for (const file of Object.keys(outputs).filter((f) => f.endsWith(".map"))) {
    const at = resolve(root, file), map = JSON.parse(await readFile(at, "utf8"));
    map.sources = map.sources.map((src) => {
      const rel = relative(root, resolve(dirname(at), src)).split(sep).join("/");
      return rel.startsWith("..") ? `inline:${src.split("/").slice(-2).join("/")}` : `/${rel}`;   // a page's own inline script
    });
    await writeFile(at, JSON.stringify(map));
  }
  const made = [];
  made.offline = [];   // the app pages' bundled files: the service worker must keep these, not only the sources
  for (const [file, o] of Object.entries(outputs)) {
    const rel = relative(out, resolve(root, file)).split(sep).join("/");
    made.push([rel, createHash("sha256").update(await readFile(join(out, rel))).digest("hex")]);
    if (appOutputs.has(file)) made.offline.push(rel);
    // a page's own entry (a unit's notes or a lab loaded later is an entry too, of its own chunk)
    const name = o.entryPoint?.startsWith("page:") && o.entryPoint.replace(/^page:/, "").replace(/\.js$/, "");
    if (!entries[name]) continue;
    const { page } = entries[name];
    // the page loads its bundle, and asks for the chunks it needs at once in parallel rather than one after another
    const url = (p) => posix.relative(posix.dirname(page), p);
    const pre = o.imports.filter((i) => i.kind === "import-statement").map((i) => relative(out, resolve(root, i.path)).split(sep).join("/"));
    let html = await readFile(join(out, page), "utf8");
    html = html.replace(/<meta http-equiv="Content-Security-Policy" content="[^"]*">/, "");
    // the preload list of every source module (scripts/preload-modules.mjs) is for the unbundled page
    html = html.replace(/\s*<!-- module-preload:[\s\S]*?<!-- \/module-preload -->/, "");
    html = html.replace(/\s*<link rel="modulepreload" href="[^"]*">/g, "");   // a source module's preload, now inside the bundle
    let first = true;
    html = html.replace(MODULE_SCRIPT, () => {
      if (!first) return "";
      first = false;
      return `${pre.map((p) => `<link rel="modulepreload" href="${url(p)}">`).join("")}<script type="module" src="${url(rel)}"></script>\n`;
    });
    // a bundle runs the same modules as the page's sources, so the page keeps the eval decision made from them
    await writeFile(join(out, page), withCsp(html, page, { evalFree: !evalOf(await readFile(join(root, page), "utf8"), page) }));
  }
  return made;
}

// Published CSS and JS are minified (whitespace, comments, local names; no bundling here (course pages are bundled
// separately, by bundlePages below), no top-level renames, so scripts that
// share globals and ES modules behave the same). Smaller files mean fewer bytes over the wire and in the service worker's
// cache. sw.js stays as written (its cache name is stamped by text), and a file esbuild can't parse is published unchanged.
async function minifyFile(path, name) {
  const loader = name.endsWith(".css") ? "css" : name.endsWith(".js") ? "js" : null;
  if (!loader || name === "sw.js" || /\.min\.(js|css)$/.test(name)) return;
  try {
    const src = await readFile(path, "utf8");
    const { code } = await transform(src, { loader, minify: true, legalComments: "none", target: "es2020" });
    if (code.length < src.length) await writeFile(path, code);
  } catch { /* keep the original */ }
}

// ---------- Content-Security-Policy ----------
// Every published page gets a CSP <meta> written here, at build time, because GitHub Pages can't send headers and the
// hashes would churn on every edit if they lived in the source. Scripts run only from this site, the three pinned CDN
// packages loaded on demand (Tesseract for reading images, KaTeX for maths), and the page's own inline scripts and
// inline event handlers, each allowed by its SHA-256. So markup injected through innerHTML can't run script:
// <img onerror=…> or javascript: links are refused. 'unsafe-eval' is there only for pages that may need it: the diagram
// renderers compile their spec expressions with new Function (kit/diagrams/renderers.js, business-core.js) and
// Tesseract compiles WebAssembly. scripts/csp-eval.mjs follows each page's modules from its source and leaves eval out
// of every page that can't reach code like that (most of the site). Styles, images and fetches stay broad: the
// policy is aimed at script injection.
const { SUPABASE_URL } = await import(new URL("../gradify.config.js", import.meta.url));
export const CSP_SCRIPT_HOSTS = [
  "https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/", // kit/notes/kb/view-blocks.js, kit/tools/handwriting.js
  "https://cdn.jsdelivr.net/npm/tesseract.js@v5.1.1/", // the worker Tesseract starts (its default workerPath)
  "https://cdn.jsdelivr.net/npm/tesseract.js-core@v5.1.1/", // the OCR engine the worker loads (its default corePath)
  "https://cdn.jsdelivr.net/npm/katex@0.16.11/", // kit/notes/kb/view.js
];
// analytics hosts, a separate and deliberately short list: these scripts load only after the visitor's consent (Google
// Analytics and the Google Ads tag it loads, kit/core/consent.js; Microsoft Clarity on the search pages, assets/seo.js).
// Without them the CSP would silently switch analytics off. tests/deploy.test.mjs pins this exact list.
export const CSP_ANALYTICS_HOSTS = ["https://www.googletagmanager.com", "https://www.googleadservices.com", "https://googleads.g.doubleclick.net", "https://*.clarity.ms"];
const sha256 = (s) => `'sha256-${createHash("sha256").update(s, "utf8").digest("base64")}'`;
const decodeAttr = (s) => s.replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
const INLINE_SCRIPT = /<script\b(?![^>]*\ssrc=)[^>]*>([\s\S]*?)<\/script>/gi;

export function cspFor(html, { evalFree = false } = {}) {
  const scripts = new Set(), handlers = new Set();
  for (const m of html.matchAll(INLINE_SCRIPT)) scripts.add(sha256(m[1]));
  const markup = html.replace(INLINE_SCRIPT, "");
  for (const m of markup.matchAll(/\son[a-z]+="([^"]*)"/gi)) handlers.add(sha256(decodeAttr(m[1])));
  for (const m of markup.matchAll(/\son[a-z]+='([^']*)'/gi)) handlers.add(sha256(decodeAttr(m[1])));
  const supabase = SUPABASE_URL ? ` wss://${new URL(SUPABASE_URL).host}` : "";
  return [
    "default-src 'self'",
    `script-src 'self'${evalFree ? "" : " 'unsafe-eval'"}${handlers.size ? " 'unsafe-hashes'" : ""} ${[...scripts, ...handlers].join(" ")} ${CSP_SCRIPT_HOSTS.join(" ")} ${CSP_ANALYTICS_HOSTS.join(" ")}`.replace(/\s+/g, " "),
    "style-src 'self' 'unsafe-inline' https://cdn.jsdelivr.net/npm/katex@0.16.11/",
    "font-src 'self' data: https://cdn.jsdelivr.net/npm/katex@0.16.11/",
    "img-src 'self' data: blob: https:",
    "media-src 'self' data: blob: https:",
    `connect-src 'self' https:${supabase}`,
    "frame-src 'self' https://www.youtube-nocookie.com https://player.vimeo.com",
    "worker-src 'self' blob:",
    "manifest-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
  ].join("; ");
}

// the page with its CSP <meta> first in <head> (after <meta charset>, which must stay within the first bytes)
export function withCsp(html, name = "page", { evalFree = false } = {}) {
  if (/http-equiv=["']Content-Security-Policy["']/i.test(html)) throw new Error(`${name}: already has a CSP <meta>; the build writes it`);
  const meta = `<meta http-equiv="Content-Security-Policy" content="${cspFor(html, { evalFree })}">`;
  if (/<meta charset[^>]*>/i.test(html)) return html.replace(/<meta charset[^>]*>/i, (m) => `${m}\n  ${meta}`);
  if (/<head\b[^>]*>/i.test(html)) return html.replace(/<head\b[^>]*>/i, (m) => `${m}\n  ${meta}`);
  throw new Error(`${name}: no <head> to put the Content-Security-Policy in`);
}

// the CSP a built page carries, or null
export const cspOf = (html) => html.match(/<meta http-equiv="Content-Security-Policy" content="([^"]*)">/i)?.[1] ?? null;

// the deploy's version: a hash of each published path with its own file's hash, sorted, so no two different sites share one
export const deployVersion = (digests) =>
  createHash("sha256").update(JSON.stringify([...digests].sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0)))).digest("hex").slice(0, 12);

// The service worker serves each deploy from its own cache (sw.js): its cache name carries a hash of everything
// published, so a deploy that changes anything installs a new worker with a fresh, consistent cache, and one that
// changes nothing keeps the old one.
export async function stampServiceWorker(out, version, offline = []) {
  const file = join(out, "sw.js");
  const text = await readFile(file, "utf8").catch(() => null); if (text === null) return;
  const stamped = text.replace(/const CACHE = "(gradify-v\d+)";/, `const CACHE = "$1-${version}";`);
  if (stamped === text) throw new Error("sw.js: no CACHE name to stamp with the deploy version");
  if (offline.length && !stamped.includes("const SHELL = [")) throw new Error("sw.js: no SHELL list to add the bundled app files to");
  await writeFile(file, stamped.replace("const SHELL = [", () => `const SHELL = [${offline.map((f) => `${JSON.stringify(f)},`).join("")}`));
}

async function walk(dir, base = dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) out.push(...await walk(p, base)); else out.push(relative(base, p).split(sep).join("/"));
  }
  return out;
}

// local references a file makes: HTML attributes and inline modules, JS imports and new URL(…, import.meta.url),
// CSS url() and @import, manifest icons, and the service worker's offline list
const EXTERNAL = /^(?:[a-z][a-z0-9+.-]*:|#|\/\/|data:)/i;
export function references(file, text) {
  const refs = [];
  const add = (r) => { if (r && !EXTERNAL.test(r) && !/\$\{|\{\{|`/.test(r)) refs.push(r); };
  const all = (re) => { for (const m of text.matchAll(re)) add(m[1]); };
  const js = () => {
    all(/\b(?:import|export)\s[^;'"`]*?\sfrom\s*["']([^"']+)["']/g);
    all(/\bimport\s*["']([^"']+)["']/g);
    all(/\bimport\(\s*["']([^"']+)["']\s*\)/g);
    all(/new URL\(\s*["']([^"']+)["']\s*,\s*import\.meta\.url\s*\)/g);
  };
  if (/\.html$/.test(file)) { all(/\s(?:href|src)="([^"]+)"/g); all(/\s(?:href|src)='([^']+)'/g); js(); }
  else if (/\.m?js$/.test(file)) js();
  else if (/\.css$/.test(file)) { all(/url\(\s*["']?([^"')]+)["']?\s*\)/g); all(/@import\s+["']([^"']+)["']/g); }
  else if (/\.webmanifest$/.test(file)) { try { const m = JSON.parse(text); [m.start_url, ...(m.icons || []).map((i) => i.src)].forEach(add); } catch { /* not JSON: nothing to resolve */ } }
  if (file === "sw.js") { const shell = text.match(/const SHELL = \[([\s\S]*?)\];/); if (shell) for (const m of shell[1].matchAll(/"([^"]*)"/g)) add(m[1] || "./"); }
  return [...new Set(refs.map((r) => r.split(/[?#]/)[0]).filter(Boolean))];
}

// resolve a reference made by `from` (a path inside the site) to a site path, or null if it leaves the site
function target(from, ref) {
  const p = ref.startsWith("/") ? posix.normalize(ref.slice(1)) : posix.normalize(posix.join(posix.dirname(from), ref));
  return p.startsWith("..") ? null : p.replace(/^\.\/?/, "");
}
async function present(root, p) {
  const s = await stat(join(root, p)).catch(() => null);
  if (!s) return false;
  return s.isDirectory() ? Boolean(await stat(join(root, p, "index.html")).catch(() => null)) : true;
}

// Checks a built site. Problems are returned as plain sentences; an empty list means it may be published.
export async function verify(out, { root = REPO, files = tracked(root) } = {}) {
  const problems = [];
  const built = (await walk(out)).sort();
  const { publish } = classify(files);
  const expected = new Set(publish), have = new Set(built);

  // 1. nothing that isn't allowlisted, and nothing from an excluded place
  for (const f of built) {
    const top = f.split("/")[0];
    if (EXCLUDE.top[top] !== undefined || insideExcluded(f)) problems.push(`excluded file published: ${f} (${EXCLUDE.top[top] ?? "developer material"})`);
    else if (!expected.has(f) && !f.startsWith(`${BUNDLE_DIR}/`)) problems.push(`not in the allowlist: ${f}`);
  }
  // 2. every allowlisted file is there
  for (const f of expected) if (!have.has(f)) problems.push(`missing: ${f}`);
  for (const f of ["index.html", "404.html", "CNAME", "sw.js", "app.html", "gradify.config.js"]) if (!have.has(f)) problems.push(`required file missing: ${f}`);

  // 3. every sub-site folder in the repository is published with its home page
  const folders = [...new Set(files.map((f) => f.split("/")[0]).filter((t) => PUBLISH.subsite.test(t) && files.some((f) => f.startsWith(`${t}/`))))];
  const { SITES, slugOf } = await import(new URL("../kit/core/site.js", import.meta.url));
  const registered = new Set(SITES.map(slugOf));
  for (const s of folders) {
    if (!registered.has(s)) problems.push(`${s}/ is not a registered Gradify site (kit/core/site.js), so it isn't published by name`);
    if (!have.has(`${s}/index.html`)) problems.push(`sub-site home missing: ${s}/index.html`);
  }

  // 4. every reference that resolves in the repository still resolves in the built site
  for (const f of built.filter((x) => /\.(html|m?js|css|webmanifest)$/.test(x))) {
    const text = await readFile(join(out, f), "utf8");
    for (const ref of references(f, text)) {
      const p = target(f, ref);
      if (p === null) continue;
      if (await present(root, p) && !await present(out, p)) problems.push(`${f} needs ${ref}, which is not published`);
    }
  }

  // 5. no credential in anything published
  for (const f of built.filter((x) => !BINARY.test(x))) {
    const text = await readFile(join(out, f), "utf8");
    for (const [name, re] of SECRET_PATTERNS) if (re.test(text)) problems.push(`${f}: looks like a ${name}`);
  }
  // 6. every page carries a Content-Security-Policy that allows exactly its own inline scripts and handlers, and eval
  // only where its source modules may need it (scripts/csp-eval.mjs)
  const evalOf = evalTracer(root.endsWith(sep) ? root : root + sep);
  for (const f of built.filter((x) => x.endsWith(".html"))) {
    const html = await readFile(join(out, f), "utf8"), csp = cspOf(html);
    const source = await readFile(join(root, f), "utf8").catch(() => null), evalFree = source !== null && !evalOf(source, f);
    if (!csp) problems.push(`${f}: no Content-Security-Policy`);
    else if (csp !== cspFor(html, { evalFree })) problems.push(`${f}: its Content-Security-Policy doesn't match its inline scripts or its need for eval`);
  }
  return { problems, files: built.length };
}

// ---------- command line ----------
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const arg = process.argv[2];
  if (!arg) { console.error("usage: node scripts/build-site.mjs <out-dir> | --check"); process.exit(2); }
  const out = arg === "--check" ? await mkdtemp(join(tmpdir(), "gradify-site-")) : resolve(arg);
  if (arg !== "--check" && (await readdir(out).catch(() => [])).length) { console.error(`${out} is not empty`); process.exit(2); }
  try {
    const n = (await build(out)).length;
    const { problems, files } = await verify(out);
    if (problems.length) {
      console.error(`The site build failed ${problems.length} check(s); nothing should be published:\n- ${problems.join("\n- ")}`);
      process.exitCode = 1;
    } else {
      const { excluded } = classify(tracked());
      console.log(`Site built: ${files} files (${n} allowlisted), ${excluded.length} repository files left out (${Object.keys(EXCLUDE.top).join(", ")}, ${EXCLUDE.inside.join(", ")}). All checks passed.`);
    }
  } finally {
    if (arg === "--check") await rm(out, { recursive: true, force: true });
  }
}
