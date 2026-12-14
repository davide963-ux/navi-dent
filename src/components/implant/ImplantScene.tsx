"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, type MutableRefObject } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { abutmentGeometry, boneGeometry, boneTexture, crownGeometry, fixtureParts, gumGeometry, screwParts } from "./geometry";

/** Part order matches the labels: crown, screw, abutment, fixture, jawbone, gum. */
export const PART_COUNT = 6;

const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

/** How far apart the parts are (0 = assembled, 1 = fully exploded) for a scroll progress p. */
export function explodeAmount(p: number) {
  return smooth(0.06, 0.34, p) * (1 - smooth(0.84, 0.98, p));
}

const EXPLODE_Y = [17.5, 11.5, 3.8, 0, 0, 0.6];
const STAGGER = [0, 0.08, 0.16, 0, 0, 0.1];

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

function Implant({ progress, active, still }: RigProps) {
  const group = useRef<THREE.Group>(null);
  const parts = useRef<(THREE.Group | null)[]>([]);
  const smoothed = useRef(still ? 0.5 : 0);
  const { camera, size } = useThree();

  const m = useMemo(() => {
    const titanium = new THREE.MeshPhysicalMaterial({ color: "#b8bec5", metalness: 1, roughness: 0.3, clearcoat: 0.2 });
    const abutment = new THREE.MeshPhysicalMaterial({ color: "#cfd4d9", metalness: 1, roughness: 0.2, side: THREE.DoubleSide });
    const screw = new THREE.MeshPhysicalMaterial({ color: "#9ea5ad", metalness: 1, roughness: 0.34 });
    const socket = new THREE.MeshStandardMaterial({ color: "#3a4146", metalness: 0.6, roughness: 0.6, side: THREE.BackSide });
    const crown = new THREE.MeshPhysicalMaterial({ color: "#f4efe4", roughness: 0.28, clearcoat: 0.8, clearcoatRoughness: 0.18, sheen: 0.4, sheenColor: new THREE.Color("#fff6e8") });
    const boneCut = new THREE.MeshStandardMaterial({ map: boneTexture(), roughness: 0.92 });
    const boneSide = new THREE.MeshStandardMaterial({ color: "#e3c999", roughness: 0.85 });
    const gum = new THREE.MeshPhysicalMaterial({ color: "#e0848b", roughness: 0.5, clearcoat: 0.35, clearcoatRoughness: 0.4 });
    const gumCut = new THREE.MeshPhysicalMaterial({ color: "#ec9ea3", roughness: 0.6 });
    return { titanium, abutment, screw, socket, crown, boneCut, boneSide, gum, gumCut };
  }, []);

  const g = useMemo(() => {
    const fixture = fixtureParts();
    return {
      fixture: fixture.metal,
      socket: fixture.socket,
      abutment: abutmentGeometry(),
      screw: screwParts(),
      crown: crownGeometry(),
      bone: boneGeometry(),
      gum: gumGeometry(),
    };
  }, []);

  // Materials per part, so the active one can glow.
  const highlightable = useMemo(() => [[m.crown], [m.screw], [m.abutment], [m.titanium], [m.boneCut, m.boneSide], [m.gum, m.gumCut]], [m]);

  useEffect(
    () => () => {
      Object.values(m).forEach((mat) => mat.dispose());
      [g.fixture, g.screw].flat().forEach((geo) => geo.dispose());
      [g.socket, g.abutment, g.crown, g.bone, g.gum].forEach((geo) => geo.dispose());
    },
    [m, g],
  );

  const accent = useMemo(() => new THREE.Color("#3fa7b0"), []);

  useFrame((state, delta) => {
    const target = still ? 0.5 : progress.current;
    smoothed.current = THREE.MathUtils.damp(smoothed.current, target, 6, delta);
    const p = smoothed.current;
    const e = still ? 1 : explodeAmount(p);

    parts.current.forEach((part, i) => {
      if (!part) return;
      const local = Math.min(1, Math.max(0, (e - STAGGER[i]) / (1 - STAGGER[i])));
      const eased = local * local * (3 - 2 * local);
      part.position.y = EXPLODE_Y[i] * eased;
    });

    if (group.current) {
      const idle = still ? 0 : Math.sin(state.clock.elapsedTime * 0.45) * 0.04;
      group.current.rotation.y = -0.42 + 0.62 * p + idle;
    }

    // Frame the model: taller when exploded; pull back further on narrow screens.
    const aspect = size.width / size.height;
    const height = 21 + 19 * e;
    const fit = (height / 2 / Math.tan(THREE.MathUtils.degToRad(14))) * (aspect < 0.8 ? 1.35 : 1.08);
    const cy = 6.8 + 9.2 * e;
    camera.position.set(0, cy + 6, fit);
    camera.lookAt(0, cy, 0);

    highlightable.forEach((mats, i) => {
      const on = i === active ? 0.22 : 0;
      mats.forEach((mat) => {
        mat.emissive.copy(accent);
        mat.emissiveIntensity = THREE.MathUtils.damp(mat.emissiveIntensity, on, 8, delta);
      });
    });
  });

  const setRef = (i: number) => (el: THREE.Group | null) => {
    parts.current[i] = el;
  };

  return (
    <group ref={group}>
      {/* 0 crown — sits on the abutment shoulder */}
      <group ref={setRef(0)}>
        <mesh geometry={g.crown} material={m.crown} position={[0, 13.45, 0]} castShadow />
      </group>
      {/* 1 abutment screw — inside the abutment, into the fixture */}
      <group ref={setRef(1)}>
        {g.screw.map((geo, k) => (
          <mesh key={k} geometry={geo} material={m.screw} position={[0, 10.2, 0]} />
        ))}
      </group>
      {/* 2 abutment */}
      <group ref={setRef(2)}>
        <mesh geometry={g.abutment} material={m.abutment} position={[0, 10.05, 0]} />
      </group>
      {/* 3 fixture */}
      <group ref={setRef(3)}>
        {g.fixture.map((geo, k) => (
          <mesh key={k} geometry={geo} material={m.titanium} />
        ))}
        <mesh geometry={g.socket} material={m.socket} />
      </group>
      {/* 4 jawbone half-section */}
      <group ref={setRef(4)}>
        <mesh geometry={g.bone} material={[m.boneCut, m.boneSide]} />
      </group>
      {/* 5 gum */}
      <group ref={setRef(5)}>
        <mesh geometry={g.gum} material={[m.gumCut, m.gum]} />
      </group>
    </group>
  );
}

interface SceneProps extends RigProps {
  label: string;
}

export default function ImplantScene({ progress, active, still, label }: SceneProps) {
  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ fov: 28, near: 1, far: 400, position: [0, 14, 60] }}
      gl={{ antialias: true, alpha: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.05 }}
      aria-label={label}
      role="img"
    >
      <Environment />
      <ambientLight intensity={0.35} />
      <directionalLight position={[8, 20, 14]} intensity={1.6} />
      <directionalLight position={[-12, 6, -8]} intensity={0.5} color="#bfe3e6" />
      <Implant progress={progress} active={active} still={still} />
    </Canvas>
  );
}
