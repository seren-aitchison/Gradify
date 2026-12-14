import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { evalTracer, GUARDED, DYNAMIC } from "../scripts/csp-eval.mjs";
import { cspFor } from "../scripts/build-site.mjs";

const read = (p) => readFile(new URL(`../${p}`, import.meta.url), "utf8");
const evalOf = evalTracer();

test("the trace's assumptions still hold: each guarded import in seo.js runs only behind its element", async () => {
  const seo = (await read("assets/seo.js")).split("\n");
  for (const [, target, selector] of GUARDED["assets/seo.js"]) {
    const lines = seo.filter((l) => l.includes(`"/${target}"`));
    assert.ok(lines.length, `seo.js still imports ${target}`);
    for (const l of lines) assert.ok(l.includes(`"${selector}"`), `seo.js imports ${target} only behind ${selector}: ${l.trim().slice(0, 120)}`);
  }
});

test("every run-time import in theme-boot.js leads to a file the trace knows", async () => {
  const src = await read("kit/core/theme-boot.js"), known = DYNAMIC["kit/core/theme-boot.js"]();
  const targets = [...src.matchAll(/import\(\w+\.replace\([^,]+,\s*"([^"]+)"\)/g)].map((m) => m[1]);
  assert.ok(targets.length >= 5);
  for (const t of targets) assert.ok(known.some((k) => k.endsWith(t)), `theme-boot.js imports …${t}, which csp-eval.mjs doesn't list`);
});

test("pages that can reach code compilation keep 'unsafe-eval'; pages that can't, lose it", async () => {
  assert.equal(evalOf(await read("guides/active-recall/index.html"), "guides/active-recall/index.html"), null);
  assert.equal(evalOf(await read("lessons/biology/u02-04/index.html"), "lessons/biology/u02-04/index.html"), null);
  assert.match(evalOf(await read("app.html"), "app.html") || "", /./, "the app keeps eval");
  assert.match(evalOf(`<script type="module" src="/kit/diagrams/renderers.js"></script>`, "x.html") || "", /compiles code/);
  assert.match(evalOf(`<script type="module">import("/kit/" + name)</script>`, "x.html") || "", /inline script/);
  assert.match(evalOf(`<script src="https://example.com/a.js"></script>`, "x.html") || "", /loads https/);
  assert.match(evalOf(`<script type="module" src="/kit/nope-missing.js"></script>`, "x.html") || "", /can't find/);
  // a guarded import counts only when the page has its element
  const seo = `<script type="module" src="/assets/seo.js"></script>`;
  assert.equal(evalOf(`<main>${seo}</main>`, "x.html"), null);
  assert.match(evalOf(`<main data-topic="1">${seo}</main>`, "x.html") || "", /topic\.js/);
});

test("cspFor leaves 'unsafe-eval' in unless told the page is eval-free", () => {
  const src = (o) => cspFor("<head></head>", o).split("; ").find((d) => d.startsWith("script-src "));
  assert.match(src(), /'unsafe-eval'/);
  assert.doesNotMatch(src({ evalFree: true }), /unsafe-eval/);
});
