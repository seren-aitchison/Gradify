// A player's side of a live game. It sends join, then answers, and turns what the host says into one state object the
// screen draws: { phase: "joining" | "lobby" | "question" | "answered" | "reveal" | "done" | "ended" | "refused", … }.
import { MAX_MESSAGE } from "./net.js";

const REASONS = { started: "That game has already started.", full: "That game is full.", no_name: "Pick a nickname.", rude_name: "Please pick a friendlier name. Your name is shown to everyone in the game.", bad_id: "Something went wrong joining. Try again." };

export function joinGame({ transport, code, name, pid = randomId(), onState = () => {}, timers = { setTimeout: (f, ms) => setTimeout(f, ms), clearTimeout: (t) => clearTimeout(t), now: () => Date.now() }, retryMs = 2500, tries = 4 }) {
  let state = { phase: "joining", name }, closed = false, retry = null, attempt = 0, openedAt = 0;
  const clearRetry = () => timers.clearTimeout(retry);
  const set = (s) => { state = { ...state, ...s }; onState(state); };
  const send = (m) => transport.send({ ...m, code, pid });
  const join = () => { if (closed || state.phase !== "joining") return; if (attempt++ >= tries) { set({ phase: "refused", reason: "Nobody answered. Check the code, and that the game is still open." }); return; } send({ t: "join", name }); retry = timers.setTimeout(join, retryMs); };
  transport.on((m) => {
    if (closed || !m || typeof m !== "object" || m.code !== code || JSON.stringify(m).length > MAX_MESSAGE) return;
    switch (m.t) {
      case "welcome": if (m.pid === pid) { timers.clearTimeout(retry); set({ phase: state.phase === "joining" ? "lobby" : state.phase, name: m.name, total: m.total, team: m.team ?? null }); } break;
      case "no": if (m.pid === pid) { timers.clearTimeout(retry); set({ phase: "refused", reason: REASONS[m.reason] ?? "Couldn't join that game." }); } break;
      case "lobby": if (state.phase === "lobby") set({ players: m.players, total: m.total }); break;
      case "q": if (state.phase !== "joining" && state.phase !== "refused") { openedAt = timers.now(); set({ phase: "question", i: m.i, total: m.total, kind: m.kind || "choice", prompt: m.prompt, options: m.options, limitMs: m.limitMs, picked: null, result: null }); } break;
      case "reveal": if (state.phase !== "joining" && state.phase !== "refused") set({ phase: "reveal", i: m.i, kind: m.kind || state.kind || "choice", correct: m.correct ?? null, common: Array.isArray(m.common) ? m.common : [], answer: m.answer, counts: m.counts, board: m.board, fastest: m.fastest ?? null, teams: Array.isArray(m.teams) ? m.teams : [], result: m.per?.[state.name] ?? null, last: m.last }); break;
      case "done": if (state.phase !== "joining" && state.phase !== "refused") set({ phase: "done", board: m.board, result: m.per?.[state.name] ?? null, hardest: m.hardest, teams: Array.isArray(m.teams) ? m.teams : [], total: m.total }); break;
      // anyone on the channel can send these, so they never close anything for good: the player can rejoin, and the host's
      // own list of players (the only one that counts) is what decides whether they were really removed
      case "kicked": if (m.name === state.name) set({ phase: "ended", reason: "The host removed you from the game.", canRejoin: true }); break;
      case "end": set({ phase: "ended", reason: "The host ended the game.", canRejoin: true }); break;
    }
  });
  transport.send({ t: "hello", code, pid });   // a game already running tells a late arrival where it is
  join();
  return {
    pid, get state() { return state; },
    /** Answer the open question. Only once; the host decides whether it was in time. */
    answer(choice) { if (state.phase !== "question" || state.picked != null) return false; set({ phase: "answered", picked: choice, tookMs: timers.now() - openedAt }); send({ t: "answer", i: state.i, c: choice }); return true; },
    /** After a message saying the game was over or they were removed: ask to come back. The host says whether they can. */
    rejoin() { if (closed || state.phase !== "ended") return false; clearRetry(); attempt = 0; set({ phase: "joining", reason: null, canRejoin: false }); send({ t: "hello" }); join(); return true; },
    leave() { closed = true; timers.clearTimeout(retry); transport.close(); },
  };
}

export function randomId() {
  const c = globalThis.crypto; const a = new Uint8Array(12); if (c?.getRandomValues) c.getRandomValues(a); else for (let i = 0; i < a.length; i++) a[i] = Math.floor(Math.random() * 256);
  return [...a].map((b) => b.toString(16).padStart(2, "0")).join("");
}
