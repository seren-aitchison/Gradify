// The host's side of a live game: runs the Game, listens for players, and tells everyone what's happening.
// Messages (host → everyone): lobby, q, reveal, done, end, welcome (to one player, by their id), no (a refusal).
//                   (player → host): hello, join, answer.
// Timers and the clock are passed in so a test can run a whole game in a millisecond.
import { Game, normCode } from "./game.js";
import { MAX_MESSAGE } from "./net.js";

export function startHost({ game, transport, code, timers = { setTimeout: (f, ms) => setTimeout(f, ms), clearTimeout: (t) => clearTimeout(t) }, onChange = () => {} }) {
  let timer = null, ended = false;
  const send = (m) => transport.send({ ...m, code });
  const lobby = () => send({ t: "lobby", players: [...game.players.values()].map((p) => p.name), total: game.total });
  const stateFor = () => game.phase === "lobby" ? { t: "lobby", players: [...game.players.values()].map((p) => p.name), total: game.total }
    : game.phase === "question" ? game.publicQuestion() : game.phase === "reveal" ? { t: "reveal", ...game.last } : { t: "done", board: game.board().slice(0, 10), per: Object.fromEntries(game.board().map((r) => [r.name, { rank: r.rank, score: r.score, correct: r.correct }])), hardest: game.hardest(), teams: game.teamBoard(), total: game.total };
  const changed = () => onChange(api.status());

  function openQuestion() {
    send(game.publicQuestion()); changed();
    timers.clearTimeout(timer); timer = timers.setTimeout(() => api.closeQuestion(), game.limitMs);
  }
  transport.on((m) => {
    if (ended || !m || typeof m !== "object" || m.code !== code || JSON.stringify(m).length > MAX_MESSAGE) return;
    if (m.t === "hello") { send(stateFor()); return; }
    if (m.t === "join") {
      const r = game.join(m.pid, m.name);
      if (!r.ok) { send({ t: "no", pid: String(m.pid ?? "").slice(0, 40), reason: r.reason }); return; }
      send({ t: "welcome", pid: m.pid, name: r.name, total: game.total, team: game.players.get(m.pid)?.team ?? null }); if (game.phase === "lobby") lobby(); else send(stateFor());
      changed(); return;
    }
    if (m.t === "answer") { if (game.answer(String(m.pid ?? ""), m.i, m.c).ok) { changed(); if (game.allAnswered()) api.closeQuestion(); } }
  });
  const api = {
    code, game,
    status: () => ({ phase: game.phase, q: game.q, total: game.total, players: [...game.players.values()].map((p) => p.name), teamOf: Object.fromEntries([...game.players.values()].map((p) => [p.name, p.team])), teams: game.teams, answered: game.answered(), board: game.board() }),
    start() { if (!game.start()) return false; openQuestion(); return true; },
    closeQuestion() { timers.clearTimeout(timer); if (game.phase !== "question") return; const r = game.close(); send({ t: "reveal", ...r }); changed(); },
    next() {
      if (!game.next()) return false;
      if (game.phase === "done") { send(stateFor()); changed(); } else openQuestion();
      return true;
    },
    kick(name) { const ok = game.kick(name); if (ok) { send({ t: "kicked", name }); if (game.phase === "lobby") lobby(); changed(); } return ok; },
    end() { ended = true; timers.clearTimeout(timer); transport.send({ t: "end", code }); transport.close(); },
  };
  return api;
}

/** Everything a host needs to start: a code, a game and a way to be heard. */
export { normCode };
