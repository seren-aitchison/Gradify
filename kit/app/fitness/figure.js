// A flat anatomical figure (front or back) with each muscle group shaded by how many hard sets it got this week.
// Plain SVG; the numbers come from muscleWeekly() in kit/sport/stats.js. Shading is a picture of logged training only.
const BASE = '<g class="fg-base"><ellipse cx="60" cy="19" rx="11" ry="14"/><path d="M54 31h12v9H54z"/><path d="M40 42c-10 2-16 8-17 20l-4 46-5 34h10l8-34 4-26h40l4 26 8 34h10l-5-34-4-46c-1-12-7-18-17-20Z"/><path d="M42 128h36l2 20-4 6H44l-4-6Z"/><path d="M42 150h17l-2 52-3 46H44l-2-46Zm19 0h17l0 52-3 46H66l-2-46Z"/></g>';
// [muscle key, SVG path] per view
const FRONT = [
  ["trapezius", "M54 38h12l8 6-6 3-8-4-8 4-6-3Z"],
  ["deltoid", "M40 44c-8 1-13 6-14 15l8 3c1-6 4-10 10-12ZM80 44c8 1 13 6 14 15l-8 3c-1-6-4-10-10-12Z"],
  ["chest_muscles", "M45 50c6-2 11-1 14 2l0 22c-7 2-14 0-18-4-1-8 0-15 4-20ZM75 50c-6-2-11-1-14 2l0 22c7 2 14 0 18-4 1-8 0-15-4-20Z"],
  ["upper_arm_muscles", "M26 62l9 3-2 26-10-2ZM94 62l-9 3 2 26 10-2Z"],
  ["forearm_muscles", "M22 96l10 2-6 32-9-3ZM98 96l-10 2 6 32 9-3Z"],
  ["abdominal_muscles", "M52 78h16l2 38-4 8H54l-4-8Z"],
  ["quadriceps", "M44 150h15l-2 46H47ZM61 150h15l-3 46H63Z"],
  ["calf", "M47 206h10l-2 38h-6ZM63 206h10l-2 38h-6Z"],
];
const BACK = [
  ["trapezius", "M60 36l12 8 4 18-16 22-16-22 4-18Z"],
  ["deltoid", "M40 44c-8 1-13 6-14 15l8 3c1-6 4-10 10-12ZM80 44c8 1 13 6 14 15l-8 3c-1-6-4-10-10-12Z"],
  ["back_muscles", "M44 64l12 18-2 34h-8l-6-30ZM76 64l-12 18 2 34h8l6-30Z"],
  ["upper_arm_muscles", "M26 62l9 3-2 26-10-2ZM94 62l-9 3 2 26 10-2Z"],
  ["forearm_muscles", "M22 96l10 2-6 32-9-3ZM98 96l-10 2 6 32 9-3Z"],
  ["gluteal", "M42 126h17l1 26H44ZM61 126h17l-2 26H62Z"],
  ["hamstrings", "M44 156h15l-2 44H47ZM61 156h15l-3 44H63Z"],
  ["calf", "M47 206h10l-2 38h-6ZM63 206h10l-2 38h-6Z"],
];
export const FIGURE_MUSCLES = [...new Set([...FRONT, ...BACK].map((p) => p[0]))];
/** view: "front" | "back"; sets: { muscleKey: hard sets this week }. 12+ sets is full colour. */
export function figure(view, sets) {
  const parts = view === "back" ? BACK : FRONT;
  const paths = parts.map(([k, d]) => { const n = sets[k] || 0, o = n > 0 ? Math.min(1, 0.28 + (n / 12) * 0.72) : 0.07; return `<path d="${d}" data-m="${k}" style="fill-opacity:${o.toFixed(2)}"/>`; }).join("");
  return `<svg class="fg" viewBox="0 0 120 252" role="img" aria-label="${view === "back" ? "Back" : "Front"} view of the body, muscles shaded by sets this week">${BASE}<g class="fg-m">${paths}</g></svg>`;
}
