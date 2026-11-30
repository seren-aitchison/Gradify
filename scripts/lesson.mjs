#!/usr/bin/env node
// lesson: write Gradify lessons by hand, from Terminal, on your own computer. A guided wrapper over the content
// factory (scripts/content/factory.mjs, docs/CONTENT-ENGINE.md), so lessons are checked by exactly the gates the
// engine uses and filed exactly where the engine files them. Nothing here publishes to the site: you push filed
// lessons to the content/rolling branch, and a Claude Code session reviews them (gradify work) and adds them to
// the course in batches (gradify publish), through the rolling pull request.
//
//   node scripts/lesson.mjs                    where you are, and the one thing to do next
//   node scripts/lesson.mjs next [--subject biology] [--topic biology/<topic>] [--open]
//                                              make the next template: RESEARCH first, then once its brief is
//                                              accepted, the LESSON template. Also makes the reply file to fill in.
//   node scripts/lesson.mjs check              check every file in content/inbox/ (briefs and lessons), file what
//                                              passes, and print each report
//   node scripts/lesson.mjs retry <name>       move a rejected file back into the inbox after you've fixed it
//   node scripts/lesson.mjs status             briefs stored, lessons filed, files waiting
//   node scripts/lesson.mjs setup              one-time: fetch the specification text the lesson checks need (needs
//                                              pdftotext: brew install poppler). next and check run this for you
//   node scripts/lesson.mjs push [--yes]       commit the accepted briefs and filed lessons and push them to GitHub
//                                              (branch content/rolling); asks before it pushes
//
// The cycle for one topic:
//   1. lesson next          → content/templates/<subject>/<topic>.research.md   (read it: what to research, the format)
//                             content/inbox/<topic>.brief.md                    (write your research brief here)
//   2. lesson check         → the brief is checked and stored in content/research/
//   3. lesson next          → content/templates/<subject>/<topic>.write.md      (the lesson template: format, standard,
//                                                                                 examples, your work packet)
//                             content/inbox/<topic>.md                          (write the lessons here)
//   4. lesson check         → each lesson that passes every gate is filed in content/drafts/
//   5. lesson push          → GitHub, ready for review and publishing in batches
import { existsSync, readFileSync, writeFileSync, readdirSync, mkdirSync, renameSync, statSync } from "node:fs";
import { execFileSync, spawnSync } from "node:child_process";
import { createInterface } from "node:readline/promises";
import { dirname, join, relative, basename } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
process.chdir(ROOT);
const argv = process.argv.slice(2), cmd = argv[0] && !argv[0].startsWith("--") ? argv[0] : "";
const opt = (k, d = null) => { const i = argv.indexOf(`--${k}`); return i >= 0 && argv[i + 1] && !argv[i + 1].startsWith("--") ? argv[i + 1] : d; };
const flag = (k) => argv.includes(`--${k}`);
const BRANCH = "content/rolling";
const INBOX = "content/inbox", DONE = "content/inbox/done", REJECTED = "content/inbox/rejected";
// what a push may commit: the engine's committed content store, nothing else
const COMMIT_PATHS = ["content/research", "content/drafts", "content/ledger"];

const tty = process.stdout.isTTY;
const c = (n) => (s) => (tty ? `\x1b[${n}m${s}\x1b[0m` : String(s));
const bold = c(1), dim = c(2), green = c(32), red = c(31), yellow = c(33), cyan = c(36);
const say = (...a) => console.log(...a);
const step = (s) => say(`\n${cyan("→")} ${s}`);
const cmdLine = (s) => say(`    ${bold(s)}`);
const rel = (p) => relative(ROOT, p);
const die = (msg) => { console.error(`\n${red("✗")} ${msg}\n`); process.exit(1); };

const [major] = process.versions.node.split(".").map(Number);
if (major < 20) die(`Node ${process.versions.node} is too old: install Node 20 or newer (https://nodejs.org), then run this again.`);

const gradify = (args, { quiet = false } = {}) => {
  const r = spawnSync(process.execPath, ["scripts/gradify.mjs", ...args], { cwd: ROOT, encoding: "utf8" });
  if (!quiet) process.stdout.write(r.stdout || "");
  if (r.status !== 0) { process.stderr.write(r.stderr || ""); die(`gradify ${args.join(" ")} failed (exit ${r.status}).`); }
  return r.stdout || "";
};
const git = (...a) => execFileSync("git", a, { cwd: ROOT, encoding: "utf8" }).trim();
const gitOk = (...a) => spawnSync("git", a, { cwd: ROOT, encoding: "utf8" }).status === 0;
const files = (d, re = /\.(md|txt)$/) => (existsSync(d) ? readdirSync(d).filter((f) => re.test(f) && !f.endsWith(".report.md")).sort() : []);
const walk = (d) => (existsSync(d) ? readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; }) : []);

async function ask(q) {
  if (!process.stdin.isTTY) return "";
  const rl = createInterface({ input: process.stdin, output: process.stdout });
  try { return (await rl.question(q)).trim(); } finally { rl.close(); }
}
const openFile = (p) => {
  const tool = process.platform === "darwin" ? "open" : process.platform === "win32" ? "explorer" : "xdg-open";
  spawnSync(tool, [p], { stdio: "ignore" });
};

// ---------- the reply files you fill in ----------
const briefStub = (topic, template) => {
  const req = (template.match(/^RESEARCH .*$/m) || [""])[0];
  const levels = (req.match(/levels=([^|]+)/) || [, "GCSE"])[1].trim();
  return [
    `# Your research brief for ${topic}. Lines starting with # are ignored. Delete the examples and write your own.`,
    `# The format and the rules are in the research template. Cite ONLY sources from its ALLOW list, from 3+ publishers,`,
    `# and never copy 8+ words from a specification. Every F:/BG: line names the SRC ids it comes from.`,
    `TOPIC ${topic} | levels=${levels} | checked=${new Date().toISOString().slice(0, 10)}`,
    `# F: a fact the requirements teach | s1,s2 | conf=high`,
    `# BG: background the explanation needs | s1 | conf=high`,
    `# DEF: term | definition | ${levels}`,
    `# MIS: a common misconception | the correct idea`,
    `# EXAM: what examiners reward or penalise | s3`,
    `# NUM: values, units or worked data | s1`,
    `# CONFLICT: where sources disagree | s1,s2 | stakes=low`,
    `# SRC: s1 | title | https://… | publisher | licence=facts | ${new Date().toISOString().slice(0, 10)}`,
    "", "END", ""].join("\n");
};
const lessonStub = (topic, template) => {
  const lv = (template.match(/^PKT .*\|\s*lvl=([^|]+)/m) || [, "GCSE · Foundation"])[1].trim();
  const reqs = [...template.matchAll(/^REQ (\S+)/gm)].map((m) => m[1]);
  const diags = [...template.matchAll(/^DIAG (\S+)/gm)].map((m) => m[1]).slice(0, 3);
  return [
    `## Your first lesson title`,
    `S: One or two sentences: what this lesson is about.`,
    `LV: ${lv}`,
    `O: First learning objective (By the end of this lesson you can…)`,
    `O: Second learning objective`,
    ...(reqs.length ? reqs.map((r) => `REQ: ${r} @1,2`) : [`REQ: <requirement id from the work packet> @1,2`]),
    `H: First section heading @1`,
    `P: Teaching explanation, in your own words, using only facts from the brief.`,
    ...[0, 1, 2].map((i) => diags[i] ? `D: ${diags[i]}` : `DNEED: what diagram ${i + 1} must show and label`),
    `K: The key idea, in one sentence.`,
    `!: A common mistake, and the correct idea.`,
    `T: key term | its definition`,
    `Q: A flashcard question | its answer`,
    `M1@1: An easy check question | the right answer | wrong | wrong | wrong | why the right answer is right, in a full sentence`,
    `M2@2: A harder check question | the right answer | wrong | wrong | wrong | why the right answer is right, in a full sentence`,
    `TF@1: A true or false statement. | true | why it is true or false, in a full sentence`,
    `M3@1,2: A reasoning question that applies the idea | the right answer | wrong | wrong | wrong | why, in a full sentence`,
    `SUM: A summary point.`,
    `SRC: citation from the brief | secondary | ${new Date().toISOString().slice(0, 7)} | https://…`,
    "",
    `## Your second lesson title (delete if the topic needs one lesson)`,
    "",
    "END", ""].join("\n");
};

// ---------- next: make the template and the reply file ----------
function next() {
  setup({ quietIfDone: true });   // the template quotes the full requirement text only once it is imported
  const args = ["template", "--limit", "1"];
  if (opt("topic")) args.push("--topic", opt("topic"), "--subject", opt("subject") || opt("topic").split("/")[0]);
  else args.push("--subject", opt("subject") || "biology");
  const out = gradify(args, { quiet: true });
  const m = out.match(/^(\S+): (research|write) template → (\S+)$/m);
  if (!m) { process.stdout.write(out); die("No queued topic to make a template for. Try another --subject, or name one with --topic."); }
  const [, topic, kind, tpl] = m, template = readFileSync(join(ROOT, tpl), "utf8");
  const save = (template.match(/Save it as `(content\/inbox\/[^`]+)`/) || [])[1];
  mkdirSync(join(ROOT, INBOX), { recursive: true });
  let made = false;
  if (save && !existsSync(join(ROOT, save))) { writeFileSync(join(ROOT, save), kind === "research" ? briefStub(topic, template) : lessonStub(topic, template)); made = true; }

  say(`\n${bold(topic)}  ${dim(kind === "research" ? "step 1 of 2: research" : "step 2 of 2: write the lessons")}`);
  step(`Read the ${kind === "research" ? "research" : "lesson"} template (everything you need is in this one file):`);
  cmdLine(tpl);
  step(`Write your ${kind === "research" ? "research brief" : "lessons"} in:`);
  cmdLine(`${save}${made ? dim("   (started for you)") : dim("   (already there: carry on)")}`);
  if (kind === "write") say(dim("    One file holds all the topic's lessons, each starting with ## Title, ending with END.\n    Minimums: 20+ flashcards (Q:) across the topic; 3+ diagrams per lesson (D:, DIA: or DNEED:);\n    per lesson 4+ questions including a hard M3, a question tagged with every objective (@1, @2…),\n    explanations over 40 characters, and 6+ teaching blocks (P:, lists, K:, !:, X: examples)."));
  step("When it's written, check it:");
  cmdLine("node scripts/lesson.mjs check");
  if (flag("open")) { openFile(join(ROOT, tpl)); if (save) openFile(join(ROOT, save)); }
}

// ---------- setup: the specification text the copying and coverage gates need (local only: it's AQA's copyright) ----------
const FRAMEWORKS = () => { try { return JSON.parse(readFileSync(join(ROOT, "scripts/content/config.json"), "utf8")).frameworks || []; } catch { return []; } };
const hasSpec = (fw) => existsSync(join(ROOT, "data/curriculum/specs", `${fw}.json`));
function setup({ quietIfDone = false } = {}) {
  const missing = FRAMEWORKS().filter((fw) => !hasSpec(fw));
  if (!missing.length) { if (!quietIfDone) say(`${green("✓")} specification text is in place (${FRAMEWORKS().join(", ")}).`); return; }
  if (spawnSync("pdftotext", ["-v"], { stdio: "ignore" }).error) die(`The lesson checks need each specification's text, read from the official PDF with pdftotext, which isn't installed.\n  Mac:     brew install poppler      (no Homebrew? see https://brew.sh)\n  Windows: install Poppler, or use WSL\n  Linux:   sudo apt install poppler-utils\nThen run: node scripts/lesson.mjs setup`);
  for (const fw of missing) {
    say(dim(`One-time setup: fetching and reading the ${fw} specification (stays on this computer, never committed)…`));
    for (const sub of ["fetch", "import"]) {
      const r = spawnSync(process.execPath, ["scripts/curriculum/engine.mjs", sub, fw], { cwd: ROOT, encoding: "utf8" });
      if (r.status !== 0) die(`Couldn't ${sub} the ${fw} specification:\n${(r.stderr || r.stdout).trim()}`);
    }
    say(`${green("✓")} ${fw}`);
  }
}

// ---------- check: ingest, then show each report ----------
function check() {
  const waiting = files(join(ROOT, INBOX));
  if (!waiting.length) {
    const rej = files(join(ROOT, REJECTED));
    die(`Nothing in ${INBOX}/ to check.${rej.length ? ` Fixed a rejected file? Move it back with: node scripts/lesson.mjs retry ${rej[0]}` : " Make a template first: node scripts/lesson.mjs next"}`);
  }
  // don't check an untouched starter file
  for (const f of waiting) {
    const t = readFileSync(join(ROOT, INBOX, f), "utf8");
    if (/^## Your first lesson title$/m.test(t) || (/^TOPIC /m.test(t) && !/^(F|SRC):/m.test(t))) die(`${INBOX}/${f} is still the starter file: write it first.`);
  }
  setup({ quietIfDone: true });   // briefs and lessons are checked against the requirement text
  say(dim(`Checking ${waiting.length} file${waiting.length === 1 ? "" : "s"}…`));
  gradify(["ingest", ...waiting.map((f) => join(ROOT, INBOX, f))], { quiet: true });   // absolute: the factory moves only inbox paths
  let passed = 0, failed = 0, briefs = 0;
  for (const f of waiting) {
    const ok = existsSync(join(ROOT, DONE, f)), dir = ok ? DONE : REJECTED;
    const report = join(ROOT, dir, f.replace(/\.(md|txt)$/, ".report.md"));
    say(`\n${ok ? green("✓ accepted") : red("✗ rejected")}  ${bold(f)}`);
    if (existsSync(report)) say(readFileSync(report, "utf8").split("\n").filter((l) => l && !l.startsWith("# Ingest report")).map((l) => `    ${l}`).join("\n"));
    if (ok) { passed++; if (f.endsWith(".brief.md")) briefs++; } else failed++;
    if (!ok) say(yellow(`    Fix ${dir}/${f}, then: node scripts/lesson.mjs retry ${f}`));
  }
  if (briefs) { step("Brief stored. Make the lesson template:"); cmdLine("node scripts/lesson.mjs next"); }
  if (passed - briefs > 0) { step("Lessons filed. Do the next topic, or send what's filed to GitHub:"); cmdLine("node scripts/lesson.mjs next"); cmdLine("node scripts/lesson.mjs push"); }
  if (failed && !passed) process.exitCode = 1;
}

function retry() {
  const name = argv[1];
  if (!name) die("Which file? e.g. node scripts/lesson.mjs retry eukaryotes-and-prokaryotes.md");
  const from = join(ROOT, REJECTED, basename(name));
  if (!existsSync(from)) die(`${REJECTED}/${basename(name)} isn't there. Rejected files: ${files(join(ROOT, REJECTED)).join(", ") || "none"}`);
  renameSync(from, join(ROOT, INBOX, basename(name)));
  say(`${green("✓")} moved back to ${INBOX}/${basename(name)}`); step("Check it again:"); cmdLine("node scripts/lesson.mjs check");
}

// ---------- status ----------
function changedContent() {
  return git("status", "--porcelain", "--untracked-files=all", "--", ...COMMIT_PATHS).split("\n").filter(Boolean);
}
function status({ hint = true } = {}) {
  const briefs = walk(join(ROOT, "content/research")).filter((p) => p.endsWith(".txt"));
  const drafts = walk(join(ROOT, "content/drafts")).filter((p) => p.endsWith(".txt"));
  const lessons = drafts.reduce((n, p) => n + (readFileSync(p, "utf8").match(/^## /gm) || []).length, 0);
  const inbox = files(join(ROOT, INBOX)), rejected = files(join(ROOT, REJECTED));
  let changes = []; try { changes = changedContent(); } catch {}
  say(`\n${bold("Gradify lessons")}  ${dim(`(${rel(ROOT) || "."} · branch ${(() => { try { return git("branch", "--show-current"); } catch { return "?"; } })()})`)}`);
  say(`  research briefs stored   ${briefs.length}`);
  say(`  lessons filed            ${lessons}${drafts.length ? dim(` in ${drafts.length} topic file${drafts.length === 1 ? "" : "s"}`) : ""}`);
  say(`  waiting to be checked    ${inbox.length ? yellow(inbox.join(", ")) : "0"}`);
  say(`  rejected, to fix         ${rejected.length ? red(rejected.join(", ")) : "0"}`);
  say(`  not yet pushed           ${changes.length ? yellow(`${changes.length} file${changes.length === 1 ? "" : "s"}`) : "0"}`);
  if (!hint) return;
  if (inbox.length) { step("Check what's waiting:"); cmdLine("node scripts/lesson.mjs check"); }
  else if (rejected.length) { step(`Fix ${REJECTED}/${rejected[0]}, then:`); cmdLine(`node scripts/lesson.mjs retry ${rejected[0]}`); }
  else if (changes.length) { step("Send your filed work to GitHub, or carry on with the next topic:"); cmdLine("node scripts/lesson.mjs push"); cmdLine("node scripts/lesson.mjs next"); }
  else { step("Start the next topic:"); cmdLine("node scripts/lesson.mjs next --subject biology"); }
}

// ---------- push: commit the content store to content/rolling ----------
async function push() {
  if (!gitOk("rev-parse", "--git-dir")) die("This isn't a Git checkout of the Gradify repository.");
  const changes = changedContent();
  if (!changes.length) die("Nothing new to push: check a brief or lessons first (node scripts/lesson.mjs check).");
  const here = git("branch", "--show-current");
  say(`\n${bold("These files will be committed and pushed")} to ${bold(`origin/${BRANCH}`)}${here === BRANCH ? "" : dim(` (you're on ${here || "a detached HEAD"}; your other changes stay where they are)`)}:`);
  for (const l of changes) say(`  ${l}`);
  const topics = [...new Set(changes.map((l) => l.slice(3)).filter((p) => /^content\/(research|drafts)\//.test(p)).map((p) => basename(p).replace(/\.txt$/, "")))];
  const msg = topics.length ? `Lessons: ${topics.slice(0, 6).join(", ")}${topics.length > 6 ? ` and ${topics.length - 6} more` : ""} (written by hand, gates passed)` : "Lessons: content ledger update";
  say(dim(`\nCommit message: ${msg}`));
  const yes = flag("yes") || /^y(es)?$/i.test(await ask("\nPush to GitHub now? [y/N] "));
  if (!yes) return say("Not pushed. Nothing was committed and you're still on the same branch.");
  if (here !== BRANCH) {
    // uncommitted content travels with the switch; anything else uncommitted stays as it is
    gitOk("fetch", "origin", BRANCH);
    const local = gitOk("rev-parse", "--verify", "--quiet", `refs/heads/${BRANCH}`), remote = gitOk("rev-parse", "--verify", "--quiet", `refs/remotes/origin/${BRANCH}`);
    const sw = spawnSync("git", local ? ["switch", BRANCH] : remote ? ["switch", "-c", BRANCH, "--track", `origin/${BRANCH}`] : ["switch", "-c", BRANCH], { cwd: ROOT, encoding: "utf8" });
    if (sw.status !== 0) die(`Couldn't switch to ${BRANCH}:\n${sw.stderr}\nCommit or stash your other changes, then run push again.`);
    say(dim(`Switched to ${BRANCH} (was ${here || "detached"}). Switch back any time with: git switch ${here || "main"}`));
  }
  if (gitOk("fetch", "origin", BRANCH) && gitOk("rev-parse", "--verify", "--quiet", `refs/remotes/origin/${BRANCH}`)) {
    const ff = spawnSync("git", ["merge", "--ff-only", `origin/${BRANCH}`], { cwd: ROOT, encoding: "utf8" });
    if (ff.status !== 0) die(`Your ${BRANCH} has diverged from GitHub's. Run: git pull --no-rebase origin ${BRANCH}   then push again.`);
  }
  const paths = COMMIT_PATHS.filter((p) => existsSync(join(ROOT, p)));   // a brief alone has no drafts yet
  git("add", "--", ...paths);
  const commit = spawnSync("git", ["commit", "-m", msg, "--", ...paths], { cwd: ROOT, encoding: "utf8" });
  if (commit.status !== 0) die(`git commit failed:\n${commit.stderr || commit.stdout}`);
  for (let i = 0, wait = 2; ; i++, wait *= 2) {
    const p = spawnSync("git", ["push", "-u", "origin", BRANCH], { cwd: ROOT, encoding: "utf8" });
    if (p.status === 0) break;
    if (i === 3 || /rejected|denied|permission|non-fast-forward|Authentication/i.test(p.stderr)) die(`git push failed:\n${p.stderr}\nYour commit is safe on this computer. Fix the problem, then run: git push -u origin ${BRANCH}`);
    say(dim(`push failed, retrying in ${wait}s…`)); spawnSync("sleep", [String(wait)]);
  }
  say(`\n${green("✓ pushed")} to origin/${BRANCH}. Next: ask Claude to review and publish this batch (gradify work, then gradify publish).`);
}

// ---------- run ----------
const COMMANDS = { next, check, retry, status, push, setup };
if (cmd && !COMMANDS[cmd]) die(`Unknown command "${cmd}". Commands: ${Object.keys(COMMANDS).join(", ")} (no command shows where you are).`);
await (COMMANDS[cmd] || status)();
