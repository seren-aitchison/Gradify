import { useFrame, useThree } from "@react-three/fiber";
import { motion } from "motion/react";
import { useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { useReducedMotionPref } from "../lib/motion";
import Canvas3D from "./Canvas3D";

// Two point sources on a ripple tank, worked out for every pixel on the graphics card. Distances are in centimetres.
const fragment = /* glsl */ `
  precision highp float;
  uniform vec2 uSize; uniform float uTime, uLambda, uGap, uPhase, uHeight, uLines;
  void main() {
    // uHeight centimetres of tank fill the screen's height
    vec2 p = (gl_FragCoord.xy - 0.5 * uSize) / uSize.y * uHeight;
    float r1 = distance(p, vec2(-0.5 * uGap, 0.0)), r2 = distance(p, vec2(0.5 * uGap, 0.0));
    float k = 6.2831853 / uLambda, w = 6.2831853 * 0.8;
    float wave = 0.5 * (sin(k * r1 - w * uTime) + sin(k * r2 - w * uTime + uPhase));
    vec3 trough = vec3(0.03, 0.05, 0.2), still = vec3(0.07, 0.1, 0.28), crest = vec3(0.35, 0.85, 1.0);
    vec3 colour = wave > 0.0 ? mix(still, crest, wave) : mix(still, trough, -wave);
    // where the two arrive exactly out of step they cancel: nodal lines
    float amplitude = abs(cos(0.5 * (k * (r1 - r2) - uPhase)));
    colour = mix(colour, vec3(1.0, 0.45, 0.6), uLines * (1.0 - smoothstep(0.03, 0.12, amplitude)));
    float dots = min(r1, r2);
    colour = mix(vec3(1.0), colour, smoothstep(0.18, 0.24, dots));
    gl_FragColor = vec4(colour, 1.0);
  }`;

interface Params { lambda: number; gap: number; phase: number; lines: boolean }

function Tank({ params, playing }: { params: Params; playing: boolean }) {
  const { size, viewport } = useThree();
  const uniforms = useMemo(() => ({ uSize: { value: new THREE.Vector2() }, uTime: { value: 0 }, uLambda: { value: 2 }, uGap: { value: 6 }, uPhase: { value: 0 }, uHeight: { value: 24 }, uLines: { value: 1 } }), []);
  const material = useRef<THREE.ShaderMaterial>(null);
  useFrame((_, dt) => {
    const u = material.current!.uniforms;
    u.uSize!.value.set(size.width * viewport.dpr, size.height * viewport.dpr);
    u.uLambda!.value = params.lambda; u.uGap!.value = params.gap; u.uPhase!.value = params.phase; u.uLines!.value = params.lines ? 1 : 0;
    if (playing) u.uTime!.value += dt;
  });
  return (
    <mesh>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial ref={material} uniforms={uniforms} fragmentShader={fragment} vertexShader="void main() { gl_Position = vec4(position, 1.0); }" />
    </mesh>
  );
}

function Slider({ label, value, unit, min, max, step, onChange }: { label: string; value: number; unit: string; min: number; max: number; step: number; onChange: (v: number) => void }) {
  return (
    <label className="mb-2 block text-sm">
      <span className="flex justify-between"><span>{label}</span><span className="tabular-nums text-white/60">{value} {unit}</span></span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} />
    </label>
  );
}

export default function Waves() {
  const still = useReducedMotionPref();
  const [lambda, setLambda] = useState(2);
  const [gap, setGap] = useState(6);
  const [degrees, setDegrees] = useState(0);
  const [lines, setLines] = useState(true);
  const [playing, setPlaying] = useState<boolean | null>(null);
  const moving = playing ?? !still;
  // in phase, sources d apart have a nodal line for every half-odd path difference smaller than d
  const nodal = useMemo(() => {
    let n = 0;
    const shift = degrees / 360;
    for (let m = -20; m <= 20; m++) if (Math.abs((m + 0.5 + shift) * lambda) < gap) n++;
    return n;
  }, [lambda, gap, degrees]);
  return (
    <>
      <Canvas3D label={`Ripples from two sources ${gap} centimetres apart, wavelength ${lambda} centimetres, making ${nodal} nodal lines`}>
        <Tank params={{ lambda, gap, phase: (degrees * Math.PI) / 180, lines }} playing={moving} />
      </Canvas3D>
      <motion.aside initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="glass absolute inset-x-2 bottom-2 z-20 p-3 sm:left-3 sm:right-auto sm:w-80" aria-label="Wave settings">
        <h1 className="mb-2 text-lg font-bold">Two-source interference</h1>
        <Slider label="Wavelength λ" value={lambda} unit="cm" min={0.8} max={5} step={0.1} onChange={setLambda} />
        <Slider label="Source separation d" value={gap} unit="cm" min={1} max={12} step={0.5} onChange={setGap} />
        <Slider label="Phase difference" value={degrees} unit="°" min={0} max={180} step={15} onChange={setDegrees} />
        <div className="mt-1 flex items-center justify-between gap-2 text-sm">
          <label className="flex items-center gap-2"><input type="checkbox" checked={lines} onChange={(e) => setLines(e.target.checked)} />Nodal lines</label>
          <button type="button" onClick={() => setPlaying(!moving)} className="rounded-xl border border-white/20 px-3 py-1.5">{moving ? "Pause" : "Play"}</button>
        </div>
        <p role="status" className="mt-2 text-sm text-white/70">{nodal} nodal {nodal === 1 ? "line" : "lines"}. Move the sources apart or shorten the wavelength and count again.</p>
      </motion.aside>
    </>
  );
}
