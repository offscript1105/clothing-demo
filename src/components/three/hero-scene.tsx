import { Environment, Float, Lightformer, useGLTF } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Component, Suspense, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import * as THREE from "three";
import hoodieModel from "@/assets/models/hoodie.glb.asset.json";

const SPIN_SPEED = 0.28; // radians per second
const POINTER_TURN = 0.55;
const POINTER_TILT = 0.16;
const MODEL_SCALE = 1.7; // undoes the model's compact storage scale

/** Pointer position from -1 to 1, shared by everything that reacts to the mouse. */
const pointer = { x: 0, y: 0 };

const CORDS = [
  [
    [-0.085, 0.67, 0.262],
    [-0.09, 0.6, 0.262],
    [-0.095, 0.545, 0.262],
    [-0.1, 0.489, 0.268],
    [-0.105, 0.431, 0.272],
    [-0.11, 0.374, 0.275],
  ],
  [
    [0.085, 0.67, 0.262],
    [0.091, 0.594, 0.26],
    [0.0965, 0.529, 0.263],
    [0.102, 0.463, 0.271],
    [0.108, 0.397, 0.277],
    [0.114, 0.331, 0.277],
  ],
] as const;

/** Draws lettering to a mask so the print can be real metallic gold. */
function usePrint(lines: string[], width: number, height: number, size: number) {
  const texture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const t = new THREE.CanvasTexture(canvas);
    t.flipY = false;
    t.anisotropy = 8;
    return t;
  }, [width, height]);
  useEffect(() => {
    let live = true;
    const draw = () => {
      if (!live) return;
      const ctx = (texture.image as HTMLCanvasElement).getContext("2d");
      if (!ctx) return;
      ctx.fillStyle = "#000";
      ctx.fillRect(0, 0, width, height);
      ctx.fillStyle = "#fff";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = `600 ${size}px "Playfair Display", Georgia, serif`;
      const step = size * 0.98;
      lines.forEach((line, i) =>
        ctx.fillText(
          line,
          width / 2,
          height / 2 + (i - (lines.length - 1) / 2) * step,
          width * 0.98,
        ),
      );
      texture.needsUpdate = true;
    };
    document.fonts.load(`600 ${size}px "Playfair Display"`).then(draw, draw);
    return () => {
      live = false;
    };
  }, [texture, lines, width, height, size]);
  useEffect(() => () => texture.dispose(), [texture]);
  return texture;
}

const FRONT = ["VELVET", "THREADS"];
const BACK = ["WEAR", "THE", "FUTURE"];

function Hoodie({ onReady }: { onReady: () => void }) {
  const { nodes } = useGLTF(hoodieModel.url);
  const spin = useRef<THREE.Group>(null);
  const lean = useRef<THREE.Group>(null);
  const frames = useRef(0);
  const width = useThree((s) => s.viewport.width);
  const height = useThree((s) => s.viewport.height);
  const front = usePrint(FRONT, 1024, 666, 220);
  const back = usePrint(BACK, 1024, 930, 270);
  const geometry = (name: string) => {
    const node = nodes[name];
    return node instanceof THREE.Mesh ? (node.geometry as THREE.BufferGeometry) : null;
  };
  const body = geometry("Hoodie");
  const frontPrint = geometry("FrontPrint");
  const backPrint = geometry("BackPrint");
  const cords = useMemo(
    () =>
      CORDS.map(
        (points) =>
          new THREE.TubeGeometry(
            new THREE.CatmullRomCurve3(points.map(([x, y, z]) => new THREE.Vector3(x, y, z))),
            48,
            0.0095,
            10,
          ),
      ),
    [],
  );
  useEffect(() => () => cords.forEach((c) => c.dispose()), [cords]);

  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    if (spin.current) spin.current.rotation.y += delta * SPIN_SPEED;
    if (lean.current) {
      lean.current.rotation.y = THREE.MathUtils.damp(
        lean.current.rotation.y,
        pointer.x * POINTER_TURN,
        3,
        delta,
      );
      lean.current.rotation.x = THREE.MathUtils.damp(
        lean.current.rotation.x,
        -pointer.y * POINTER_TILT,
        3,
        delta,
      );
    }
    frames.current += 1;
    if (frames.current === 2) onReady();
  });

  const wide = width > height;
  const scale = wide ? Math.min(1.42, width / 5.1) : Math.min(1.1, width / 2.35);
  if (!body || !frontPrint || !backPrint) return null;
  return (
    <group
      position={wide ? [width * 0.225, -0.42 * scale + 0.1, 0] : [0, height * 0.13, 0]}
      scale={scale}
    >
      <Float speed={1.1} rotationIntensity={0.12} floatIntensity={0.35}>
        <group ref={lean}>
          <group ref={spin} rotation-y={-0.75}>
            <mesh geometry={body} scale={MODEL_SCALE} castShadow receiveShadow>
              <meshPhysicalMaterial
                vertexColors
                color="#15110d"
                roughness={0.85}
                specularIntensity={0.45}
                sheen={1}
                sheenRoughness={0.38}
                sheenColor="#a67c2c"
                envMapIntensity={0.3}
              />
            </mesh>
            {[
              [frontPrint, front],
              [backPrint, back],
            ].map(([g, map], i) => (
              <mesh key={i} geometry={g as THREE.BufferGeometry} scale={MODEL_SCALE} receiveShadow>
                <meshStandardMaterial
                  alphaMap={map as THREE.Texture}
                  transparent
                  depthWrite={false}
                  color="#e2b93f"
                  metalness={0.9}
                  roughness={0.32}
                  envMapIntensity={2.4}
                  polygonOffset
                  polygonOffsetFactor={-1}
                />
              </mesh>
            ))}
            {cords.map((g, i) => {
              const end = CORDS[i]?.at(-1) ?? [0, 0, 0];
              return (
                <group key={i}>
                  <mesh geometry={g} castShadow>
                    <meshStandardMaterial color="#e9dcc0" roughness={0.7} />
                  </mesh>
                  <mesh position={[end[0], end[1] - 0.025, end[2]]} castShadow>
                    <cylinderGeometry args={[0.014, 0.012, 0.07, 16]} />
                    <meshStandardMaterial color="#d4af37" metalness={1} roughness={0.2} />
                  </mesh>
                </group>
              );
            })}
          </group>
        </group>
      </Float>
    </group>
  );
}

/** x and y are fractions of the visible area, so the shapes frame the scene on any screen. */
const SHAPES = [
  { kind: "torus", x: 0.43, y: 0.33, z: -1.6, size: 0.42 },
  { kind: "torus", x: 0.02, y: 0.36, z: -2.6, size: 0.3 },
  { kind: "torus", x: -0.14, y: 0.3, z: 0.5, size: 0.17 },
  { kind: "sphere", x: 0.44, y: -0.3, z: 0.6, size: 0.17 },
  { kind: "sphere", x: 0.09, y: 0.16, z: -1.2, size: 0.1 },
  { kind: "sphere", x: 0.36, y: 0.43, z: 0.4, size: 0.06 },
  { kind: "sphere", x: -0.32, y: 0.4, z: -2.4, size: 0.2 },
  { kind: "sphere", x: 0.3, y: -0.42, z: -1.8, size: 0.13 },
] as const;

function GoldShapes() {
  const group = useRef<THREE.Group>(null);
  const { width, height } = useThree((s) => s.viewport);
  const wide = width > height;
  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    group.current?.children.forEach((child, i) => {
      const depth = (SHAPES[i]?.z ?? 0) + 3.4;
      child.position.x = THREE.MathUtils.damp(
        child.position.x,
        -pointer.x * depth * 0.1,
        2.5,
        delta,
      );
      child.position.y = THREE.MathUtils.damp(
        child.position.y,
        -pointer.y * depth * 0.07,
        2.5,
        delta,
      );
    });
  });
  return (
    <group ref={group}>
      {SHAPES.map((s, i) => {
        const spread = (8 - s.z) / 8;
        const x = (wide ? s.x : (s.x - 0.22) * 1.7) * width * spread;
        return (
          <group key={i}>
            <Float
              position={[x, s.y * height * spread, s.z]}
              speed={1.4 + (i % 3) * 0.4}
              rotationIntensity={1.6}
              floatIntensity={0.9}
            >
              <mesh rotation={[0.7 + i, 0.5 * i, 0]} scale={wide ? 1 : 0.62}>
                {s.kind === "torus" ? (
                  <torusGeometry args={[s.size, s.size * 0.3, 32, 80]} />
                ) : (
                  <sphereGeometry args={[s.size, 40, 40]} />
                )}
                <meshStandardMaterial
                  color="#d4af37"
                  metalness={1}
                  roughness={0.16}
                  envMapIntensity={1.5}
                />
              </mesh>
            </Float>
          </group>
        );
      })}
    </group>
  );
}

class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  override state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  override render() {
    return this.state.failed ? null : this.props.children;
  }
}

export default function HeroScene() {
  const wrap = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setVisible(!!entry?.isIntersecting));
    io.observe(el);
    const onMove = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  // Visitors who prefer reduced motion get a still picture of the hoodie.
  const [still] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  return (
    <div
      ref={wrap}
      data-scene-ready={ready || undefined}
      className="size-full transition-opacity duration-1000"
      style={{ opacity: ready ? 1 : 0 }}
    >
      <SceneBoundary>
        <Canvas
          shadows="percentage"
          dpr={[1, 1.5]}
          camera={{ position: [0, 0, 8], fov: 32, near: 1, far: 30 }}
          frameloop={!visible || (still && ready) ? "demand" : "always"}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        >
          <directionalLight
            position={[-3.5, 4.5, 5]}
            intensity={6}
            color="#fff1dc"
            castShadow
            shadow-mapSize={[1024, 1024]}
            shadow-normalBias={0.03}
            shadow-bias={-0.0004}
          >
            <orthographicCamera attach="shadow-camera" args={[-3, 5, 3.2, -3.2, 1, 16]} />
          </directionalLight>
          <directionalLight position={[5, 2, -4]} intensity={4.5} color="#e8b94a" />
          <directionalLight position={[-5, 1, -3]} intensity={2.2} color="#d4af37" />
          <Environment resolution={256} frames={1}>
            <color attach="background" args={["#4a3716"]} />
            <Lightformer
              form="rect"
              intensity={2.4}
              color="#fff3df"
              position={[-3, 4, 4]}
              scale={[5, 3, 1]}
            />
            <Lightformer
              form="rect"
              intensity={3.2}
              color="#ffcf6b"
              position={[6, 1, 0]}
              rotation-y={-Math.PI / 2}
              scale={[6, 1.2, 1]}
            />
            <Lightformer
              form="rect"
              intensity={1.6}
              color="#fff8ec"
              position={[-6, 0, 0]}
              rotation-y={Math.PI / 2}
              scale={[1.2, 7, 1]}
            />
            <Lightformer
              form="ring"
              intensity={2}
              color="#ffe2a0"
              position={[0, 2, 7]}
              scale={1.6}
            />
          </Environment>
          <GoldShapes />
          <Suspense fallback={null}>
            <Hoodie onReady={() => setReady(true)} />
          </Suspense>
        </Canvas>
      </SceneBoundary>
    </div>
  );
}
