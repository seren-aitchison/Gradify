import { Html, OrbitControls } from "@react-three/drei";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { useReducedMotionPref } from "../lib/motion";
import Canvas3D, { FitNarrow } from "./Canvas3D";

interface Atom { el: string; x: number; y: number; z: number; q: number }
interface Molecule { id: string; name: string; formula: string; mass: number; atoms: Atom[]; bonds: { a: number; b: number; order: number }[]; groups: { name: string }[] }
type View = "ball" | "space" | "charge";

const STYLE: Record<string, { colour: string; radius: number; name: string }> = {
  H: { colour: "#f4f4f4", radius: 1.2, name: "Hydrogen" }, C: { colour: "#4a4d55", radius: 1.7, name: "Carbon" }, N: { colour: "#4666ff", radius: 1.55, name: "Nitrogen" },
  O: { colour: "#ff3b30", radius: 1.52, name: "Oxygen" }, S: { colour: "#ffd21f", radius: 1.8, name: "Sulfur" }, Cl: { colour: "#3ddc4b", radius: 1.75, name: "Chlorine" },
  P: { colour: "#ff8c1a", radius: 1.8, name: "Phosphorus" }, F: { colour: "#90e050", radius: 1.47, name: "Fluorine" },
};
const look = (el: string) => STYLE[el] ?? { colour: "#c58cff", radius: 1.6, name: el };
// δ− red through neutral white to δ+ blue
const chargeColour = (q: number) => new THREE.Color("#f2f2f2").lerp(new THREE.Color(q < 0 ? "#ff3b30" : "#3a6bff"), Math.min(1, Math.abs(q) / 0.4));

function Bond({ from, to, order }: { from: THREE.Vector3; to: THREE.Vector3; order: number }) {
  const { middle, turn, length, side } = useMemo(() => {
    const dir = to.clone().sub(from), length = dir.length();
    dir.normalize();
    const turn = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
    const side = new THREE.Vector3().crossVectors(dir, Math.abs(dir.z) > 0.9 ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(0, 0, 1)).normalize();
    return { middle: from.clone().add(to).multiplyScalar(0.5), turn, length, side };
  }, [from, to]);
  const offsets = order === 3 ? [-1, 0, 1] : order > 1 ? [-0.6, 0.6] : [0];
  return (
    <>
      {offsets.map((o) => (
        <mesh key={o} position={middle.clone().addScaledVector(side, o * 0.16)} quaternion={turn}>
          <cylinderGeometry args={[order > 1 ? 0.07 : 0.11, order > 1 ? 0.07 : 0.11, length, 16]} />
          <meshStandardMaterial color="#b9bcc8" metalness={0.35} roughness={0.35} />
        </mesh>
      ))}
    </>
  );
}

function Model({ m, view, picked, onPick }: { m: Molecule; view: View; picked: number | null; onPick: (i: number) => void }) {
  const group = useRef<THREE.Group>(null);
  const at = useMemo(() => {
    const p = m.atoms.map((a) => new THREE.Vector3(a.x, a.y, a.z));
    const centre = new THREE.Box3().setFromPoints(p).getCenter(new THREE.Vector3());
    p.forEach((v) => v.sub(centre));
    return p;
  }, [m]);
  const size = Math.max(3, ...at.map((v) => v.length()));
  return (
    <group ref={group} scale={5 / (size + 1)}>
      {m.atoms.map((a, i) => (
        <mesh key={i} position={at[i]} onClick={(e) => { e.stopPropagation(); onPick(i); }}>
          <sphereGeometry args={[view === "space" ? look(a.el).radius : look(a.el).radius * 0.28, 48, 48]} />
          <meshPhysicalMaterial color={view === "charge" ? chargeColour(a.q) : look(a.el).colour} roughness={0.22} clearcoat={0.8} clearcoatRoughness={0.25} emissive="#ffffff" emissiveIntensity={picked === i ? 0.25 : 0} />
          {picked === i && <Html center zIndexRange={[10, 0]}><span className="glass whitespace-nowrap px-2 py-1 text-xs">{look(a.el).name} · charge {a.q > 0 ? "+" : ""}{a.q.toFixed(2)}</span></Html>}
        </mesh>
      ))}
      {view !== "space" && m.bonds.map((b, i) => <Bond key={i} from={at[b.a]!} to={at[b.b]!} order={b.order} />)}
    </group>
  );
}

export default function Molecules() {
  const [all, setAll] = useState<Molecule[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [id, setId] = useState("caffeine");
  const [view, setView] = useState<View>("ball");
  const [picked, setPicked] = useState<number | null>(null);
  const [query, setQuery] = useState("");
  const still = useReducedMotionPref();
  useEffect(() => {
    const wanted = location.hash.slice(1);
    if (wanted) setId(wanted);
    // the same checked structures the study app's viewer uses
    fetch("/kit/visuals/molecules/index.json").then((r) => { if (!r.ok) throw new Error(); return r.json(); }).then((d) => setAll(d.molecules), () => setFailed(true));
  }, []);
  if (!all) return <p role="status" className="grid h-full place-items-center text-white/70">{failed ? "The molecules didn't load. Check your connection and reload." : "Building molecules…"}</p>;
  const m = all.find((x) => x.id === id) ?? all[0]!;
  const choose = (next: string) => { setId(next); setPicked(null); history.replaceState(null, "", `#${next}`); };
  const shown = all.filter((x) => `${x.name} ${x.formula}`.toLowerCase().includes(query.trim().toLowerCase()));
  const groups = [...new Set(m.groups.map((g) => g.name))];
  return (
    <>
      <Canvas3D label={`${m.name}, ${m.formula}, ${m.atoms.length} atoms, shown in 3D`} camera={{ position: [0, 0, 14], fov: 45 }} onPointerMissed={() => setPicked(null)}>
        <FitNarrow />
        <ambientLight intensity={0.55} />
        <directionalLight position={[6, 8, 10]} intensity={2.2} />
        <pointLight position={[-10, -4, -6]} intensity={180} color="#6a5cff" />
        <pointLight position={[10, -6, 2]} intensity={90} color="#ff5ab0" />
        <Model key={m.id} m={m} view={view} picked={picked} onPick={setPicked} />
        <OrbitControls enablePan={false} autoRotate={!still && picked === null} autoRotateSpeed={1.4} minDistance={6} maxDistance={30} />
      </Canvas3D>
      <AnimatePresence mode="wait">
        <motion.div key={m.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} className="pointer-events-none absolute left-4 top-18 z-10">
          <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">{m.name}</h1>
          <p className="text-white/65">{m.formula} · {m.mass.toFixed(2)} g/mol · {m.atoms.length} atoms</p>
          {groups.length > 0 && <p className="text-sm text-white/45">{groups.join(" · ")}</p>}
        </motion.div>
      </AnimatePresence>
      <aside className="glass absolute inset-x-2 bottom-2 z-20 p-3 sm:left-1/2 sm:w-[42rem] sm:max-w-[calc(100%-1rem)] sm:-translate-x-1/2" aria-label="Choose a molecule and a view">
        <div className="mb-2 flex flex-wrap items-center gap-2">
          <div role="group" aria-label="View" className="flex gap-1">
            {([["ball", "Ball and stick"], ["space", "Space filling"], ["charge", "Charge"]] as const).map(([v, label]) => (
              <button key={v} type="button" aria-pressed={view === v} onClick={() => setView(v)} className="rounded-xl px-3 py-1.5 text-sm text-white/70 aria-pressed:bg-white aria-pressed:text-black">{label}</button>
            ))}
          </div>
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Find a molecule" aria-label="Find a molecule" className="min-w-40 flex-1 rounded-xl border border-white/15 bg-black/40 px-3 py-1.5 text-sm" />
        </div>
        <div className="flex gap-1.5 overflow-x-auto pb-1">
          {shown.map((x) => (
            <button key={x.id} type="button" aria-pressed={x.id === m.id} onClick={() => choose(x.id)} className="shrink-0 rounded-xl border border-white/12 px-3 py-1.5 text-sm aria-pressed:border-white aria-pressed:bg-white/15">{x.name}</button>
          ))}
          {!shown.length && <p className="text-sm text-white/60">No molecule matches “{query}”.</p>}
        </div>
      </aside>
    </>
  );
}
