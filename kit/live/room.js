// Study Rooms: work alongside other people, without performing for them (body doubling). Everyone in a room shares one
// short code and sees only who is here and whether they are focusing or on a break, as an anonymous symbol. No names, no
// scores, no chat, no ranking, nothing saved: a room is only a heartbeat over the same broadcast wire the live quiz uses
// (kit/live/net.js), so it needs no tables and no account. Rules (docs/APP-FEATURE-STATUS.md): opt-in, no pressure,
// rest is allowed ("break" is a first-class state, never counted against anyone).
//
//   Room({ transport, id, symbol, now, timers, onChange })   join(), setPhase("focus" | "break"), members(), leave(), full()
//   symbolFor(id)       a stable [shape, colour] for an id, so a symbol keeps its look for the whole visit
export const MAX_MEMBERS = 12, BEAT_MS = 15_000, STALE_MS = 45_000;
export const PHASES = ["focus", "break"];
const SHAPES = ["▲", "◆", "●", "■", "★", "♥", "✦", "☾"];
const COLOURS = ["#4641ff", "#ec3f8c", "#ff7a1a", "#12b5a5", "#8c27ca", "#e52153", "#1a8ad4", "#7a8f00"];

export function symbolFor(id) {
  let h = 0; for (const ch of String(id)) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return [SHAPES[h % SHAPES.length], COLOURS[(h >>> 3) % COLOURS.length]];
}

export class Room {
  constructor({ transport, id, now = () => Date.now(), timers = { setInterval: (f, ms) => setInterval(f, ms), clearInterval: (t) => clearInterval(t) }, onChange = () => {} }) {
    this.t = transport; this.id = String(id); this.now = now; this.timers = timers; this.onChange = onChange;
    this.phase = "focus"; this.since = this.now(); this.joinedAt = this.now(); this.seen = new Map(); this.timer = null; this.left = false;
    this.t.on((m) => this.hear(m));
  }
  hear(m) {
    if (this.left || !m || m.id === this.id) return;
    if (m.k === "bye") { this.seen.delete(m.id); this.onChange(); return; }
    if (m.k !== "hb" || typeof m.id !== "string" || m.id.length > 40 || !PHASES.includes(m.phase)) return;
    this.seen.set(m.id, { id: m.id, phase: m.phase, since: Number(m.since) || this.now(), joinedAt: Number(m.joinedAt) || this.now(), at: this.now() });
    this.onChange();
  }
  beat() { this.t.send({ k: "hb", id: this.id, phase: this.phase, since: this.since, joinedAt: this.joinedAt }); this.prune(); }
  prune() { let gone = false; for (const [id, m] of this.seen) if (this.now() - m.at > STALE_MS) { this.seen.delete(id); gone = true; } if (gone) this.onChange(); }
  join() { this.left = false; this.beat(); this.timer = this.timers.setInterval(() => this.beat(), BEAT_MS); }
  setPhase(phase) { if (!PHASES.includes(phase) || phase === this.phase) return; this.phase = phase; this.since = this.now(); this.beat(); this.onChange(); }
  /** everyone here, you first, then the others by when they arrived: [{ id, you, phase, since, symbol }] */
  members() {
    this.prune();
    const others = [...this.seen.values()].sort((a, b) => a.joinedAt - b.joinedAt || (a.id < b.id ? -1 : 1));
    return [{ id: this.id, you: true, phase: this.phase, since: this.since }, ...others.map((o) => ({ ...o, you: false }))].map((m) => ({ ...m, symbol: symbolFor(m.id) }));
  }
  /** a room holds MAX_MEMBERS: late arrivals past that are told it is full (the earliest twelve keep their seats) */
  full() {
    const order = [{ id: this.id, joinedAt: this.joinedAt }, ...this.seen.values()].sort((a, b) => a.joinedAt - b.joinedAt || (a.id < b.id ? -1 : 1));
    return order.findIndex((m) => m.id === this.id) >= MAX_MEMBERS;
  }
  leave() { if (this.left) return; this.left = true; try { this.t.send({ k: "bye", id: this.id }); } catch { /* already closed */ } if (this.timer) this.timers.clearInterval(this.timer); this.timer = null; try { this.t.close(); } catch { /* ok */ } }
}
