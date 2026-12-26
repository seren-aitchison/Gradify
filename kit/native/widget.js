// The Home Screen widget (ios/Widget): the page tells the app how many cards are due, the next topic and mastery, and the
// app keeps them where the widget can read them. Only on the iPhone, and only when something changes. Tested in
// tests/widget.test.mjs.
const plug = () => globalThis.Capacitor?.Plugins?.GradifyWidget ?? null;
let last = null;

/** a clean count (whole, 0 to 9999) or null */
export const cleanCount = (n) => { const x = Math.floor(Number(n)); return Number.isFinite(x) && x >= 0 ? Math.min(x, 9999) : null; };

/** the count, and optionally the topic to do next, how many of it are due, and mastery as a percentage.
 *  @returns {boolean} true if it was sent */
export function pushDue(count, plugin = plug(), { next = "", nextDue = 0, mastery = null } = {}) {
  const n = cleanCount(count);
  if (n === null || !plugin?.setDue) return false;
  const data = { count: n };
  if (next) Object.assign(data, { next: String(next).slice(0, 60), nextDue: cleanCount(nextDue) ?? 0 });
  if (mastery !== null && cleanCount(mastery) !== null) data.mastery = Math.min(cleanCount(mastery), 100);
  const sig = JSON.stringify(data);
  if (sig === last) return false;
  last = sig;
  try { Promise.resolve(plugin.setDue(data)).catch(() => { last = null; }); } catch { last = null; return false; }
  return true;
}
export const forgetLast = () => { last = null; };
