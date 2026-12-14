"use client";

import { useEffect, useMemo, type ReactNode } from "react";
import * as THREE from "three";
import {
  abutmentGeometry,
  archPath,
  boneGeometry,
  boneTexture,
  crownGeometry,
  fixtureParts,
  gumBandGeometry,
  gumGeometry,
  gumSegmentGeometry,
  incisorGeometry,
  roundedProfile,
  screwParts,
  stumpGeometry,
  sweepProfile,
  threadedBody,
} from "./geometry";

export type ModelKey = "implant" | "veneers" | "bridge" | "all-on-4";

export interface PartDef {
  node: ReactNode;
  /** Materials that glow when this part is the one being described. */
  materials: THREE.MeshStandardMaterial[];
  /** Fully exploded offset of the part's group. */
  explode: [number, number, number];
  /** Delay (0–1 of the explode phase) before this part starts moving. */
  stagger: number;
}

export interface ModelDef {
  parts: PartDef[];
  /** Framing: model width, and height/centre when assembled vs exploded. */
  frame: { width: number; height: [number, number]; cy: [number, number]; elevation: number };
  rotation: { base: number; span: number };
}

/* ------------------------------------------------------------------ */
/* Materials                                                            */
/* ------------------------------------------------------------------ */

function makeMaterials() {
  return {
    titanium: new THREE.MeshPhysicalMaterial({ color: "#b8bec5", metalness: 1, roughness: 0.3, clearcoat: 0.2 }),
    titaniumLight: new THREE.MeshPhysicalMaterial({ color: "#cfd4d9", metalness: 1, roughness: 0.2, side: THREE.DoubleSide }),
    titaniumDark: new THREE.MeshPhysicalMaterial({ color: "#9ea5ad", metalness: 1, roughness: 0.34 }),
    socket: new THREE.MeshStandardMaterial({ color: "#3a4146", metalness: 0.6, roughness: 0.6, side: THREE.BackSide }),
    porcelain: new THREE.MeshPhysicalMaterial({
      color: "#f4efe4",
      roughness: 0.26,
      clearcoat: 0.8,
      clearcoatRoughness: 0.18,
      sheen: 0.4,
      sheenColor: new THREE.Color("#fff6e8"),
      side: THREE.DoubleSide,
    }),
    zirconia: new THREE.MeshPhysicalMaterial({ color: "#f1ede6", roughness: 0.32, clearcoat: 0.6, clearcoatRoughness: 0.25 }),
    dentin: new THREE.MeshPhysicalMaterial({ color: "#e8d6b0", roughness: 0.55, clearcoat: 0.15 }),
    cement: new THREE.MeshPhysicalMaterial({ color: "#f3c86b", roughness: 0.3, transparent: true, opacity: 0.55, side: THREE.DoubleSide, depthWrite: false }),
    boneCut: new THREE.MeshStandardMaterial({ map: boneTexture(), roughness: 0.92 }),
    boneSide: new THREE.MeshStandardMaterial({ color: "#e3c999", roughness: 0.85 }),
    boneGhost: new THREE.MeshPhysicalMaterial({ color: "#d6bd8f", roughness: 0.7, transparent: true, opacity: 0.28, depthWrite: false }),
    gum: new THREE.MeshPhysicalMaterial({ color: "#e0848b", roughness: 0.5, clearcoat: 0.35, clearcoatRoughness: 0.4 }),
    gumCut: new THREE.MeshPhysicalMaterial({ color: "#ec9ea3", roughness: 0.6 }),
    gumGhost: new THREE.MeshPhysicalMaterial({ color: "#d9707a", roughness: 0.5, transparent: true, opacity: 0.45, depthWrite: false }),
    acrylic: new THREE.MeshPhysicalMaterial({ color: "#d9727b", roughness: 0.35, clearcoat: 0.6 }),
    enamelContext: new THREE.MeshPhysicalMaterial({ color: "#efe8da", roughness: 0.35, clearcoat: 0.5 }),
  };
}
type Materials = ReturnType<typeof makeMaterials>;

function useDisposable<T extends { dispose(): void }>(items: T[]) {
  useEffect(() => () => items.forEach((i) => i.dispose()), [items]);
}

/** Creates materials + geometries once per model and disposes them on unmount. */
function useResources<G extends Record<string, THREE.BufferGeometry | THREE.BufferGeometry[]>>(build: () => G) {
  const res = useMemo(() => ({ m: makeMaterials(), g: build() }), []); // eslint-disable-line react-hooks/exhaustive-deps
  const disposables = useMemo(
    () => [...Object.values(res.m), ...Object.values(res.g).flat()] as { dispose(): void }[],
    [res],
  );
  useDisposable(disposables);
  return res;
}

/* ------------------------------------------------------------------ */
/* Dental implant                                                       */
/* ------------------------------------------------------------------ */

export function useImplantModel(): ModelDef {
  const { m, g } = useResources(() => {
    const f = fixtureParts();
    return { fixture: f.metal, socket: f.socket, abutment: abutmentGeometry(), screw: screwParts(), crown: crownGeometry(), bone: boneGeometry(), gum: gumGeometry() };
  });
  return {
    parts: [
      { node: <mesh geometry={g.crown} material={m.porcelain} position={[0, 13.45, 0]} />, materials: [m.porcelain], explode: [0, 17.5, 0], stagger: 0 },
      {
        node: g.screw.map((geo, k) => <mesh key={k} geometry={geo} material={m.titaniumDark} position={[0, 10.2, 0]} />),
        materials: [m.titaniumDark],
        explode: [0, 11.5, 0],
        stagger: 0.08,
      },
      { node: <mesh geometry={g.abutment} material={m.titaniumLight} position={[0, 10.05, 0]} />, materials: [m.titaniumLight], explode: [0, 3.8, 0], stagger: 0.16 },
      {
        node: (
          <>
            {g.fixture.map((geo, k) => (
              <mesh key={k} geometry={geo} material={m.titanium} />
            ))}
            <mesh geometry={g.socket} material={m.socket} />
          </>
        ),
        materials: [m.titanium],
        explode: [0, 0, 0],
        stagger: 0,
      },
      { node: <mesh geometry={g.bone} material={[m.boneCut, m.boneSide]} />, materials: [m.boneCut, m.boneSide], explode: [0, 0, 0], stagger: 0 },
      { node: <mesh geometry={g.gum} material={[m.gumCut, m.gum]} />, materials: [m.gumCut, m.gum], explode: [0, 0.6, 0], stagger: 0.1 },
    ],
    frame: { width: 15, height: [21, 40], cy: [6.8, 16], elevation: 0.12 },
    rotation: { base: -0.42, span: 0.62 },
  };
}

/* ------------------------------------------------------------------ */
/* Veneers                                                              */
/* ------------------------------------------------------------------ */

export function useVeneerModel(): ModelDef {
  const { m, g } = useResources(() => ({
    tooth: incisorGeometry({ prep: 0.32 }),
    cement: incisorGeometry({ prep: 0.12, shell: 0.04 }),
    veneer: incisorGeometry({ shell: 0.16 }),
    neighbour: incisorGeometry(),
    gum: gumSegmentGeometry(),
  }));
  // Neighbouring teeth give context; they are not part of the teardown.
  const neighbours: [number, number, number][] = [
    [-7.9, -2.2, 0.27],
    [7.9, -2.2, -0.27],
  ];
  return {
    parts: [
      { node: <mesh geometry={g.veneer} material={m.porcelain} />, materials: [m.porcelain], explode: [0, 7.5, 6], stagger: 0 },
      { node: <mesh geometry={g.cement} material={m.cement} />, materials: [m.cement], explode: [0, 3.8, 3], stagger: 0.1 },
      { node: <mesh geometry={g.tooth} material={m.dentin} />, materials: [m.dentin], explode: [0, 0, 0], stagger: 0 },
      {
        node: (
          <>
            <mesh geometry={g.gum} material={m.gum} />
            {neighbours.map(([x, z, ry]) => (
              <mesh key={x} geometry={g.neighbour} material={m.enamelContext} position={[x, -0.6, z]} rotation={[0, ry, 0]} scale={[0.92, 0.95, 0.92]} />
            ))}
          </>
        ),
        materials: [m.gum],
        explode: [0, 0, 0],
        stagger: 0,
      },
    ],
    frame: { width: 27, height: [15, 23], cy: [3.6, 7.6], elevation: 0.16 },
    rotation: { base: -0.75, span: 0.5 },
  };
}

/* ------------------------------------------------------------------ */
/* Crowns & bridges (3-unit bridge on two prepared molars)               */
/* ------------------------------------------------------------------ */

export function useBridgeModel(): ModelDef {
  const { m, g } = useResources(() => {
    const crown = crownGeometry();
    crown.scale(0.9, 0.9, 0.9);
    const connector = new THREE.CapsuleGeometry(0.9, 1.6, 8, 24);
    connector.rotateZ(Math.PI / 2);
    return { crown, connector, stump: stumpGeometry(), bone: boneGeometry({ halfWidth: 11, socket: false }), gum: gumBandGeometry(11) };
  });
  const xs = [-5.6, 5.6];
  return {
    parts: [
      {
        node: (
          <>
            {xs.map((x) => (
              <mesh key={x} geometry={g.crown} material={m.zirconia} position={[x, 13.1, 0]} />
            ))}
            {xs.map((x) => (
              <mesh key={`c${x}`} geometry={g.connector} material={m.zirconia} position={[x / 2, 12.9, 0]} />
            ))}
          </>
        ),
        materials: [m.zirconia],
        explode: [0, 9, 0],
        stagger: 0,
      },
      { node: <mesh geometry={g.crown} material={m.porcelain} position={[0, 12.9, 0]} />, materials: [m.porcelain], explode: [0, 9, 0], stagger: 0 },
      {
        node: xs.map((x) => <mesh key={x} geometry={g.stump} material={m.dentin} position={[x, 9.6, 0]} />),
        materials: [m.dentin],
        explode: [0, 0, 0],
        stagger: 0,
      },
      {
        node: (
          <>
            <mesh geometry={g.bone} material={[m.boneCut, m.boneSide]} />
            <mesh geometry={g.gum} material={[m.gumCut, m.gum]} />
          </>
        ),
        materials: [m.boneCut, m.boneSide, m.gumCut, m.gum],
        explode: [0, 0, 0],
        stagger: 0,
      },
    ],
    frame: { width: 25, height: [21, 29], cy: [6.8, 10.5], elevation: 0.14 },
    rotation: { base: -0.35, span: 0.5 },
  };
}

/* ------------------------------------------------------------------ */
/* All-on-4 (full lower arch, translucent jaw)                          */
/* ------------------------------------------------------------------ */

function ArchTeeth({ path, m, crown, incisor }: { path: THREE.Vector3[]; m: Materials; crown: THREE.BufferGeometry; incisor: THREE.BufferGeometry }) {
  // 12 teeth: indices along the arch; anterior six are incisors/canines.
  const slots = useMemo(() => {
    const n = path.length - 1;
    const us = [-0.86, -0.7, -0.54, -0.38, -0.25, -0.12, 0.12, 0.25, 0.38, 0.54, 0.7, 0.86];
    return us.map((u) => {
      const i = Math.round(((u + 1) / 2) * n);
      const p = path[i];
      const t = new THREE.Vector3().subVectors(path[Math.min(n, i + 1)], path[Math.max(0, i - 1)]).normalize();
      const out = new THREE.Vector3().crossVectors(t, new THREE.Vector3(0, 1, 0)).normalize();
      return { p, angle: Math.atan2(out.x, out.z), front: Math.abs(u) < 0.3 };
    });
  }, [path]);
  return (
    <>
      {slots.map((s, k) =>
        s.front ? (
          <mesh key={k} geometry={incisor} material={m.porcelain} position={[s.p.x, 2.1, s.p.z]} rotation={[0, s.angle, 0]} scale={[0.27, 0.33, 0.3]} />
        ) : (
          <mesh key={k} geometry={crown} material={m.porcelain} position={[s.p.x, 3.2, s.p.z]} rotation={[0, s.angle, 0]} scale={[0.5, 0.42, 0.55]} />
        ),
      )}
    </>
  );
}

export function useAllOn4Model(): ModelDef {
  const { m, g } = useResources(() => {
    const path = archPath(90, 11, 10);
    const implant = threadedBody({ length: 8, core: (t) => 0.75 + 0.2 * t, depth: 0.3, pitch: 0.7, fadeIn: 0.12, fadeOut: 0.05, apex: 0.1, radialSegments: 48, heightSegments: 200 });
    implant.translate(0, -8, 0);
    const mua = new THREE.LatheGeometry(
      [
        [0.95, 0],
        [1.0, 0.3],
        [0.8, 0.6],
        [0.65, 1.8],
        [0.45, 2.0],
        [0, 2.0],
      ].map(([r, y]) => new THREE.Vector2(r, y)),
      40,
    );
    return {
      jaw: sweepProfile(path, roundedProfile(2.8, -9.5, -0.6, 1.4)),
      gum: sweepProfile(path, roundedProfile(3.15, -1.6, 0.6, 1.1)),
      base: sweepProfile(path, roundedProfile(3.0, 0.7, 2.6, 0.9)),
      implant,
      mua,
      crown: crownGeometry(),
      incisor: incisorGeometry(),
      pathHolder: new THREE.BufferGeometry().setFromPoints(path),
    };
  });
  const path = useMemo(() => {
    const pos = g.pathHolder.attributes.position as THREE.BufferAttribute;
    return Array.from({ length: pos.count }, (_, i) => new THREE.Vector3().fromBufferAttribute(pos, i));
  }, [g.pathHolder]);

  const at = (u: number) => path[Math.round(((u + 1) / 2) * (path.length - 1))];
  const front = [-0.28, 0.28].map((u) => ({ p: at(u), tilt: 0 }));
  // Posterior implants tilt ~30°: head toward the back, apex toward the front of the arch.
  const back = [-0.72, 0.72].map((u) => ({ p: at(u), tilt: -Math.PI / 6 }));

  const implantNodes = (list: { p: THREE.Vector3; tilt: number }[], key: string) =>
    list.map(({ p, tilt }, k) => <mesh key={`${key}${k}`} geometry={g.implant} material={m.titanium} position={[p.x, -0.4, p.z]} rotation={[tilt, 0, 0]} />);

  return {
    parts: [
      {
        node: (
          <>
            <mesh geometry={g.base} material={m.acrylic} />
            <ArchTeeth path={path} m={m} crown={g.crown} incisor={g.incisor} />
          </>
        ),
        materials: [m.acrylic, m.porcelain],
        explode: [0, 9, 0],
        stagger: 0,
      },
      {
        node: [...front, ...back].map(({ p }, k) => <mesh key={k} geometry={g.mua} material={m.titaniumLight} position={[p.x, -0.4, p.z]} />),
        materials: [m.titaniumLight],
        explode: [0, 4.5, 0],
        stagger: 0.12,
      },
      { node: implantNodes(front, "f"), materials: [m.titanium], explode: [0, 0, 0], stagger: 0 },
      { node: implantNodes(back, "b"), materials: [m.titanium], explode: [0, 0, 0], stagger: 0 },
      {
        node: (
          <>
            <mesh geometry={g.jaw} material={m.boneGhost} renderOrder={2} />
            <mesh geometry={g.gum} material={m.gumGhost} renderOrder={3} />
          </>
        ),
        materials: [m.boneGhost, m.gumGhost],
        explode: [0, 0, 0],
        stagger: 0,
      },
    ],
    frame: { width: 27, height: [16, 22], cy: [-2.5, 1.2], elevation: 0.55 },
    rotation: { base: -0.3, span: 0.6 },
  };
}

export const modelHooks: Record<ModelKey, () => ModelDef> = {
  implant: useImplantModel,
  veneers: useVeneerModel,
  bridge: useBridgeModel,
  "all-on-4": useAllOn4Model,
};
