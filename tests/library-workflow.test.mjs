// The scheduled library refresh (.github/workflows/library.yml) must stay the full tested pipeline, never a shortcut:
// it calls ci.yml (every test, then the deploy, which only runs once the tests pass), on main, queued not raced.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const lib = readFileSync(new URL("../.github/workflows/library.yml", import.meta.url), "utf8");
const ci = readFileSync(new URL("../.github/workflows/ci.yml", import.meta.url), "utf8");

test("library refresh: runs the whole tested pipeline every two hours, queued, with no deploy of its own", () => {
  assert.match(lib, /cron: "17 \*\/2 \* \* \*"/);
  assert.match(lib, /uses: \.\/\.github\/workflows\/ci\.yml/);
  assert.match(lib, /concurrency:\s*\n\s*group: library-refresh\s*\n\s*cancel-in-progress: false/);
  assert.doesNotMatch(lib, /deploy-pages|upload-pages-artifact|build-site|checkout/, "it deploys only through ci.yml");
  assert.match(ci, /\n  workflow_call:\n/);
  assert.match(ci, /needs: \[test, signed-in\]/, "the deploy waits for the required checks");
  assert.match(ci, /if: github\.ref == 'refs\/heads\/main' && github\.event_name != 'pull_request'/);
  assert.match(ci, /group: pages\s*\n\s*cancel-in-progress: false/);
  assert.match(ci, /node scripts\/build-library\.mjs "\$RUNNER_TEMP\/site"/);
});
