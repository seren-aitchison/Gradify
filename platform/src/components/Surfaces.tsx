import { Html, OrbitControls } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { motion } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { compile, type Fn } from "../lib/expression";
import { useReducedMotionPref } from "../lib/motion";
import Canvas3D, { FitNarrow } from "./Canvas3D";

const N = 160, SPAN = 6;
const PRESETS = [
  ["Ripple", "sin(sqrt(x^2 + y^2)*2 - t*2)"], ["Saddle", "(x^2 - y^2)/9"], ["Bowl", "(x^2 + y^2)/9"],
  ["Egg box", "sin(x)cos(y)"], ["Normal curve", "3exp(-(x^2 + y^2)/3)"], ["Standing wave", "sin(2x)cos(t*2)"],
] as const;

function Surface({ fn, still }: { fn: Fn; still: boolean }) {
  const geometry = useMemo(() => {
    const g = new THREE.PlaneGeometry(SPAN * 2, SPAN * 2, N, N);
    g.rotateX(-Math.PI / 2);
    g.setAttribute("color", new THREE.BufferAttribute(new Float32Array(g.attributes.position!.count * 3), 3));
    return g;
  }, []);
  const clock = useRef(0);
  const drawn = useRef<Fn | null>(null);
  useFrame((_, dt) => {
    // still surfaces are worked out once; ones that use t keep moving
    const moving = !still && fn(1, 1, 0) !== fn(1, 1, 1.3);
    if (!moving && drawn.current === fn) return;
    if (moving) clock.current += dt;
    drawn.current = fn;
    const p = geometry.attributes.position as THREE.BufferAttribute, c = geometry.attributes.color as THREE.BufferAttribute;
    const colour = new THREE.Color();
    for (let i = 0; i < p.count; i++) {
      // the maths y axis runs away from the viewer
      const raw = fn(p.getX(i), -p.getZ(i), clock.current);
      const h = Number.isFinite(raw) ? THREE.MathUtils.clamp(raw, -SPAN, SPAN) : 0;
      p.setY(i, h);
      colour.setHSL(0.72 - THREE.MathUtils.clamp((h + 2) / 4, 0, 1) * 0.62, 0.85, 0.58);
      c.setXYZ(i, colour.r, colour.g, colour.b);
    }
    p.needsUpdate = c.needsUpdate = true;
    geometry.computeVertexNormals();
  });
  return (
    <mesh geometry={geometry}>
      <meshStandardMaterial vertexColors side={THREE.DoubleSide} roughness={0.35} metalness={0.15} />
    </mesh>
  );
}

const Axis = ({ to, name }: { to: [number, number, number]; name: string }) => (
  <>
    <mesh position={[to[0] / 2, to[1] / 2, to[2] / 2]}>
      <boxGeometry args={[Math.abs(to[0]) || 0.025, Math.abs(to[1]) || 0.025, Math.abs(to[2]) || 0.025]} />
      <meshBasicMaterial color="#8b8fb0" />
    </mesh>
    <Html position={[to[0] * 1.07, to[1] * 1.07, to[2] * 1.07]} center zIndexRange={[5, 0]}><span aria-hidden="true" className="text-sm font-semibold">{name}</span></Html>
  </>
);

export default function Surfaces() {
  const [source, setSource] = useState<string>(PRESETS[0][1]);
  const [fn, setFn] = useState<Fn>(() => compile(PRESETS[0][1]));
  const [error, setError] = useState("");
  const still = useReducedMotionPref();
  useEffect(() => {
    try { const next = compile(source); setFn(() => next); setError(""); } catch (e) { setError((e as Error).message); }
  }, [source]);
  return (
    <>
      <Canvas3D label={`A 3D surface of z = ${source}`} camera={{ position: [11, 9, 12], fov: 45 }}>
        <FitNarrow />
        <ambientLight intensity={0.7} />
        <directionalLight position={[5, 10, 6]} intensity={1.8} />
        <Surface fn={fn} still={still} />
        <gridHelper args={[SPAN * 2, 12, "#343758", "#1c1e34"]} position={[0, -SPAN / 2, 0]} />
        <Axis to={[SPAN + 0.8, 0, 0]} name="x" />
        <Axis to={[0, 0, -SPAN - 0.8]} name="y" />
        <Axis to={[0, SPAN - 1.5, 0]} name="z" />
        <OrbitControls enablePan={false} minDistance={8} maxDistance={40} />
      </Canvas3D>
      <motion.aside initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="glass absolute inset-x-2 bottom-2 z-20 p-3 sm:left-3 sm:right-auto sm:w-96" aria-label="The function to plot">
        <h1 className="mb-2 text-lg font-bold">See a function of two variables</h1>
        <label className="flex items-center gap-2 font-mono text-sm">
          z =
          <input value={source} onChange={(e) => setSource(e.target.value)} spellCheck={false} autoCapitalize="off" aria-invalid={!!error} aria-describedby="fn-help"
            className="min-w-0 flex-1 rounded-xl border border-white/15 bg-black/40 px-3 py-2 aria-invalid:border-rose-400" />
        </label>
        <p id="fn-help" role="status" className={`mt-1.5 text-xs ${error ? "text-rose-300" : "text-white/55"}`}>{error || "Use x, y and t (time), with sin, cos, sqrt, exp, ln and ^."}</p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {PRESETS.map(([name, f]) => (
            <button key={name} type="button" aria-pressed={source === f} onClick={() => setSource(f)} className="rounded-xl border border-white/12 px-3 py-1.5 text-sm aria-pressed:border-white aria-pressed:bg-white/15">{name}</button>
          ))}
        </div>
      </motion.aside>
    </>
  );
}
