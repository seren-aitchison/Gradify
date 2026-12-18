import { nameProblem } from "../core/names.js";
// Live quiz game: the rules, with no network and no screen (tests/live-game.test.mjs). A host runs a game from a set of
// flashcards; players join with a six-character code and answer multiple-choice questions on their own phones against a
// timer; faster correct answers score more, and a leaderboard shows after every question.
//
// The host's browser is the game: it holds the answers, scores every response and tells everyone the result. Players are
// sent a question and its options, never which option is right, until the question closes. Only nicknames are used:
// no accounts, no personal data, nothing is stored after the game. This is a classroom game, not an exam: someone
// who watches the channel can see other players' answers (see docs/LIVE-GAME.md for what that does and doesn't mean).
//
//   buildQuestions(cards, { count })     flashcards → multiple-choice questions (wrong options come from other cards)
//   new Game({ questions, limitMs })     lobby → question → reveal → … → done; join, answer, close, next, kick, board
//   makeCode(), normCode(s), cleanName(s)

export const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";   // no 0, 1, I or O: they get misread across a classroom
export const CODE_LEN = 6;
export const MAX_PLAYERS = 100;
export const GRACE_MS = 1500;                                // an answer that left a phone just before the buzzer still counts

export function makeCode(rand = defaultRand) { let c = ""; for (let i = 0; i < CODE_LEN; i++) c += ALPHABET[Math.floor(rand() * ALPHABET.length)]; return c; }
/** What was typed or pasted as a code, tidied: upper case, spaces and dashes removed. "" when it can't be a code. */
export function normCode(s) { const c = String(s ?? "").toUpperCase().replace(/[\s-]+/g, ""); return c.length === CODE_LEN && [...c].every((ch) => ALPHABET.includes(ch)) ? c : ""; }
function defaultRand() { const c = globalThis.crypto; if (c?.getRandomValues) { const a = new Uint32Array(1); c.getRandomValues(a); return a[0] / 2 ** 32; } return Math.random(); }

/** A nickname: tags, control characters and runs of spaces removed, 20 characters at most (counted as characters, so an emoji is never cut in half). */
export function cleanName(s) {
  const t = String(s ?? "").replace(/<[^>]*>/g, "").replace(/[\u0000-\u001f\u007f<>&"`\\]/g, "").replace(/\s+/g, " ").trim();
  return Array.from(t).slice(0, 20).join("").trim();
}

const norm = (s) => String(s ?? "").replace(/\s+/g, " ").trim();
const key = (s) => norm(s).toLowerCase();
function shuffled(list, rand) { const a = [...list]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

// ---- other kinds of question: type-in answers, putting things in order, and polls ----
/** What was typed, made comparable: no accents, capitals or punctuation, one space between words. */
export const typedKey = (s) => String(s ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, " ").replace(/\s+/g, " ").trim();
function distance(a, b) {
  const m = a.length, n = b.length; if (!m || !n) return Math.max(m, n);
  let prev = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) { const row = [i]; for (let j = 1; j <= n; j++) row[j] = Math.min(prev[j] + 1, row[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); prev = row; }
  return prev[n];
}
/** Is what was typed one of the accepted answers? Exactly (ignoring accents, capitals, punctuation), or one slip away for a longer answer (two for a long one): "mitocondria" counts, "10" never matches "11". */
export function typedMatch(guess, accepts = []) {
  const g = typedKey(guess); if (!g) return false;
  return accepts.some((a) => { const k = typedKey(a); if (!k) return false; if (g === k) return true; const tol = k.length >= 12 ? 2 : k.length >= 6 ? 1 : 0; return tol > 0 && distance(g, k) <= tol; });
}
/** Alternatives on a card's answer ("mitochondria / mitochondrion", or "a; b"): each is accepted, and so is the whole thing. */
export function acceptedAnswers(back) { const b = norm(back); return [...new Set([b, ...b.split(/\s+\/\s+|\s*;\s*/).map(norm).filter(Boolean)])]; }
/** An answer that is a short list in order ("1. x 2. y 3. z", lines, "a; b; c" or "a → b → c") as its items; null when it isn't one (3 to 8 different items). */
export function listItems(text) {
  const t = String(text ?? "").trim(); let parts;
  if (/\n/.test(t)) parts = t.split(/\n+/); else if (/;/.test(t)) parts = t.split(/\s*;\s*/); else if (/→|->/.test(t)) parts = t.split(/\s*(?:→|->)\s*/);
  else if (/(^|\s)1[.)]\s.*\s2[.)]\s/.test(t)) parts = t.split(/(?:^|\s)\d{1,2}[.)]\s+/); else return null;
  parts = parts.map((x) => norm(x.replace(/^\s*(?:\d{1,2}[.)]|[-•*])\s*/, ""))).filter(Boolean);
  return parts.length >= 3 && parts.length <= 8 && new Set(parts.map(key)).size === parts.length && parts.every((x) => x.length <= 60) ? parts : null;
}
/** Is `choice` (an option number, typed text, or the options in the player's order) right for this question? Used by the live game and the self-paced one. */
export function isRight(q, choice) {
  const kind = q.kind || "choice";
  if (kind === "type") return typeof choice === "string" && typedMatch(choice, q.accept);
  if (kind === "order") return Array.isArray(choice) && choice.length === q.order.length && choice.every((v, i) => v === q.order[i]);
  return kind !== "poll" && choice === q.answer;
}
/** A poll question: no right answer, no points; the room sees how everyone voted. */
export function pollQuestion(prompt, options, id = "poll") {
  const opts = [...new Set((options || []).map(norm).filter(Boolean))].slice(0, 6), pr = norm(prompt).slice(0, 240);
  return pr && opts.length >= 2 ? { id, kind: "poll", prompt: pr, options: opts, answer: null, topic: "" } : null;
}

/** Flashcards ({ id, front, back, topic? }) → { questions, dropped }. `style`: "choice" (default), "truefalse" or "mixed" (every third question true or false). A card makes a question when its answer is short enough
 *  to be an option and there are at least three different answers in the set to choose between; wrong options come from other
 *  cards, preferring the same topic and a similar length so the right one doesn't stand out. */
export function buildQuestions(cards = [], { count = 10, options = 4, style = "choice", rand = defaultRand } = {}) {   // style also: "typein" (type the answer) or "variety" (choice, true/false, type-in, and ordering where a card's answer is a list)
  const seen = new Set(), pool = [];
  for (const c of cards) {
    const front = norm(c?.front), back = norm(c?.back);
    const list = style === "variety" ? listItems(c?.back) : null;
    if (!front || !back || back.length > (list ? 400 : 100) || front.length > 240 || seen.has(key(front))) continue;
    seen.add(key(front)); pool.push({ id: c.id ?? null, front, back, topic: norm(c.topic), list });
  }
  const backs = [...new Map(pool.map((c) => [key(c.back), c.back])).values()];
  const want = Math.max(2, Math.min(options, 6));
  if (backs.length < 3) return { questions: [], dropped: cards.length - pool.length, reason: "Add a few more flashcards: a live game needs at least three cards with different answers." };
  const picked = shuffled(pool, rand).slice(0, Math.max(1, Math.min(count, 50)));
  const questions = picked.map((c, i) => {
    // wrong options: other cards on the same topic first, then those whose answers are about as long (so the right one doesn't stand out)
    const others = pool.filter((o) => !o.list && key(o.back) !== key(c.back)), same = shuffled(others.filter((o) => o.topic && o.topic === c.topic), rand);
    const rest = shuffled(others.filter((o) => !(o.topic && o.topic === c.topic)), rand).sort((a, b) => Math.floor(Math.abs(a.back.length - c.back.length) / 10) - Math.floor(Math.abs(b.back.length - c.back.length) / 10));
    const wrong = [], used = new Set([key(c.back)]);
    for (const o of [...same, ...rest]) { if (wrong.length >= want - 1) break; if (!used.has(key(o.back))) { used.add(key(o.back)); wrong.push(o.back); } }
    if (c.list) { const opts = shuffled(c.list, rand); return { id: `q${i + 1}`, cardId: c.id, prompt: `Put in order: ${c.front}`, options: opts, order: c.list.map((x) => opts.indexOf(x)), kind: "order", topic: c.topic || "", right: c.list.join(" → "), front: c.front }; }
    if (style === "typein" || (style === "variety" && i % 4 === 3 && c.back.length <= 40)) return { id: `q${i + 1}`, cardId: c.id, prompt: c.front, options: [], accept: acceptedAnswers(c.back), kind: "type", topic: c.topic || "", right: c.back, front: c.front };
    // true or false: "front → an answer", which is the right one half the time (a third of a mixed game's questions are these)
    if ((style === "truefalse" || (style === "mixed" && i % 3 === 2) || (style === "variety" && i % 4 === 1)) && wrong.length) {
      const isTrue = rand() < 0.5, shown = isTrue ? c.back : wrong[0];
      return { id: `q${i + 1}`, cardId: c.id, prompt: `True or false? ${c.front} → ${shown}`, options: ["True", "False"], answer: isTrue ? 0 : 1, topic: c.topic || "", kind: "truefalse", right: c.back, front: c.front };
    }
    const opts = shuffled([c.back, ...wrong], rand);
    return { id: `q${i + 1}`, cardId: c.id, prompt: c.front, options: opts, answer: opts.findIndex((o) => key(o) === key(c.back)), topic: c.topic || "" };
  });
  return { questions, dropped: cards.length - pool.length };
}

/** Points for a correct answer: 1000 for an instant one down to 500 at the buzzer, plus 50 for each correct answer in a row before it (up to 250). */
export function points(elapsedMs, limitMs, streakBefore = 0) {
  const t = Math.max(0, Math.min(Number(elapsedMs) || 0, limitMs)) / limitMs;
  return Math.round(1000 * (1 - t / 2)) + Math.min(Math.max(0, streakBefore), 5) * 50;
}

/** Team names, in the order players are dealt into them (the screens colour them with Gradify's own tints). */
export const TEAM_NAMES = ["Indigo", "Pink", "Orange", "Teal"];

export class Game {
  constructor({ questions, limitMs = 20000, maxPlayers = MAX_PLAYERS, teams = 0, now = () => Date.now() } = {}) {
    this.teams = [0, 2, 3, 4].includes(teams) ? teams : 0;
    if (!questions?.length) throw new Error("A game needs at least one question.");
    this.questions = questions; this.limitMs = Math.max(5000, Math.min(limitMs, 120000)); this.maxPlayers = maxPlayers; this.now = now;
    this.phase = "lobby"; this.q = -1; this.startedAt = 0; this.players = new Map(); this.last = null;
    this.tally = questions.map(() => ({ right: 0, asked: 0 }));
  }
  get total() { return this.questions.length; }
  get current() { return this.questions[this.q] ?? null; }
  /** Add a player (or let one who lost their connection back in: same id). Only before the first question; the name is made unique. */
  join(pid, name) {
    pid = String(pid ?? "").slice(0, 40);
    if (!/^[\w-]{6,40}$/.test(pid)) return { ok: false, reason: "bad_id" };
    const had = this.players.get(pid); if (had) return { ok: true, name: had.name, again: true };
    if (this.phase !== "lobby") return { ok: false, reason: "started" };
    if (this.players.size >= this.maxPlayers) return { ok: false, reason: "full" };
    let base = cleanName(name); if (!base) return { ok: false, reason: "no_name" };
    if (nameProblem(base)) return { ok: false, reason: "rude_name" };
    const taken = new Set([...this.players.values()].map((p) => key(p.name)));
    let n = base, i = 1; while (taken.has(key(n))) { i++; n = `${Array.from(base).slice(0, 20 - String(i).length - 1).join("")} ${i}`; }
    // teams: the newcomer joins the smallest team, so the sides stay even however people arrive
    let team = null;
    if (this.teams) { const size = Array.from({ length: this.teams }, (_, t) => [...this.players.values()].filter((p) => p.team === t).length); team = size.indexOf(Math.min(...size)); }
    this.players.set(pid, { pid, name: n, score: 0, streak: 0, answer: null, results: [], team });
    return { ok: true, name: n };
  }
  kick(nameOrPid) { for (const [pid, p] of this.players) if (pid === nameOrPid || key(p.name) === key(nameOrPid)) { this.players.delete(pid); return true; } return false; }
  start() { if (this.phase !== "lobby" || !this.players.size) return false; this.q = 0; this.#open(); return true; }
  #open() { this.phase = "question"; this.startedAt = this.now(); for (const p of this.players.values()) p.answer = null; }
  /** A player's choice for question `qi`. Only the first counts, only while the question is open, and only for a real option. */
  answer(pid, qi, choice, at = this.now()) {
    const p = this.players.get(pid);
    if (!p) return { ok: false, reason: "unknown" };
    if (this.phase !== "question" || qi !== this.q) return { ok: false, reason: "closed" };
    if (p.answer) return { ok: false, reason: "already" };
    const qn = this.current, kind = qn.kind || "choice";
    if (kind === "type") { if (typeof choice !== "string") return { ok: false, reason: "bad_choice" }; choice = norm(choice).slice(0, 80); if (!choice) return { ok: false, reason: "bad_choice" }; }
    else if (kind === "order") { const n = qn.options.length; if (!Array.isArray(choice) || choice.length !== n || !choice.every((v) => Number.isInteger(v) && v >= 0 && v < n) || new Set(choice).size !== n) return { ok: false, reason: "bad_choice" }; }
    else if (!Number.isInteger(choice) || choice < 0 || choice >= qn.options.length) return { ok: false, reason: "bad_choice" };
    const ms = at - this.startedAt;
    if (ms > this.limitMs + GRACE_MS) return { ok: false, reason: "late" };
    p.answer = { choice, ms: Math.max(0, ms) };
    return { ok: true };
  }
  answered() { return [...this.players.values()].filter((p) => p.answer).length; }
  allAnswered() { return this.players.size > 0 && this.answered() === this.players.size; }
  /** Close the question: score everyone and return what to show. */
  close() {
    if (this.phase !== "question") return this.last;
    const qn = this.current, kind = qn.kind || "choice", poll = kind === "poll", wide = kind === "type" || kind === "order";
    const counts = wide ? [0, 0] : qn.options.map(() => 0), per = {}, wrongTyped = new Map(); let fastest = null;
    for (const p of this.players.values()) {
      const a = p.answer;
      const right = poll ? null : !a ? false : isRight(qn, a.choice);
      if (a) { if (wide) counts[right ? 0 : 1]++; else counts[a.choice]++; }
      if (a && kind === "type" && !right) wrongTyped.set(typedKey(a.choice), { text: a.choice, n: (wrongTyped.get(typedKey(a.choice))?.n || 0) + 1 });
      const gain = right ? points(a.ms, this.limitMs, p.streak) : 0;
      if (!poll) p.streak = right ? p.streak + 1 : 0;
      p.score += gain; p.results.push({ right, gain, ms: a?.ms ?? null });
      if (!poll) { this.tally[this.q].asked++; if (right) this.tally[this.q].right++; }
      per[p.name] = { right, gain, score: p.score, streak: p.streak, picked: a ? (typeof a.choice === "number" ? a.choice : -1) : null, team: p.team };
      if (right && (!fastest || a.ms < fastest.ms)) fastest = { name: p.name, ms: a.ms };
    }
    this.phase = "reveal";
    const board = this.board(); for (const row of board) Object.assign(per[row.name], { rank: row.rank });
    const extra = { kind };
    if (kind === "type") Object.assign(extra, { correct: qn.right, common: [...wrongTyped.values()].sort((x, y) => y.n - x.n).slice(0, 5) });
    if (kind === "order") Object.assign(extra, { correct: qn.order.map((i) => qn.options[i]) });
    return (this.last = { ...extra, i: this.q, answer: wide ? 0 : qn.answer, counts, board: board.slice(0, 5), per, last: this.q === this.total - 1, fastest, teams: this.teamBoard() });
  }
  /** Next question, or the end. */
  next() { if (this.phase !== "reveal") return false; if (this.q + 1 < this.total) { this.q++; this.#open(); } else this.phase = "done"; return true; }
  /** Players by score, best first; ties share a rank. */
  board() {
    const rows = [...this.players.values()].map((p) => ({ name: p.name, team: p.team, score: p.score, correct: p.results.filter((r) => r.right).length })).sort((a, b) => b.score - a.score || a.name.localeCompare(b.name));
    let rank = 0, prev = null; return rows.map((r, i) => { if (r.score !== prev) { rank = i + 1; prev = r.score; } return { ...r, rank }; });
  }
  /** The teams by average score per player (so a bigger team has no edge), best first; [] when there are no teams. */
  teamBoard() {
    if (!this.teams) return [];
    return Array.from({ length: this.teams }, (_, t) => { const ps = [...this.players.values()].filter((p) => p.team === t), total = ps.reduce((a, p) => a + p.score, 0); return { team: t, name: TEAM_NAMES[t], players: ps.length, score: ps.length ? Math.round(total / ps.length) : 0 }; })
      .filter((r) => r.players).sort((a, b) => b.score - a.score || a.team - b.team).map((r, i, all) => ({ ...r, rank: i && all[i - 1].score === r.score ? all[i - 1].rank : i + 1 }));
  }
  /** The questions the most players got wrong, worst first. */
  hardest(n = 3) { return this.questions.map((q, i) => ({ prompt: q.front ?? q.prompt, answer: q.right ?? q.options[q.answer], pct: this.tally[i].asked ? Math.round((this.tally[i].right / this.tally[i].asked) * 100) : null })).filter((x) => x.pct !== null).sort((a, b) => a.pct - b.pct).slice(0, n); }
  /** The results as a CSV a teacher can open in Excel or Sheets: one row per player (rank, name, score, right, then each question ✓ ✗ or –),
   *  and a last row with the share of players who got each question right. Nicknames only: nothing else is held. */
  resultsCsv() {
    const q = (v) => { v = String(v); if (/^[=+\-@\t\r]/.test(v)) v = `'${v}`; return /[",\n\r]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v; };   // quoted, and never read as a formula
    const head = ["Rank", "Name", "Score", "Correct", ...this.questions.map((_, i) => `Q${i + 1}`)];
    const byName = new Map([...this.players.values()].map((p) => [p.name, p]));
    const rows = this.board().map((r) => { const p = byName.get(r.name); return [r.rank, r.name, r.score, `${r.correct}/${this.total}`, ...this.questions.map((_, i) => (p.results[i] ? (p.results[i].right === null ? "•" : p.results[i].right ? "✓" : "✗") : "–"))]; });
    const pct = ["", "Share right", "", "", ...this.tally.map((t) => (t.asked ? `${Math.round((t.right / t.asked) * 100)}%` : ""))];
    const qs = ["", "Question", "", "", ...this.questions.map((x) => x.prompt)];
    return [head, ...rows, pct, qs].map((r) => r.map(q).join(",")).join("\r\n");
  }
  /** What a player is told when a question opens: the question and its options, never the answer. */
  publicQuestion() { const q = this.current; return q ? { t: "q", i: this.q, total: this.total, kind: q.kind || "choice", prompt: q.prompt, options: q.options, limitMs: this.limitMs } : null; }
}
