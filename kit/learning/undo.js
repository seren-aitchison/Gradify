// A short window in which a flashcard rating can be taken back. Nothing is written until it closes, so undoing never
// has to reverse a review schedule: the write simply never happens. Writes go out in order, and flush() sends the
// waiting one at once (next card, leaving the screen, the app going into the background).
export function undoWindow(ms = 5000) {
  let waiting = null, chain = Promise.resolve();
  const take = () => { const w = waiting; waiting = null; if (w) clearTimeout(w.timer); return w; };
  const flush = () => { const w = take(); if (w) chain = chain.then(w.commit).catch((e) => console.warn("A rating could not be saved", e)); return chain; };
  return {
    ms,
    hold(commit) { flush(); waiting = { commit, timer: setTimeout(flush, ms) }; },
    cancel: () => Boolean(take()),
    flush,
    get open() { return Boolean(waiting); },
  };
}
