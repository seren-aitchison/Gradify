// The glass tiles used as motifs across the app and site: the milestones' own square (kit/game/glass-badges.js) as a
// small picture, smoked for the light theme and frosted for the dark one. Run it after changing the square.
import { writeFileSync, mkdirSync } from "node:fs";
import { glassSquare } from "../kit/game/glass-badges.js";

const ICONS = {
  mark: "M12 3l3.5 3.5L12 10 8.500 6.500ZM6.500 8.500 10 12l-3.500 3.500L3 12ZM17.500 8.500 21 12l-3.500 3.500L14 12ZM12 14l3.500 3.500L12 21l-3.500-3.500Z",
  calendar: "M4 6h16v15H4zM4 10.500h16M8 3v5M16 3v5M8 15h3M13 15h3",
  paper: "M6 3h9l4 4v14H6zM15 3v4h4M9 11h7M9 14.500h7M9 18h4",
  cards: "M8 8h13v12H8zM5 16.500H3V4h13v2M11.500 13h6M11.500 16h4",
  tool: "M4 7h9M19 7h1M4 17h1M11 17h9M13 7a2.500 2.500 0 1 0 5 0 2.500 2.500 0 1 0-5 0M5 17a2.500 2.500 0 1 0 5 0 2.500 2.500 0 1 0-5 0",
  plain: "M0 0",
};
const LIGHT = { "off-r1": "#ffffff", "off-r2": "#d5d7df", "off-r3": "#a9adba", "off-w1": "#eef0f4", "off-w2": "#dcdee6", "off-shade": ".08", "off-base": ".12" };
const DARK = { "off-r1": "#6a6c78", "off-r2": "#32343e", "off-r3": "#181a22", "off-w1": "#1b1d26", "off-w2": "#0c0d12" };

mkdirSync(new URL("../assets/glass/", import.meta.url), { recursive: true });
for (const [name, icon] of Object.entries(ICONS)) for (const [suffix, vars, ink] of [["", DARK, "#fff"], ["-light", LIGHT, "#2b2e42"]]) {
  const svg = glassSquare(1, "off", "count", "", icon)
    .replace('<svg class="gb-sq is-off"', '<svg xmlns="http://www.w3.org/2000/svg"').replace(/ aria-hidden="true" style="--glow:[^"]*"/, "")
    .replace(/var\(--([\w-]+), ([^)]+)\)/g, (_, key, or) => vars[key] || or)
    .replace('fill="none" stroke="#fff" stroke-width="1.7"', `fill="none" stroke="${ink}" stroke-width="1.5"`)
    // Gradify's three colours, the one line of colour on the tile
    .replace("</svg>", '<g stroke-width="2.4" stroke-linecap="round"><path d="M38 107H54" stroke="#f055dd"/><path d="M54 107H66" stroke="#ffc002" stroke-linecap="butt"/><path d="M66 107H82" stroke="#69bbff"/></g></svg>')
    .replace(/gb\d+/g, "g").replace(/\n\s*/g, "");
  writeFileSync(new URL(`../assets/glass/${name}${suffix}.svg`, import.meta.url), svg);
}
console.log(`Wrote ${Object.keys(ICONS).length * 2} glass tiles.`);
