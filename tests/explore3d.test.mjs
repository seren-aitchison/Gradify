// Explore in 3D (kit/react-src/explore3d.tsx): every card must open something that exists, with a picture.
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";

const src = readFileSync("kit/react-src/explore3d.tsx", "utf8");
const cards = [...src.matchAll(/model\("([a-z]+)", "[^"]*", "[^"]*", "[A-Za-z]+", "([a-z]+)"\)/g)];

test("every 3D model card has its page and its picture", () => {
  assert.ok(cards.length >= 12);
  for (const [, id, site] of cards) {
    assert.ok(existsSync(`${site}/3d.html`), `${site}/3d.html`);
    assert.ok(existsSync(`kit/models/previews/${id}-960.webp`), `preview for ${id}`);
    assert.match(readFileSync("kit/models/index.js", "utf8"), new RegExp(`file: "${id}\\.js"`), id);
  }
});

test("every molecule has a picture", () => {
  const { molecules } = JSON.parse(readFileSync("kit/visuals/molecules/index.json", "utf8"));
  for (const m of molecules) assert.ok(existsSync(`kit/visuals/molecules/${m.id}-960.webp`), m.id);
});

test("the TypeScript type checks", () => { execFileSync("npx", ["tsc", "--noEmit"], { stdio: "pipe" }); });
