#!/usr/bin/env node
// Copy lint: scans the user-facing strings in kit/ and the site's hand-written HTML for phrases the brand voice
// forbids (docs/BRAND-VOICE.md). Run `node scripts/check-copy.mjs`; it exits 1 on any finding that is not on the
// ALLOWED list below. tests/copy.test.mjs runs the same scan under `npm test`.
//
// Scope:   kit/**/*.{js,mjs,html} and the root-level *.html pages (about, pricing, index, ...).
// Skipped: node_modules, kit/api, kit/data, kit/vendor (not our copy), kit/courses (generated lesson content),
//          lessons/ and every other generated page (built by scripts/seo, not hand-written).
// Comments are ignored (a code comment saying "no streak lost" is not copy); strings, templates and HTML text are scanned.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative, sep, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");

/** The banned phrases. `id` is what the allow-list names; `sec` is the section of docs/strategy/STRATEGY-SESSION-MINUTES.md
 *  that sets the rule; `skip` lists path prefixes where the rule does not apply (science content that uses the word). */
export const BANNED = [
  // streak-loss framing (minutes sec 17, 33: "no streaks or loss framing"; R20)
  { id: "streak-loss", sec: "17, 33", why: "loss framing about a streak",
    re: /(don['’]?t|do not|never) (break|lose|let|end) (your|the|a) (\d+[- ]day )?streak|(break|lose|losing|protect|save|keep) (your|the|a) (\d+[- ]day )?streak|streaks? (is |was |are )?(at risk|broken|lost|ends|about to end|dies|resets?)|streak.{0,40}ends (at midnight|tonight)|streak (shield|freeze)|\bstreaks? (starts|start) again/i,
    skip: ["kit/labs/", "kit/models/"] },
  // any streak at all: Gradify uses Momentum and mastery progress instead (sec 17, 19, 33, 35; R20)
  { id: "streak", sec: "17, 33", why: "streaks are being retired; use Momentum or mastery progress",
    re: /\bstreaks?\b/i, skip: ["kit/labs/", "kit/models/"] },
  // "I noticed" and any inference stated as fact about the user (sec 27, 29, 35; R54)
  { id: "noticed", sec: "27, 29", why: 'never say "I noticed"; the app just does it',
    re: /\b(I|we)(['’]ve| have)? noticed\b|\b(Gradify|Gradify AI|the app|your tutor) noticed\b|\bI['’]ve (spotted|detected|been watching)\b|\bI['’]m watching you\b/i },
  // fake urgency (sec 7; R64)
  { id: "fake-urgency", sec: "7", why: "no fake urgency",
    re: /\blast chance\b|\bhurry\b|\bact now\b|\bact fast\b|\blimited[- ]time\b|\boffer ends\b|\bsale ends\b|\bends (tonight|today|at midnight)\b|\btoday only\b|\bdon['’]?t miss out\b|\bbefore it['’]s too late\b|\bonly \d+ (spots?|places?|seats?|left|remaining)\b|\bwhile (stocks|spots|places) last\b|\bselling fast\b|\balmost gone\b|\bexpires (soon|tonight)\b/i },
  // guilt, loss and comparison (sec 17, 19, 26; R20, R26, R47, R51)
  { id: "guilt", sec: "17, 26", why: "never guilt, never pressure",
    re: /\byou (just )?missed (a day|yesterday|your)\b|\byou haven['’]t (studied|opened|logged|practised|practiced) (today|in|for)\b|\bwe miss you\b|\bfalling behind\b|\byou['’]re (falling )?behind\b|\byou['’]ll lose\b|\bdon['’]t lose (your|the) (progress|xp|momentum)\b|\btop \d+ ?%/i,
    skip: ["kit/labs/", "kit/models/"] },
  // generic-company filler: if any other app could have written the line, rewrite it (sec 26)
  { id: "generic", sec: "26", why: "generic-company filler; say the specific thing",
    re: /\bunlock your (full |true )?potential\b|\bsupercharge\b|\bgame[- ]chang(er|ing)\b|\brevolutioni[sz]e\b|\bcutting[- ]edge\b|\bunleash\b|\bseamless(ly)?\b|\btake (it|your (learning|studies|revision|revision)) to the next level\b|\btake your (learning|studies|revision) to\b/i,
    skip: ["kit/labs/", "kit/models/"] },
];

/** Findings that break a rule today and are waived until the named packet fixes them. Every entry must say which packet
 *  retires it. The test fails if an entry no longer matches anything, so this list can only shrink. */
export const ALLOWED = [
  // Streak features: another packet retires streaks (R20), so the copy that describes them stays until then.
  // P18 (retire streaks; Momentum and mastery progress instead) owns every entry in this block.
  ...[
    "index.html", "journey.html", "pricing.html", "site-map.html",
    "kit/app/inbox-feed.js", "kit/app/main.js", "kit/app/notify-views.js", "kit/app/widgets.js",
    "kit/core/access-panel.js", "kit/core/install.js", "kit/core/site-content.js", "kit/core/site-pages.js",
    "kit/course/course.js",
    "kit/game/achievements.js", "kit/game/app-icons.js", "kit/game/dots-view.js", "kit/game/dots.js",
    "kit/game/engine.js", "kit/game/habits-view.js", "kit/game/habits.js", "kit/game/journey.js", "kit/game/kind.js",
    "kit/game/lifeos.js", "kit/game/rhythm.js", "kit/game/share-card.js",
    "kit/intel/inbox.js", "kit/intel/nudges.js",
    "kit/learning/learner-data.js", "kit/learning/mastery.js",
    "kit/lifeos/lifeos.js", "kit/lifeos/mine.js",
    "kit/notes/kb/view-study.js", "kit/quality/constitution.js",
    "kit/tools/practise.js", "kit/ui/art.js", "kit/ui/global-nav.js",
  ].map((file) => ({ file, rules: ["streak", "streak-loss"], packet: "P18", why: "streak feature copy, retired by P18" })),
];

const SKIP_DIRS = new Set(["node_modules", ".git"]);
const SKIP_PATHS = ["kit/api/", "kit/data/", "kit/vendor/", "kit/courses/"];
const EXT = /\.(m?js|html)$/;

function walk(dir, out) {
  for (const name of readdirSync(dir)) {
    if (SKIP_DIRS.has(name)) continue;
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p, out); else if (EXT.test(name) && !/\.min\./.test(name)) out.push(p);
  }
}

/** the files in scope, as repo-relative posix paths */
export function files(root = ROOT) {
  const out = [];
  walk(join(root, "kit"), out);
  for (const name of readdirSync(root)) if (name.endsWith(".html") && statSync(join(root, name)).isFile()) out.push(join(root, name));
  return out.map((p) => relative(root, p).split(sep).join("/")).filter((r) => !SKIP_PATHS.some((s) => r.startsWith(s))).sort();
}

/** the text of a file as lines, with comments blanked out (line numbers are kept) */
export function copyLines(rel, src) {
  let s = src;
  if (rel.endsWith(".html")) s = s.replace(/<!--[\s\S]*?-->/g, (m) => m.replace(/[^\n]/g, " "));
  s = s.replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, " "));
  return s.split("\n").map((l) => (/^\s*\/\//.test(l) ? "" : l.replace(/(^|\s)\/\/\s.*$/, "$1")));
}

/** every banned phrase in scope: [{ file, line, rule, match, text }] (first matching rule per line, so each line counts once) */
export function scan(root = ROOT) {
  const found = [];
  for (const rel of files(root)) {
    const lines = copyLines(rel, readFileSync(join(root, rel), "utf8"));
    lines.forEach((text, i) => {
      for (const r of BANNED) {
        if (r.skip?.some((s) => rel.startsWith(s))) continue;
        const m = text.match(r.re);
        if (m) { found.push({ file: rel, line: i + 1, rule: r.id, match: m[0], text: text.trim().slice(0, 160) }); break; }
      }
    });
  }
  return found;
}

/** split findings into those waived by ALLOWED and those that are real; also list allow-list entries that matched nothing */
export function check(root = ROOT) {
  const found = scan(root);
  const used = new Set();
  const failures = [], allowed = [];
  for (const f of found) {
    const idx = ALLOWED.findIndex((a) => a.file === f.file && a.rules.includes(f.rule));
    if (idx < 0) failures.push(f); else { used.add(idx); allowed.push({ ...f, packet: ALLOWED[idx].packet }); }
  }
  const stale = ALLOWED.filter((_, i) => !used.has(i));
  return { failures, allowed, stale };
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const { failures, allowed, stale } = check();
  for (const f of failures) console.log(`${f.file}:${f.line}  [${f.rule}] "${f.match}"  ${f.text}`);
  for (const a of stale) console.log(`stale allow-list entry: ${a.file} (${a.rules.join(", ")}) for ${a.packet}`);
  console.log(`${failures.length} finding(s), ${allowed.length} allow-listed, ${stale.length} stale allow-list entr${stale.length === 1 ? "y" : "ies"}`);
  process.exit(failures.length || stale.length ? 1 : 0);
}
