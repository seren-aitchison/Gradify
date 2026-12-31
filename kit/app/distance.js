// Faded shapes far behind a heading (kit/app/distance.css): folders, papers, glass squares or arches, by the page.
const css = () => `<link rel="stylesheet" href="${new URL("distance.css", import.meta.url).pathname}">`;
const HUES = ["#27317a", "#3f6212", "#4c1d95", "#1d4ed8", "#b45309", "#9f1239", "#0f766e", "#9a3412", "#3730a3", "#075985", "#78350f", "#334155"];
/** `kind`: folders | papers | glass | arches. Put it first inside an element with the class `dist-host`. */
export const distance = (kind, count = 18) => `${css()}<span class="dist d-${kind}" aria-hidden="true">${Array.from({ length: count }, (_, i) => `<i style="--c:${HUES[i % HUES.length]};--r:${((i * 37) % 23) - 11}deg;--y:${((i * 53) % 17) - 8}px"></i>`).join("")}</span>`;
