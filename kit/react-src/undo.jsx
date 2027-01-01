// The floating "Undo" pill after a flashcard rating (React + Motion + Tailwind).
// Built to kit/vendor/react-ui.js by `npm run build:react`; edit this file, not that one.
import { createRoot } from "react-dom/client";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

function Pill({ pill }) {
  const still = useReducedMotion();
  return (
    <AnimatePresence>
      {pill && (
        <motion.div key={pill.key} role="status"
          initial={still ? { opacity: 0 } : { opacity: 0, y: 18, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={still ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.96 }}
          transition={{ type: "spring", stiffness: 420, damping: 32, mass: 0.8 }}
          className="tw:pointer-events-auto tw:relative tw:flex tw:items-center tw:gap-3 tw:overflow-hidden tw:rounded-full tw:bg-neutral-950 tw:py-1.5 tw:pr-1.5 tw:pl-5 tw:text-sm tw:font-medium tw:text-neutral-50 tw:shadow-2xl tw:ring-1 tw:ring-white/15">
          <span>{pill.label}</span>
          <button type="button" onClick={pill.onUndo}
            className="tw:min-h-11 tw:cursor-pointer tw:rounded-full tw:border-0 tw:bg-white/15 tw:px-4 tw:text-sm tw:font-semibold tw:text-white tw:active:scale-95">
            Undo
          </button>
          {/* how long is left */}
          <motion.i aria-hidden="true" initial={{ scaleX: 1 }} animate={{ scaleX: 0 }} transition={{ duration: pill.ms / 1000, ease: "linear" }}
            className="tw:absolute tw:bottom-0 tw:left-5 tw:right-5 tw:h-0.5 tw:origin-left tw:bg-white/40" />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

let root = null, key = 0;
function draw(pill) {
  if (!root) {
    const css = document.createElement("link"); css.rel = "stylesheet"; css.href = new URL("./react-ui.css", import.meta.url).href; document.head.append(css);
    const host = document.createElement("div"); host.id = "react-undo";
    host.style.cssText = "position:fixed;left:0;right:0;bottom:calc(env(safe-area-inset-bottom,0px) + 162px);z-index:60;display:flex;justify-content:center;pointer-events:none";
    document.body.append(host); root = createRoot(host);
  }
  root.render(<Pill pill={pill} />);
}

export function showUndo(label, onUndo, ms = 5000) { draw({ label, onUndo, ms, key: ++key }); }
export function hideUndo() { if (root) draw(null); }
