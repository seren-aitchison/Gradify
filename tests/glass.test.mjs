import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
const css = await readFile(new URL("../kit/app/app.css", import.meta.url), "utf8");
const part = css.slice(css.indexOf("Liquid Glass utilities"));
test("the shared glass pass keeps its rim still and avoids glass inside glass", () => {
  assert.doesNotMatch(part, /animation\s*:|@keyframes/, "the rainbow edge must not turn");
  assert.match(part, /\.lg-dense[^{]*\{[^}]*backdrop-filter:none/, "dense screens drop the blur");
  assert.doesNotMatch(part, /\.panel\s+\.panel|\.lg-glass\s+\.lg-glass/, "no nested glass selectors");
});
test("the screens use the shared classes instead of their own glass styles", async () => {
  for (const f of ["grades-views", "papers-views", "ask-views", "sheet-views", "day-views"]) {
    const s = await readFile(new URL(`../kit/app/${f}.js`, import.meta.url), "utf8");
    assert.match(s, /lg-page/, f); assert.doesNotMatch(s, /backdrop-filter/, `${f} must not copy glass styles`);
  }
  const life = await readFile(new URL("../kit/app/life.css", import.meta.url), "utf8");
  assert.doesNotMatch(life, /backdrop-filter:\s*blur/, "life.css uses the shared utility");
});

test("calm mode and reduced transparency switch the blur off on the shared glass", () => {
  assert.match(css, /html\[data-life-calm="1"\] :is\(\.lg-glass[^{]*\{[^}]*backdrop-filter:none/);
  assert.match(css, /prefers-reduced-transparency: reduce\)\{[^}]*backdrop-filter:none/);
});
