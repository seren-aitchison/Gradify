// The key-term pages search engines may index. Every other term page still works for visitors but is noindex and out of
// the sitemap. In December 2026 term pages were about 91% of search impressions and 16 clicks, then impressions fell
// across the site; the likeliest reason is too many similar pages. Chosen from the Search Console export of 27 December:
// the 14 with a click, then the most-shown with written depth. Add a page only once it's been read and improved.
export const TERM_KEEP = new Set([
  "validity", "soliton", "saturation", "functional-group", "delegation", "coefficient",
  "discourse", "torque", "triple-bottom-line", "stationary-point", "induction", "confounding-variable",
  "deficiency", "buckingham-theorem", "prevention-paradox", "fourier-series", "closed-system", "lyapunov-function",
  "conservative-force", "nudge", "chemical-potential", "plasmid", "exchange-interaction", "pressure-ulcer",
  "weak-form", "capacity", "steady-state", "continuity-equation", "partial-derivative", "angular-velocity",
  "limit-cycle", "hydrolysis", "transient", "transfer-function", "hydrogen-bond", "sole-trader",
  "executor", "impulse", "reactivity-series", "median", "heuristic", "rate-of-reaction",
  "greenhouse-gas", "oxidation-state", "catalyst", "glomerular-filtration-rate", "malnutrition", "tone",
  "kin-selection", "systematic-desensitisation", "radian", "reflective-practice", "food-security", "bibliography",
  "unit-cell", "specific-heat-capacity", "commensalism", "qtc", "atp", "autonomy",
  "metastasis", "condensation-reaction", "nucleus", "transient-ischaemic-attack", "supply-chain", "moment",
  "dependent-variable", "frequency", "oxygen-saturation", "generalisability", "exothermic", "news2",
  "buffer", "confidentiality", "rem-sleep", "central-nervous-system", "ecosystem", "niche",
  "eutrophication", "coherence-length", "electronegativity", "post-hoc-test", "enthalpy", "atomic-number",
  "mental-state-examination", "capillary-refill-time", "beneficence", "tissue", "interpretation", "kinetic-energy",
  "passive-voice", "imagery", "cooperative-binding", "isotope", "stereotype", "non-invasive-ventilation",
  "operationalisation", "summative-assessment", "financial-accounting", "neutral-axis",
]);

// Study plans are mostly the same words around a different list of topics (about a fifth of each page was its own), so
// search engines may index only those with their board's exam information, plus these five, which have had a click.
export const PLAN_KEEP = new Set(["music-abrsm-1-5", "primary-sats", "dentistry-dcp", "japanese-grammar", "sociology-year1"]);
