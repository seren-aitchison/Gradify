// Faded shapes far behind a heading (kit/app/distance.css): folders, papers, glass squares or arches, by the page.
const css = () => `<link rel="stylesheet" href="${new URL("distance.css", import.meta.url).pathname}">`;
const HUES = ["#f055dd", "#6aa84f", "#674ea6", "#69bbff", "#ffc002", "#e52153", "#40d4b1", "#ff5600", "#8c27ca", "#0e98e5", "#b0703a", "#4641ff"];
/** `kind`: folders | papers | glass | arches. Put it first inside an element with the class `dist-host`. */
export const distance = (kind, count = 18) => `${css()}<span class="dist d-${kind}" aria-hidden="true">${Array.from({ length: count }, (_, i) => `<i style="--c:${HUES[i % HUES.length]};--r:${((i * 37) % 23) - 11}deg;--y:${((i * 53) % 17) - 8}px"></i>`).join("")}</span>`;
