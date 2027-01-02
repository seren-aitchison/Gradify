import { CameraControls, Html, Line, Stars } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import type { Course, Universe } from "../lib/universe";

interface Props { data: Universe; course: Course | null; unit: string | null; still: boolean; onCourse: (c: Course) => void; onUnit: (id: string) => void }

/** Every lesson in Gradify as one point of light around its course: one draw call for all of them. */
function Dust({ data, dim }: { data: Universe; dim: boolean }) {
  const geometry = useMemo(() => {
    const position: number[] = [], colour: number[] = [], c = new THREE.Color();
    for (const course of data.courses) {
      c.set(data.fields[course.field]!.colour);
      let n = 0;
      for (const unit of course.units) for (let i = 0; i < unit.lessons.length; i++, n++) {
        const a = n * 2.399963, r = 1.2 + Math.sqrt(n) * 0.16;
        position.push(course.p[0] + r * Math.cos(a), course.p[1] + Math.sin(n * 12.9898) * 0.45, course.p[2] + r * Math.sin(a));
        colour.push(c.r, c.g, c.b);
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(position, 3));
    g.setAttribute("color", new THREE.Float32BufferAttribute(colour, 3));
    return g;
  }, [data]);
  return (
    <points geometry={geometry}>
      <pointsMaterial size={0.11} vertexColors transparent opacity={dim ? 0.18 : 0.75} depthWrite={false} blending={THREE.AdditiveBlending} />
    </points>
  );
}

const coreShader = {
  vertex: `varying vec3 vN; varying vec3 vV;
    void main() { vec4 mv = modelViewMatrix * vec4(position, 1.0); vN = normalize(normalMatrix * normal); vV = -mv.xyz; gl_Position = projectionMatrix * mv; }`,
  // bright at the centre, falling away to a halo at the rim
  fragment: `uniform vec3 uColour; uniform float uGlow; varying vec3 vN; varying vec3 vV;
    void main() { float f = max(dot(normalize(vN), normalize(vV)), 0.0); gl_FragColor = vec4(mix(uColour, vec3(1.0), pow(f, 6.0) * 0.7), pow(f, 1.6) * uGlow); }`,
};

function System({ course, colour, active, faded, unit, still, onCourse, onUnit }: { course: Course; colour: string; active: boolean; faded: boolean; unit: string | null; still: boolean; onCourse: Props["onCourse"]; onUnit: Props["onUnit"] }) {
  const orbit = useRef<THREE.Group>(null);
  const [hover, setHover] = useState(false);
  const uniforms = useMemo(() => ({ uColour: { value: new THREE.Color(colour) }, uGlow: { value: 1 } }), [colour]);
  const core = useRef<THREE.ShaderMaterial>(null);
  // thirty names don't fit a phone: the list below the map carries them there
  const narrow = useThree((s) => s.size.width < 640);
  useEffect(() => { if (core.current) core.current.uniforms.uGlow!.value = faded ? 0.22 : 1; }, [faded]);
  // the chosen course holds still, so its units can be read and clicked
  useFrame((_, dt) => { if (orbit.current && !still && !active) orbit.current.rotation.y += dt * 0.08; });
  useEffect(() => { document.body.style.cursor = hover ? "pointer" : ""; return () => { document.body.style.cursor = ""; }; }, [hover]);
  return (
    <group position={course.p}>
      <mesh scale={hover || active ? 1.35 : 1} onClick={(e) => { e.stopPropagation(); onCourse(course); }} onPointerOver={(e) => { e.stopPropagation(); setHover(true); }} onPointerOut={() => setHover(false)}>
        <sphereGeometry args={[1.05, 32, 32]} />
        <shaderMaterial ref={core} uniforms={uniforms} vertexShader={coreShader.vertex} fragmentShader={coreShader.fragment} transparent depthWrite={false} />
      </mesh>
      {/* kept mounted and only hidden: removing it while the camera moves upsets React */}
      <Html position={[0, -1.7, 0]} center zIndexRange={[10, 0]} style={{ pointerEvents: "none" }}>
        <span aria-hidden="true" className={`whitespace-nowrap text-[11px] font-semibold text-white/85 [text-shadow:0_1px_8px_#000] ${faded || (narrow && !active) ? "invisible" : ""}`}>{course.name}</span>
      </Html>
      <group ref={orbit}>
        {active && course.units.map((u, i) => (
          <group key={u.id}>
            <Line points={[[0, 0, 0], u.p]} color={colour} transparent opacity={u.id === unit ? 0.9 : 0.22} lineWidth={u.id === unit ? 2 : 1} />
            <mesh position={u.p} onClick={(e) => { e.stopPropagation(); onUnit(u.id); }}>
              <icosahedronGeometry args={[u.id === unit ? 0.34 : 0.22, 1]} />
              <meshBasicMaterial color={u.id === unit ? "#ffffff" : colour} wireframe={u.id !== unit} />
            </mesh>
            <Html position={u.p} center zIndexRange={[20, 0]}>
              <button type="button" onClick={() => onUnit(u.id)} aria-label={`Unit ${i + 1}: ${u.title}`} className="h-5 min-w-5 -translate-y-4 rounded-full bg-black/60 px-1.5 text-[10px] text-white/90">{i + 1}</button>
            </Html>
          </group>
        ))}
      </group>
    </group>
  );
}

export default function Galaxy({ data, course, unit, still, onCourse, onUnit }: Props) {
  const camera = useRef<CameraControls>(null);
  const narrow = useThree((s) => s.size.width < 640);
  useEffect(() => {
    const c = camera.current;
    if (!c) return;
    if (!course) { void c.setLookAt(narrow ? 0 : 9, narrow ? 95 : 60, narrow ? 120 : 76, narrow ? 0 : 9, 0, 0, !still); return; }
    const [x, y, z] = course.p;
    const d = narrow ? 24 : 15;
    // on a phone the panel covers the lower half, so the system sits above the middle; on a desk, left of it
    const ty = narrow ? y - 5 : y, tx = narrow ? x : x + 3;
    void c.setLookAt(tx, ty + d * 0.65, z + d, tx, ty, z, !still);
  }, [course, narrow, still]);
  return (
    <>
      <color attach="background" args={["#05060f"]} />
      <Stars radius={260} depth={60} count={2500} factor={6} saturation={0} fade speed={still ? 0 : 0.6} />
      <Dust data={data} dim={!!course} />
      {data.courses.map((c) => (
        <System key={c.slug} course={c} colour={data.fields[c.field]!.colour} active={course?.slug === c.slug} faded={!!course && course.slug !== c.slug} unit={unit} still={still} onCourse={onCourse} onUnit={onUnit} />
      ))}
      <CameraControls ref={camera} makeDefault minDistance={6} maxDistance={220} smoothTime={0.55} />
    </>
  );
}
