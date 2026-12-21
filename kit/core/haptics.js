// Haptic feedback. Two routes, because phones differ:
//  - Android browsers and installed web apps: the Vibration API, with short distinct patterns.
//  - iPhone and iPad (Safari, iOS 18 and later): Safari has no Vibration API, but toggling a native switch
//    (<input type="checkbox" switch>) plays the system haptic. Gradify keeps one hidden switch and toggles it:
//    once for a tap, twice in quick succession for "complete", which feels like Apple Pay's confirmation.
//    It fires reliably while it's part of a tap; after a long wait (an AI reply, a sync) iOS may stay silent.
// Silent where neither is available, when the learner asks for reduced motion, or when they turn haptics off.
const OFF = "gradify.haptics", PROFILE = "gradify.haptics.profile";
// The haptic language (strategy minutes §23): one pattern per moment, the same every time, so the pattern is the app's
// voice. Learners change the intensity (a profile), never the patterns. Older names map onto the moments.
export const MOMENTS = {
  swipe: { what: "Card swipe", ms: 6 },                                   // soft, quick tap
  home: { what: "Opening Today", ms: [8, 90, 8] },                          // gentle double-tap: you're home
  start: { what: "Starting a drill", ms: 14 },                              // single crisp click
  correct: { what: "A right answer", ms: [6, 30, 10] },                     // light, rising tap
  incorrect: { what: "A wrong answer", ms: 20 },                            // soft, low thud: acknowledges, never punishes
  complete: { what: "Session complete", ms: [12, 60, 12, 60, 18] },         // three beats: the signature
  saved: { what: "Saved for good", ms: [40, 30, 40] },                      // warm low hum: this is permanent
  props: { what: "Props received", ms: [10, 120, 10] },                     // gentle pulse
  milestone: { what: "A Momentum milestone", ms: 120 },                     // long, soft vibration
  restart: { what: "Back after a gap", ms: 24 },                            // single warm tap: welcome back
  winddown: { what: "Wind Down", ms: [30, 400, 30, 400, 30] },              // slow, warm pulse
  pop: { what: "Puzzle complete", ms: 10 },                                 // a pop
};
const ALIAS = { tap: "swipe", light: "swipe", selection: "swipe", select: "start", success: "correct", warn: "incorrect", error: "incorrect", shuffle: "swipe", heavy: "saved" };
// how strong: Soft shortens every buzz, Crisp is as designed, Warm lengthens them, Silent turns them off
export const PROFILES = { soft: 0.55, crisp: 1, warm: 1.4, silent: 0 };
const IOS_TICKS = { swipe: 1, home: 2, start: 1, correct: 1, incorrect: 1, complete: 3, saved: 2, props: 2, milestone: 1, restart: 1, winddown: 2, pop: 1 };

export const hapticProfile = () => { try { const p = localStorage.getItem(PROFILE); if (p && p in PROFILES) return p; } catch { /* storage blocked */ } return typeof document !== "undefined" && document.documentElement.getAttribute("data-a-soft") === "on" ? "soft" : "crisp"; };
export const setHapticProfile = (p) => { try { if (p in PROFILES) localStorage.setItem(PROFILE, p); } catch { /* storage blocked */ } };
/** The vibration pattern for a moment at a profile: buzzes scaled (at least 4 ms), the gaps between them kept. Pure. */
export function patternOf(kind, profile = "crisp") {
  const m = MOMENTS[ALIAS[kind] || kind] || MOMENTS.swipe, k = PROFILES[profile] ?? 1;
  if (!k) return 0;
  const ms = Array.isArray(m.ms) ? m.ms : [m.ms];
  const out = ms.map((v, i) => (i % 2 ? v : Math.max(4, Math.round(v * k))));
  return out.length === 1 ? out[0] : out;
}

// In the phone apps the real thing: iOS's Taptic Engine and Android's haptic motor through @capacitor/haptics, one native beat per
// step of the moment's pattern (the web fallbacks above are for browsers). i = impact (a tap), n = notification (success/warning);
// a number is the pause in ms before the next beat. Soft turns every beat into the lightest tap, Warm steps taps up one strength.
export const NATIVE = {
  swipe: [["i", "LIGHT"]], home: [["i", "LIGHT"], 90, ["i", "LIGHT"]], start: [["i", "MEDIUM"]], correct: [["n", "SUCCESS"]], incorrect: [["n", "WARNING"]],
  complete: [["i", "LIGHT"], 110, ["i", "MEDIUM"], 110, ["n", "SUCCESS"]], saved: [["i", "MEDIUM"], 90, ["i", "MEDIUM"]], props: [["i", "LIGHT"], 120, ["i", "LIGHT"]],
  milestone: [["i", "HEAVY"]], restart: [["i", "MEDIUM"]], winddown: [["i", "LIGHT"], 400, ["i", "LIGHT"], 400, ["i", "LIGHT"]], pop: [["i", "LIGHT"]],
};
const STEP = { LIGHT: "MEDIUM", MEDIUM: "HEAVY", HEAVY: "HEAVY" };
const nativeHaptics = () => (globalThis.Capacitor?.isNativePlatform?.() ? globalThis.Capacitor?.Plugins?.Haptics ?? null : null);
/** The beats for a moment at a profile, as [ms from the start, "impact"|"notification", style]. Pure. */
export function beatsOf(kind, profile = "crisp") {
  if (!(profile in PROFILES) || profile === "silent") return [];
  const out = []; let wait = 0;
  for (const b of NATIVE[ALIAS[kind] || kind] || NATIVE.swipe) {
    if (typeof b === "number") { wait += b; continue; }
    const [t, style] = b;
    if (profile === "soft") out.push([wait, "impact", "LIGHT"]);
    else if (t === "n") out.push([wait, "notification", style]);
    else out.push([wait, "impact", profile === "warm" ? STEP[style] : style]);
  }
  return out;
}
function nativeBeats(H, kind, profile) {
  for (const [t, type, style] of beatsOf(kind, profile)) {
    const fire = () => (type === "notification" ? H.notification?.({ type: style }) : H.impact?.({ style }));
    t ? setTimeout(fire, t) : fire();
  }
}

export const hapticsOn = () => { try { return localStorage.getItem(OFF) !== "off"; } catch { return true; } };
export const setHaptics = (on) => { try { if (on) localStorage.removeItem(OFF); else localStorage.setItem(OFF, "off"); } catch { /* storage blocked */ } };
const canVibrate = () => typeof navigator !== "undefined" && typeof navigator.vibrate === "function";
const isIOS = () => typeof navigator !== "undefined" && (/iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1));
export const hapticsSupported = () => canVibrate() || isIOS();

let sw = null;
function iosTick() {
  if (typeof document === "undefined") return;
  if (!sw) {
    sw = document.createElement("label");
    sw.setAttribute("aria-hidden", "true");
    sw.style.cssText = "position:fixed;left:-100px;top:0;width:1px;height:1px;opacity:0;overflow:hidden;pointer-events:none";
    const input = document.createElement("input");
    input.type = "checkbox"; input.setAttribute("switch", ""); input.tabIndex = -1;
    sw.append(input);
    document.body.append(sw);
  }
  sw.click();
}

export function haptic(kind = "tap") {
  if (!hapticsOn() || globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
  try {
    const profile = hapticProfile();
    if (profile === "silent") return;
    const H = nativeHaptics();
    if (H) { nativeBeats(H, kind, profile); return; }
    if (canVibrate()) { navigator.vibrate(patternOf(kind, profile)); return; }
    if (isIOS()) { const n = IOS_TICKS[ALIAS[kind] || kind] ?? 1; iosTick(); for (let i = 1; i < n; i++) setTimeout(iosTick, i * 110); }
  } catch { /* not allowed here */ }
}
