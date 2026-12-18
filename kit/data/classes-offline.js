// Classes without a connection. A student's tasks are kept on the phone after each load; if the network is down they
// still open, finished work is saved in a queue on the device and sent when the connection comes back. A teacher's
// last class view is kept too, read-only. Everything here is plain data, with the storage passed in so it can be
// tested. What is kept is exactly what the student already sees: tasks, cards, their own results. No account data.
const MINE = "gradify.class.mine.", QUEUE = "gradify.class.queue", MAX_QUEUE = 50, MAX_AGE = 14 * 864e5, MAX_TRIES = 6;

const read = (st, k, fallback) => { try { const v = st.getItem(k); return v ? JSON.parse(v) : fallback; } catch { return fallback; } };
const write = (st, k, v) => { try { st.setItem(k, JSON.stringify(v)); return true; } catch { return false; } };   // storage full or blocked: carry on without it

export function offlineStore(storage = globalThis.localStorage, now = () => Date.now()) {
  const queueAll = () => read(storage, QUEUE, []).filter((i) => now() - i.at < MAX_AGE && i.tries < MAX_TRIES);
  const store = {
    save(token, m) { write(storage, MINE + token, { at: now(), m }); },
    load(token) { const c = read(storage, MINE + token, null); return c?.m ? { ...c.m, offline: true, cachedAt: c.at } : null; },
    forget(token) { try { storage.removeItem(MINE + token); } catch { /* ignore */ } write(storage, QUEUE, queueAll().filter((i) => i.token !== token)); },
    pending: (token) => queueAll().filter((i) => i.token === token).length,
    /** Keep a finished task to send later, and show it as done in the cached list. Returns false if there is no room. */
    queue(item) {
      const all = queueAll(); if (all.length >= MAX_QUEUE) return false;
      if (!write(storage, QUEUE, [...all, { ...item, at: now(), tries: 0 }])) return false;
      const c = read(storage, MINE + item.token, null);
      if (c?.m?.tasks) {
        const t = c.m.tasks.find((x) => x.id === item.task);
        if (t && item.kind === "submit" && (!t.result || t.result.score < item.score)) t.result = { score: item.score, total: item.total };
        if (t && item.kind === "written") t.answer = item.text;
        write(storage, MINE + item.token, c);
      }
      return true;
    },
    /** Send what is waiting, oldest first. `send(item)` returns the server's answer. Stops at the first network failure. */
    async flush(token, send) {
      let sent = 0; const all = queueAll(), keep = [];
      for (let i = 0; i < all.length; i++) {
        const it = all[i];
        if (it.token !== token) { keep.push(it); continue; }
        let r; try { r = await send(it); } catch { r = { ok: false, reason: "error" }; }
        if (r?.ok) { sent++; continue; }
        if (r?.reason === "error") { keep.push({ ...it, tries: it.tries + 1 }, ...all.slice(i + 1)); write(storage, QUEUE, keep); return sent; }
        // refused for a real reason (task removed, already marked): sending again won't help, so drop it
      }
      write(storage, QUEUE, keep); return sent;
    },
  };
  return store;
}

/** Plain words for the banner at the top of a task list that came from the phone's copy. Pure. */
export function offlineNote(m, now = Date.now()) {
  if (!m?.offline) return "";
  const mins = Math.max(0, Math.round((now - (m.cachedAt || now)) / 60000)), ago = mins < 2 ? "just now" : mins < 90 ? `${mins} minutes ago` : mins < 2880 ? `${Math.round(mins / 60)} hours ago` : `${Math.round(mins / 1440)} days ago`;
  const waiting = m.pending > 0 ? ` ${m.pending} finished ${m.pending === 1 ? "task is" : "tasks are"} saved on this device and will send when you're back online.` : "";
  return `You're offline, so this is your list from ${ago}.${waiting}`;
}
