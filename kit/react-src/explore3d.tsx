// "Explore in 3D" (#/3d in the app): every interactive model and molecule Gradify has, on one screen (TypeScript +
// React + Motion). Built to kit/vendor/react-ui.js by `npm run build:react`; types checked by `npm run typecheck`.
// The styles are the .x3-… rules in kit/app/app.css, so the screen follows the app's light and dark themes.
import { createRoot, type Root } from "react-dom/client";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "motion/react";
import { useMemo, useState } from "react";

export type Subject = "Biology" | "Chemistry" | "Physics" | "Maths" | "Humanities";
export interface Model3D { id: string; title: string; note: string; subject: Subject; href: string; image: string }
export interface Molecule { id: string; name: string; formula: string }

const SITE = (path: string) => `/${path}`;
const model = (id: string, title: string, note: string, subject: Subject, site: string): Model3D =>
  ({ id, title, note, subject, href: SITE(`${site}/3d.html`), image: SITE(`kit/models/previews/${id}-960.webp`) });

export const MODELS: readonly Model3D[] = [
  model("cell", "The animal cell", "Cut open, organelle by organelle", "Biology", "scigradify"),
  model("body", "The human body", "Nine systems; the heart beats", "Biology", "healthgradify"),
  model("brain", "The brain", "Fade the cortex and look inside", "Biology", "psychgradify"),
  model("membrane", "Cell membrane", "Receptors, channels and pumps", "Biology", "pharmagradify"),
  model("ecosystem", "An ecosystem", "Food web, water and carbon cycles", "Biology", "ecogradify"),
  model("mouth", "Teeth and jaws", "A molar cut in half", "Biology", "dentalgradify"),
  model("atoms", "Atoms, bonds and DNA", "A carbon atom and the double helix", "Chemistry", "youthgradify"),
  model("solar", "The solar system", "Eight planets in orbit", "Physics", "juniorgradify"),
  model("engine", "A four-stroke engine", "Change its speed and watch", "Physics", "engineergradify"),
  model("computer", "Inside a computer", "Data moving along the buses", "Physics", "techgradify"),
  model("maths", "Maths in 3D", "Solids, curves and vectors", "Maths", "mathgradify"),
  model("globe", "Shakespeare's Globe", "Stage, yard and galleries", "Humanities", "litgradify"),
  model("castle", "A Norman castle", "Motte, bailey and keep", "Humanities", "historygradify"),
  model("courtroom", "A Crown Court", "Who sits where, and why", "Humanities", "lawgradify"),
];

const FILTERS = ["All", "Biology", "Chemistry", "Physics", "Maths", "Humanities"] as const;
type Filter = (typeof FILTERS)[number];

/** What the screen shows for a filter and a search. Pure. */
export function pick(models: readonly Model3D[], molecules: readonly Molecule[], filter: Filter, query: string) {
  const q = query.trim().toLowerCase();
  const has = (...words: string[]) => !q || words.join(" ").toLowerCase().includes(q);
  return {
    models: models.filter((m) => (filter === "All" || m.subject === filter) && has(m.title, m.note, m.subject)),
    molecules: filter === "All" || filter === "Chemistry" ? molecules.filter((m) => has(m.name, m.formula, "molecule")) : [],
  };
}

function Card({ href, image, title, note, index, small }: { href: string; image: string; title: string; note: string; index: number; small?: boolean }) {
  const still = useReducedMotion();
  return (
    <motion.a layout={!still} href={href} className={small ? "x3-card x3-mol" : "x3-card"}
      initial={still ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96 }}
      whileTap={{ scale: 0.97 }} transition={{ type: "spring", stiffness: 380, damping: 34, delay: Math.min(index, 8) * 0.03 }}>
      <img src={image} alt="" loading={index < 4 ? "eager" : "lazy"} decoding="async" />
      <span><b>{title}</b><small>{note}</small></span>
    </motion.a>
  );
}

function Explore({ molecules }: { molecules: readonly Molecule[] }) {
  const [filter, setFilter] = useState<Filter>("All");
  const [query, setQuery] = useState("");
  const shown = useMemo(() => pick(MODELS, molecules, filter, query), [molecules, filter, query]);
  return (
    <LayoutGroup>
      <input className="x3-find" type="search" placeholder="Find a model or molecule" aria-label="Find a model or molecule" value={query} onChange={(e) => setQuery(e.target.value)} />
      <div className="x3-filters" role="group" aria-label="Subject">
        {FILTERS.map((f) => (
          <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)}>
            {filter === f && <motion.i layoutId="x3-on" aria-hidden="true" />}
            <span>{f}</span>
          </button>
        ))}
      </div>
      <div className="x3-grid">
        <AnimatePresence mode="popLayout">
          {shown.models.map((m, i) => <Card key={m.id} href={m.href} image={m.image} title={m.title} note={m.note} index={i} />)}
        </AnimatePresence>
      </div>
      {shown.molecules.length > 0 && <h2 className="x3-h">Molecules <small>{shown.molecules.length}</small></h2>}
      <div className="x3-grid x3-mols">
        <AnimatePresence mode="popLayout">
          {shown.molecules.map((m, i) => <Card key={m.id} small href={`#/tools/visualise/molecule/${m.id}`} image={SITE(`kit/visuals/molecules/${m.id}-960.webp`)} title={m.name} note={m.formula} index={i} />)}
        </AnimatePresence>
      </div>
      {!shown.models.length && !shown.molecules.length && <p className="x3-none">Nothing matches that yet.</p>}
    </LayoutGroup>
  );
}

let root: Root | null = null, host: Element | null = null;
export function mountExplore(el: Element, molecules: readonly Molecule[]) {
  if (host !== el) { root?.unmount(); root = createRoot(el); host = el; }
  root!.render(<Explore molecules={molecules} />);
}
