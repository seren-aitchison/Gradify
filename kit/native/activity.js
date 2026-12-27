// The focus timer on the Lock Screen and in the Dynamic Island (ios/Widget/FocusLiveActivity.swift): the page tells the app when a
// focus block starts, pauses, resumes or ends, and the system counts the clock down itself. iPhone only (iOS 16.1 and later);
// on the website, Android and iOS 15 everything here does nothing. Tested in tests/native-extras.test.mjs.
const plug = () => globalThis.Capacitor?.Plugins?.GradifyActivity ?? null;
let live = false;

export const MAX_SECONDS = 6 * 3600;
/** whole seconds, 1 to 6 hours, or null */
export const cleanSeconds = (n) => { const x = Math.round(Number(n)); return Number.isFinite(x) && x > 0 ? Math.min(x, MAX_SECONDS) : null; };
/** a short one-line label for the Lock Screen (the Lock Screen is visible to anyone holding the phone) */
export const cleanTitle = (t) => String(t ?? "").replace(/\s+/g, " ").trim().slice(0, 40) || "Focus";

const call = (plugin, name, arg) => { try { Promise.resolve(plugin[name](arg)).catch(() => {}); return true; } catch { return false; } };

/** @returns {boolean} true if it was sent */
export function startActivity(title, seconds, plugin = plug()) {
  const s = cleanSeconds(seconds); if (!s || !plugin?.start) return false;
  live = true; return call(plugin, "start", { title: cleanTitle(title), seconds: s });
}
export function pauseActivity(seconds, plugin = plug()) { const s = cleanSeconds(seconds); return live && s !== null && !!plugin?.pause && call(plugin, "pause", { seconds: s }); }
export function resumeActivity(seconds, plugin = plug()) { const s = cleanSeconds(seconds); return live && s !== null && !!plugin?.resume && call(plugin, "resume", { seconds: s }); }
export function endActivity(plugin = plug()) { if (!live || !plugin?.end) return false; live = false; return call(plugin, "end", {}); }
export const isLive = () => live;
export const forgetActivity = () => { live = false; };
