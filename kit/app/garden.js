// The Gradify Tree in the app: one flat plant in a round window that grows with what you've done in the last 30 days,
// and under it a garden with a smaller plant for every Gradify site you've studied on. Gradify's own drawings.
import { esc } from "../core/text.js";

/** Stages of growth: [activities needed, name]. */
export const STAGES = [[0, "Seed"], [1, "Sprout"], [4, "Seedling"], [9, "Young tree"], [18, "Full tree"], [32, "In fruit"]];
export const stageOf = (n) => STAGES.reduce((at, [need], i) => (n >= need ? i : at), 0);
const leaf = (x, y, s, turn, c = "#4c9a5c") => `<path d="M0 0C${6 * s} ${-9 * s} ${18 * s} ${-9 * s} ${24 * s} 0C${18 * s} ${9 * s} ${6 * s} ${9 * s} 0 0Z" fill="${c}" transform="translate(${x} ${y}) rotate(${turn})"/>`;
const blob = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const soil = '<ellipse cx="100" cy="166" rx="62" ry="15" fill="#8a5a3b"/><ellipse cx="100" cy="161" rx="54" ry="10" fill="#a56f48"/>';
const trunk = (top, w) => `<path d="M${100 - w} 162Q${100 - w / 2} ${(162 + top) / 2} ${100 - w / 3} ${top}H${100 + w / 3}Q${100 + w / 2} ${(162 + top) / 2} ${100 + w} 162Z" fill="#7a4a2b"/>`;
const crown = (s, y) => `${blob(100 - 28 * s, y + 8 * s, 26 * s, "#3f8a50")}${blob(100 + 28 * s, y + 8 * s, 26 * s, "#3f8a50")}${blob(100, y - 12 * s, 36 * s, "#55a862")}${blob(100 - 12 * s, y - 18 * s, 14 * s, "#74bf7b")}`;
const PLANTS = [
  `<ellipse cx="100" cy="156" rx="9" ry="12" fill="#c98d4f" transform="rotate(24 100 156)"/><path d="M99 146q4-8 10-9" stroke="#4c9a5c" stroke-width="3" fill="none" stroke-linecap="round"/>`,
  `<path d="M100 162V130" stroke="#4c9a5c" stroke-width="5" stroke-linecap="round"/>${leaf(100, 133, 1.5, -150)}${leaf(100, 133, 1.5, -30, "#66b56f")}`,
  `<path d="M100 162V96" stroke="#3f8a50" stroke-width="5" stroke-linecap="round"/>${leaf(100, 140, 1.5, -160)}${leaf(100, 128, 1.5, -20, "#66b56f")}${leaf(100, 112, 1.4, -145, "#66b56f")}${leaf(100, 102, 1.3, -35)}${leaf(100, 98, 1.2, -90, "#74bf7b")}`,
  `${trunk(100, 9)}${crown(0.85, 94)}`,
  `${trunk(94, 13)}${crown(1.25, 82)}`,
  `${trunk(94, 14)}${crown(1.3, 82)}${[[72, 90], [96, 60], [122, 78], [108, 104], [84, 70]].map(([x, y]) => blob(x, y, 6, "#f0a03c") + blob(x - 2, y - 2, 2, "#ffd08a")).join("")}`,
];
export const plant = (stage, cls = "") => `<svg class="${cls}" viewBox="0 0 200 190" aria-hidden="true">${soil}${PLANTS[stage]}</svg>`;

/** @param {{ n: string, act: number }[]} sites  @param {number} total activities in the last 30 days */
export function gardenHtml(sites, total) {
  const at = stageOf(total), next = STAGES[at + 1], from = STAGES[at][0];
  const pct = next ? Math.round(((total - from) / (next[0] - from)) * 100) : 100;
  return `<div class="gd"><div class="gd-ring" style="--p:${pct}" role="img" aria-label="${STAGES[at][1]}, ${next ? `${pct}% of the way to the next stage` : "fully grown"}">${plant(at, "gd-main")}</div>
    <p class="gd-name">${STAGES[at][1]}</p><p class="gd-next">${next ? `${next[0] - total} more ${next[0] - total === 1 ? "activity" : "activities"} to ${next[1].toLowerCase()}` : "Fully grown: keep it that way"}</p>
    <a class="gd-go" href="#/study">Study to grow it</a>
    ${sites.length ? `<h4>Your garden</h4><ul class="gd-bed">${sites.map((s) => `<li>${plant(stageOf(s.act))}<b>${esc(s.n)}</b><span>${s.act}</span></li>`).join("")}</ul>` : ""}</div>`;
}
