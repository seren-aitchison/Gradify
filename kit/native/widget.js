// The Home Screen widget's number (ios/Widget): the page tells the app how many cards are due, the app keeps it where the
// widget can read it. Only on the iPhone, only the count, and only when it changes. Tested in tests/widget.test.mjs.
const plug = () => globalThis.Capacitor?.Plugins?.GradifyWidget ?? null;
let last = null;

/** a clean count (whole, 0 to 9999) or null */
export const cleanCount = (n) => { const x = Math.floor(Number(n)); return Number.isFinite(x) && x >= 0 ? Math.min(x, 9999) : null; };

/** @returns {boolean} true if it was sent */
export function pushDue(count, plugin = plug()) {
  const n = cleanCount(count);
  if (n === null || n === last || !plugin?.setDue) return false;
  last = n;
  try { Promise.resolve(plugin.setDue({ count: n })).catch(() => { last = null; }); } catch { last = null; return false; }
  return true;
}
export const forgetLast = () => { last = null; };
