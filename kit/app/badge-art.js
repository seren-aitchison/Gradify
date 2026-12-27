// The picture on the front of each milestone: a filled emblem per badge, and the rosette that sits on its corner.
// Drawn in white on the badge's own colour (kit/app/app.css). Pure strings.
const soft = 'fill-opacity=".45"';
const line = 'fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"';
const STAR = "M24 7l4.9 10.2 11.1 1.5-8.1 7.8 2 11.1L24 32.2l-9.9 5.4 2-11.1L8 18.7l11.1-1.5Z";
const BOLT = "M27 4 11 27h11l-3 17 18-25H26Z";
const CAP = `<path d="M24 9 3 18l21 9 21-9Z"/><path ${soft} d="M11 24v10c4 6 22 6 26 0V24l-13 6Z"/><path ${line} d="M42 20v12"/><circle cx="42" cy="35" r="3"/>`;
const CUP = `<path d="M14 7h20v12a10 10 0 0 1-20 0Z"/><path ${line} d="M14 11H7c0 7 3 10 8 10M34 11h7c0 7-3 10-8 10"/><path d="M22 28h4v7h-4zM15 35h18v6H15z"/>`;
const FLAME = `<path d="M25 4c2 9 13 12 13 24a14 14 0 0 1-28 0c0-6 3-10 6-12 0 4 2 6 4 7 0-8 1-14 5-19Z"/><path fill="#ffd23f" d="M24 25c4 4 7 7 7 11a7 7 0 0 1-14 0c0-4 3-7 7-11Z"/>`;
const CAL = `<rect ${soft} x="7" y="9" width="34" height="32" rx="6"/><path d="M7 15a6 6 0 0 1 6-6h22a6 6 0 0 1 6 6v3H7Z"/><path ${line} d="M16 5v8M32 5v8"/>`;
const ART = {
  "first-steps": `<path ${line} d="M13 43V6"/><path d="M14 8c10-5 14 6 26 1v18c-12 5-16-6-26-1Z"/>`,
  "curious-mind": `<circle ${soft} cx="20" cy="20" r="13"/><circle ${line} cx="20" cy="20" r="13"/><path ${line} d="m30 30 12 12"/><path d="m20 11 3 6 6 3-6 3-3 6-3-6-6-3 6-3Z"/>`,
  scholar: CAP,
  polymath: `<circle ${soft} cx="18" cy="19" r="12"/><circle ${soft} cx="30" cy="19" r="12"/><circle ${soft} cx="24" cy="30" r="12"/><circle cx="24" cy="23" r="5"/>`,
  centurion: `<path d="M24 4 41 10v13c0 11-8 18-17 21C15 41 7 34 7 23V10Z" ${soft}/><path d="${STAR}"/>`,
  consistency: `${CAL}<path ${line} d="m16 29 6 6 11-12"/>`,
  "steady-month": `${CAL}<g><circle cx="15" cy="25" r="3"/><circle cx="24" cy="25" r="3"/><circle cx="33" cy="25" r="3"/><circle cx="15" cy="34" r="3"/><circle cx="24" cy="34" r="3"/></g>`,
  "deep-focus": `<circle ${soft} cx="24" cy="24" r="19"/><circle ${line} cx="24" cy="24" r="12"/><circle cx="24" cy="24" r="5"/>`,
  perfectionist: `<path d="M13 9h22l9 11-20 22L4 20Z"/><path fill="#000" fill-opacity=".18" d="M4 20h40L24 42Z"/><path ${line} stroke-opacity=".8" d="m13 9 4 11 7-11 7 11 4-11"/>`,
  mastery: `<path d="m6 14 10 9 8-15 8 15 10-9-4 23H10Z"/><path ${soft} d="M10 39h28v5H10z"/>`,
  comeback: `<path d="M24 3c10 7 12 19 8 31H16C12 22 14 10 24 3Z"/><circle fill="#000" fill-opacity=".25" cx="24" cy="17" r="4.5"/><path ${soft} d="m16 25-8 10v7l10-7ZM32 25l8 10v7l-10-7Z"/><path fill="#ffd23f" d="M19 36h10l-5 10Z"/>`,
  explorer: `<circle ${soft} cx="24" cy="24" r="20"/><path d="m34 14-6 14-14 6 6-14Z"/><circle fill="#000" fill-opacity=".3" cx="24" cy="24" r="3"/>`,
  quester: `<path ${soft} d="m5 12 12-5 14 5 12-5v29l-12 5-14-5-12 5Z"/><path ${line} stroke-dasharray="3 5" d="M11 34c4-14 14-2 18-12"/><path ${line} d="m29 12 9 9M38 12l-9 9"/>`,
  challenger: `<path d="${BOLT}" ${soft} transform="translate(8 2) scale(.9)"/>${CUP}`,
  "xp-1000": `<path d="${BOLT}"/>`,
  "xp-5000": `<path d="${BOLT}" transform="translate(-7 3) scale(.9)"/><path ${soft} d="${BOLT}" transform="translate(13 3) scale(.9)"/>`,
  "xp-25000": `<path ${soft} d="M24 1l5 11 12-4-4 12 11 5-11 5 4 12-12-4-5 10-5-10-12 4 4-12L0 25l11-5-4-12 12 4Z"/><path d="${BOLT}" transform="translate(8 8) scale(.66)"/>`,
  "level-10": `<path ${soft} d="M2 40 18 14l8 12 5-7 15 21Z"/><path d="m11 40 13-22 13 22Z"/><path ${line} d="M24 18V5"/><path fill="#ffd23f" d="m25 5 11 4-11 5Z"/>`,
  "answers-100": `<path ${soft} d="M18 17h24v18h-5v7l-9-7H18Z"/><path d="M5 7h28v20H18l-9 7v-7H5Z"/><path fill="none" stroke="#000" stroke-opacity=".35" stroke-width="3" stroke-linecap="round" d="M12 14h14M12 20h9"/>`,
  "answers-1000": CUP,
  "streak-30": FLAME,
  "streak-100": `<g transform="translate(0 -2)">${FLAME}</g><path ${line} d="M9 44h30"/>`,
};
/** the emblem for a milestone */
export const badgeArt = (id) => `<svg class="me-art" viewBox="0 0 48 48" aria-hidden="true" fill="#fff">${ART[id] || `<path d="${STAR}"/>`}</svg>`;

const SCALLOP = Array.from({ length: 24 }, (_, i) => { const a = (i * Math.PI) / 12, r = i % 2 ? 9.2 : 11; return `${(14 + r * Math.cos(a)).toFixed(1)},${(13 + r * Math.sin(a)).toFixed(1)}`; }).join(" ");
/** the rosette on the corner: its colour is the tier; a tick once earned, a padlock until then */
export const rosette = (tier, earned) => `<svg class="me-ros me-${["bronze", "silver", "gold"].includes(tier) ? tier : "bronze"}" viewBox="0 0 28 34" aria-hidden="true">
  <path class="tail" d="m8 19-4 14 6-3 3 4 3-13ZM20 19l4 14-6-3-3 4-3-13Z"/><polygon class="ring" points="${SCALLOP}"/><circle cx="14" cy="13" r="6.6" fill="#fff"/>
  ${earned ? '<path fill="none" stroke="#1f7a3f" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" d="m10.8 13.2 2.3 2.3 4.2-4.6"/>' : '<path fill="#4a4a55" d="M10.6 12h6.8v5h-6.8z"/><path fill="none" stroke="#4a4a55" stroke-width="1.5" d="M11.9 12v-1.2a2.1 2.1 0 0 1 4.2 0V12"/>'}</svg>`;
