"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, type MutableRefObject } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { modelHooks, type ModelDef, type ModelKey } from "./models";

const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

/** How far apart the parts are (0 = assembled, 1 = fully exploded) for a scroll progress p. */
export function explodeAmount(p: number) {
  return smooth(0.06, 0.34, p) * (1 - smooth(0.84, 0.98, p));
}

function Environment() {
  const { gl, scene } = useThree();
  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = env;
    return () => {
      scene.environment = null;
      env.dispose();
      pmrem.dispose();
    };
  }, [gl, scene]);
  return null;
}

interface RigProps {
  progress: MutableRefObject<number>;
  active: number;
  still: boolean;
}

const ACCENT = new THREE.Color("#3fa7b0");
const FOV = 28;

/** Animates any ModelDef: staggered explode, rotation, camera framing and part highlight. */
function Rig({ def, progress, active, still }: RigProps & { def: ModelDef }) {
  const group = useRef<THREE.Group>(null);
  const parts = useRef<(THREE.Group | null)[]>([]);
  const smoothed = useRef(still ? 0.5 : progress.current);
  const { camera, size } = useThree();
  const tmp = useMemo(() => new THREE.Vector3(), []);

  useFrame((state, delta) => {
    smoothed.current = THREE.MathUtils.damp(smoothed.current, still ? 0.5 : progress.current, 6, delta);
    const p = smoothed.current;
    const e = still ? 1 : explodeAmount(p);

    def.parts.forEach((part, i) => {
      const el = parts.current[i];
      if (!el) return;
      const local = Math.min(1, Math.max(0, (e - part.stagger) / (1 - part.stagger)));
      const eased = local * local * (3 - 2 * local);
      el.position.set(part.explode[0] * eased, part.explode[1] * eased, part.explode[2] * eased);
    });

    if (group.current) {
      const idle = still ? 0 : Math.sin(state.clock.elapsedTime * 0.45) * 0.04;
      group.current.rotation.y = def.rotation.base + def.rotation.span * p + idle;
    }

    // Fit both height and width of the model in view.
    const { width, height, cy, elevation } = def.frame;
    const h = THREE.MathUtils.lerp(height[0], height[1], e);
    const y = THREE.MathUtils.lerp(cy[0], cy[1], e);
    const aspect = size.width / Math.max(1, size.height);
    const vHalf = THREE.MathUtils.degToRad(FOV / 2);
    const hHalf = Math.atan(Math.tan(vHalf) * aspect);
    const dist = Math.max(h / 2 / Math.tan(vHalf), width / 2 / Math.tan(hHalf)) * 1.1;
    camera.position.copy(tmp.set(0, y + dist * elevation, dist));
    camera.lookAt(0, y, 0);

    def.parts.forEach((part, i) => {
      const on = i === active ? 0.22 : 0;
      part.materials.forEach((mat) => {
        mat.emissive.copy(ACCENT);
        mat.emissiveIntensity = THREE.MathUtils.damp(mat.emissiveIntensity, on, 8, delta);
      });
    });
  });

  return (
    <group ref={group}>
      {def.parts.map((part, i) => (
        <group
          key={i}
          ref={(el) => {
            parts.current[i] = el;
          }}
        >
          {part.node}
        </group>
      ))}
    </group>
  );
}

/** One component per model so each model's hooks run unconditionally. */
function makeModel(key: ModelKey) {
  const useModel = modelHooks[key];
  function Model(props: RigProps) {
    return <Rig def={useModel()} {...props} />;
  }
  Model.displayName = `Teardown(${key})`;
  return Model;
}
const MODELS: Record<ModelKey, (p: RigProps) => React.JSX.Element> = {
  implant: makeModel("implant"),
  veneers: makeModel("veneers"),
  bridge: makeModel("bridge"),
  "all-on-4": makeModel("all-on-4"),
};

interface SceneProps extends RigProps {
  model: ModelKey;
  label: string;
}

export default function TeardownScene({ model, progress, active, still, label }: SceneProps) {
  const Model = MODELS[model];
  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ fov: FOV, near: 1, far: 500, position: [0, 14, 60] }}
      gl={{ antialias: true, alpha: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.05 }}
      aria-label={label}
      role="img"
    >
      <Environment />
      <ambientLight intensity={0.35} />
      <directionalLight position={[8, 20, 14]} intensity={1.6} />
      <directionalLight position={[-12, 6, -8]} intensity={0.5} color="#bfe3e6" />
      <Model key={model} progress={progress} active={active} still={still} />
    </Canvas>
  );
}
