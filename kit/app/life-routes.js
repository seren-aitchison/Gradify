// Gradify Life's screens, by route name (#/name): main.js registers them, and a lock redraws whichever is showing.
// Kept apart (and tiny) so the router can know them without loading Life.
export const LIFE_SCREENS = ["life", "lifeinbox", "lifesetup", "lifereview", "focus", "timeline", "graph", "journal", "decisions", "future", "seasons", "vault", "automations", "balance", "lifeprivacy", "lifetasks", "lifesearch", "lifeanalytics", "lifesettings", "lifesecurity", "lifeshared"];
/** the Life screen a hash shows, or null */
export const lifeScreenOf = (hash) => { const name = String(hash || "").replace(/^#\/?/, "").split(/[/?]/)[0]; return LIFE_SCREENS.includes(name) ? name : null; };
