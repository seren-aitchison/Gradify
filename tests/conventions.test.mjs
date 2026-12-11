// Gradify's interaction language (docs/CONVENTIONS.md): the same thing works the same way in every tool. These checks
// keep it that way: a tool that brings back its own dialog, toast or way of drawing a screen fails here, with the shared
// part to use instead.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { errorState, emptyState } from "../kit/ui/states.js";

const SKIP = /(^|\/)(vendor|node_modules)(\/|$)/;
function* files(dir, ext = ".js") {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (SKIP.test(p)) continue;
    if (statSync(p).isDirectory()) yield* files(p, ext);
    else if (p.endsWith(ext)) yield p;
  }
}
// code without its comments, so a rule may be described in prose
const code = (src) => src.replace(/(^|[\s;{}(),])\/\*[\s\S]*?\*\//g, "$1")   // a block comment, not "image/*" in a string
  .split("\n").map((l) => l.replace(/(^|[^:"'`\\])\/\/.*$/, "$1")).join("\n");

test("one way to ask (331, 334, 338): no confirm(), prompt() or alert(), anywhere", () => {
  const bad = [];
  for (const dir of ["kit", "assets"]) for (const f of files(dir)) {
    const lines = code(readFileSync(f, "utf8")).split("\n");
    lines.forEach((l, i) => { if (/(^|[^.\w$])(window\.)?(confirm|prompt|alert)\(\s*[`"']/.test(l)) bad.push(`${f}:${i + 1}`); });
  }
  assert.deepEqual(bad, [], "use ask(), askText() or confirmDestructive() from kit/ui/overlay.js (and Undo for what can be undone)");
});

test("one toast (331, 346): no tool keeps its own toast region", () => {
  const bad = [];
  for (const f of files("kit")) {
    if (f.endsWith("ui/feedback.js")) continue;
    const src = code(readFileSync(f, "utf8"));
    if (/class="[^"]*-toasts?\b[^"]*"[^>]*role="status"|role="status"[^>]*class="[^"]*-toasts?\b/.test(src)) bad.push(f);
  }
  assert.deepEqual(bad, [], "use toast() from kit/ui/feedback.js");
});

test("one way to draw a screen (336, 341): every app screen draws through its route's own view", () => {
  const src = readFileSync("kit/app/main.js", "utf8");
  // the screens named in the route table, and the ones added to it later
  const table = src.match(/^const routes = \{([\s\S]*?)\};$/m)[1];   // the whole table, over as many lines as it takes
  const named = [...table.matchAll(/:\s*(render\w+)/g), ...src.matchAll(/^routes\.\w+ = (render\w+);/gm)].map((m) => m[1]);
  assert.ok(named.length > 15, "found the app's screens");
  for (const n of new Set(named)) {
    const at = src.search(new RegExp(`^(async )?function ${n}\\(`, "m"));
    assert.ok(at >= 0, `${n} is defined`);
    const head = src.slice(at, src.indexOf("\n", at)), firstLine = src.slice(src.indexOf("\n", at) + 1).split("\n")[0];
    // a one-line screen that never touches the page (a redirect, say) has nothing to draw
    if (/\}\s*$/.test(head) && !/\bview\b|[^.\w$]\$\(/.test(head)) continue;
    // its route's own view: taken as its first line, or as a parameter defaulting to it (for a screen another hands on to)
    assert.ok(/const view = routeStage;/.test(firstLine) || /\bview = routeStage\b/.test(head), `${n} starts by taking its route's own view (a slow screen then can't draw over a later one)`);
    // and looks things up only in that view, so an opening a newer one replaced never wires the newer one's controls
    // (a screen that only hands its view to another module, written on one line, has nothing of its own to look up)
    if (/\}\s*$/.test(head) && !/[^.\w$]\$\(/.test(head)) continue;
    const top = src.slice(at).split("\n").slice(1, 4).join("\n");
    assert.match(top, /const \$ = \(sel, el = view\) => el\.querySelector\(sel\);/, `${n} scopes $() to its own view`);
  }
  // the routes written in place, in the table or added to it, take it as their third argument
  for (const m of src.matchAll(/^routes\.(\w+) = (async )?\(([^)]*)\) =>/gm)) assert.match(m[3], /\bview\b/, `routes.${m[1]} takes its route's view`);
  // (or hand over to renderSupport, which takes the route's own view itself, before it loads anything)
  for (const m of table.matchAll(/([\w-]+"?):\s*(async )?\(([^)]*)\) =>\s*(\w+)/g)) if (m[4] !== "renderSupport") assert.match(m[3], /\bview\b/, `routes.${m[1]} takes its route's view and passes it on`);
  if (/=>\s*renderSupport\(/.test(table)) assert.match(src, /async function renderSupport\(draw\) \{\n\s+const view = routeStage;/, "renderSupport takes its route's own view");
});

test("errors (343): what went wrong, why, and always a way on", () => {
  const html = errorState({ what: "Your plan didn't load", why: "Check your connection <now>", back: { label: "Back to Today", href: "#/today" } });
  assert.match(html, /role="alert"/);
  assert.match(html, /Your plan didn(&#39;|')t load/);
  assert.match(html, /Check your connection &lt;now&gt;/);   // the reason is text, never markup
  assert.match(html, />Try again</);
  assert.match(html, /href="#\/today"[^>]*><span>Back to Today/);
  // nothing known about why: it still says nothing is lost
  assert.match(errorState({ retry: false }), /Nothing you've done is lost/);
  assert.doesNotMatch(errorState({ retry: false }), /data-empty-act/);   // no Try again button
});

test("empty states (342) say why and offer the next step", () => {
  const html = emptyState({ icon: "cards", title: "No flashcards due", body: "You're up to date.", actions: [{ label: "Study a lesson", href: "#/learn", primary: true }] });
  assert.match(html, /No flashcards due/);
  assert.match(html, /Study a lesson/);
});
