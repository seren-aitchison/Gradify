// The wires for a live game. A transport is { send(msg), on(handler), close() }: everyone in a game shares one channel,
// so every message goes to everyone (the host ignores anything that isn't from a joined player).
//   realtimeTransport(client, code)   Supabase Realtime "broadcast" on channel live:<code>. Needs no tables and no sign-in.
//   memoryHub()                       the same thing inside one page, for tests and for trying the game offline
export const MAX_MESSAGE = 4000;   // characters; anything bigger is dropped on both ends

export async function realtimeTransport(client, code, { timeoutMs = 8000, prefix = "live" } = {}) {
  const ch = client.channel(`${prefix}:${code}`, { config: { broadcast: { self: false, ack: false } } });
  let handler = () => {};
  ch.on("broadcast", { event: "m" }, ({ payload }) => { try { if (JSON.stringify(payload).length <= MAX_MESSAGE) handler(payload); } catch { /* not something we sent */ } });
  await new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error("Couldn't connect to the game. Check your connection and try again.")), timeoutMs);
    ch.subscribe((status) => {
      if (status === "SUBSCRIBED") { clearTimeout(timer); resolve(); }
      else if (status === "CHANNEL_ERROR" || status === "TIMED_OUT") { clearTimeout(timer); reject(new Error("Couldn't connect to the game. Check your connection and try again.")); }
    });
  });
  return { send: (payload) => ch.send({ type: "broadcast", event: "m", payload }), on: (h) => { handler = h; }, close: () => { try { client.removeChannel(ch); } catch { /* already gone */ } } };
}

/** An in-page network: every transport it makes hears every message the others send (not its own), asynchronously like a real one. */
export function memoryHub() {
  const all = new Set();
  return { transport() { const t = { handler: () => {}, send(msg) { const copy = JSON.parse(JSON.stringify(msg)); for (const o of all) if (o !== t) queueMicrotask(() => o.handler(copy)); }, on(h) { t.handler = h; }, close() { all.delete(t); } }; all.add(t); return t; } };
}
