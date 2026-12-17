import test from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, readFile, rm, access } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { aasa, BUNDLE_ID } from "../scripts/aasa.mjs";
import { build } from "../scripts/build-site.mjs";

test("no Team ID, or an obvious placeholder, publishes nothing", () => {
  for (const t of [undefined, "", "TEAMID", "XXXXXXXXXX", "0000000000", "1234567890", "abc", "ABCDE1234", "abcde12345", "ABCDE123456"]) assert.equal(aasa(t), null, String(t));
});
test("a real-looking Team ID makes the file, for this app's bundle id, and no other", () => {
  const f = JSON.parse(aasa("A1B2C3D4E5"));
  assert.deepEqual(f.applinks.details[0].appIDs, [`A1B2C3D4E5.${BUNDLE_ID}`]); assert.equal(f.applinks.details[0].components[0]["/"], "/app.html"); assert.deepEqual(f.webcredentials.apps, [`A1B2C3D4E5.${BUNDLE_ID}`]);
});
test("the build writes it only when the variable is set to a real Team ID", { timeout: 200000 }, async () => {
  const had = process.env.GRADIFY_APPLE_TEAM_ID, a = await mkdtemp(join(tmpdir(), "aasa-")), b = await mkdtemp(join(tmpdir(), "aasa-"));
  try {
    delete process.env.GRADIFY_APPLE_TEAM_ID; await build(a);
    await assert.rejects(access(join(a, ".well-known", "apple-app-site-association")), "not published without a Team ID");
    process.env.GRADIFY_APPLE_TEAM_ID = "A1B2C3D4E5"; await build(b);
    assert.match(await readFile(join(b, ".well-known", "apple-app-site-association"), "utf8"), /A1B2C3D4E5\.com\.getgradify\.app/);
  } finally { if (had === undefined) delete process.env.GRADIFY_APPLE_TEAM_ID; else process.env.GRADIFY_APPLE_TEAM_ID = had; await rm(a, { recursive: true, force: true }); await rm(b, { recursive: true, force: true }); }
});
