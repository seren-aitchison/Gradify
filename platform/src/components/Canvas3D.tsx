import { Canvas, useThree, type CanvasProps } from "@react-three/fiber";
import { Component, useEffect, useState, type ReactNode } from "react";

/** A Three.js canvas that says so plainly, instead of leaving a black hole, where WebGL isn't available. */
class Boundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? <NoWebGL /> : this.props.children; }
}

const NoWebGL = () => (
  <p role="status" className="absolute inset-0 grid place-items-center p-8 text-center text-white/70">
    This device or browser can't draw 3D. The lists and controls around it still work.
  </p>
);

const supported = () => { try { return !!document.createElement("canvas").getContext("webgl2"); } catch { return false; } };

/** Zooms out on a tall, narrow screen so the subject isn't cut off at the sides. */
export function FitNarrow() {
  const { camera, size } = useThree();
  useEffect(() => {
    camera.zoom = Math.min(1, Math.max(0.55, (size.width / size.height) * 1.15));
    camera.updateProjectionMatrix();
  }, [camera, size.width, size.height]);
  return null;
}

export default function Canvas3D({ label, ...props }: CanvasProps & { label: string }) {
  const [ok] = useState(supported);
  if (!ok) return <NoWebGL />;
  return (
    <Boundary>
      <div role="img" aria-label={label} className="absolute inset-0">
        <Canvas dpr={[1, 2]} gl={{ antialias: true, powerPreference: "high-performance" }} {...props} />
      </div>
    </Boundary>
  );
}
