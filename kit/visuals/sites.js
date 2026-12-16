// The subject site a visual lives on (from its link: /artgradify/course/#/practice/lens → ArtGradify) and that site's
// colour (each site's accent, as set in kit/courses/<course>/course.js), for the name and edge on a Visualise card.
export const SITE_ACCENT = {
  artgradify: "#f055dd", businessgradify: "#9b7fd4", dentalgradify: "#40d4b1", ecogradify: "#6aa84f", engineergradify: "#ff7a2a", healthgradify: "#34d399",
  historygradify: "#c2833f", medgradify: "#4641ff", musicgradify: "#c9a25e", postgradify: "#5aa63a", sportgradify: "#4a6cf0", edugradify: "#ffc002",
  vetgradify: "#4fb884", nursegradify: "#38bdf8", lawgradify: "#6366f1", financegradify: "#10b981", techgradify: "#ff5a4d", mathgradify: "#4641ff",
};
const GRADIFY = "#4641ff";
/** { name: "ARTGRADIFY", accent: "#f055dd" } for a visual; Gradify's own indigo when it has no site. Pure. */
export function siteOf(v) {
  const slug = (String(v.href || "").match(/^\/([a-z]+gradify)\//) || [])[1];
  return slug ? { name: slug.toUpperCase(), accent: SITE_ACCENT[slug] || GRADIFY } : { name: "GRADIFY", accent: GRADIFY };
}
