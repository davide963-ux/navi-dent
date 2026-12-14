import * as THREE from "three";

/**
 * Procedural dental implant parts (units ≈ millimetres, y up, implant axis on y).
 * Assembled layout: fixture apex at y=0, platform at y=10; abutment, screw and
 * crown stack above it; the bone/gum block is a half-section cut at z=0 so the
 * fixture is seen in front of the cut face, as in clinical cross-section diagrams.
 */

const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

interface ThreadSpec {
  /** Height of the threaded body. */
  length: number;
  /** Core radius as a function of normalised height (0 = bottom, 1 = top). */
  core: (t: number) => number;
  depth: number;
  pitch: number;
  /** Fade thread depth in/out near the ends (normalised). */
  fadeIn: number;
  fadeOut: number;
  /** Round the bottom into an apex. */
  apex?: number;
  radialSegments?: number;
  heightSegments?: number;
}

/** A true helical thread: radius varies with height and angle along a single helix. */
export function threadedBody(spec: ThreadSpec): THREE.BufferGeometry {
  const U = spec.radialSegments ?? 96;
  const V = spec.heightSegments ?? 320;
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let j = 0; j <= V; j++) {
    const t = j / V;
    const y = t * spec.length;
    const fade = smooth(0, spec.fadeIn, t) * (1 - smooth(1 - spec.fadeOut, 1, t));
    // Round the bottom into a blunt apex.
    const apexScale = spec.apex && t < spec.apex ? Math.max(0.06, Math.sqrt(t / spec.apex)) : 1;
    for (let i = 0; i <= U; i++) {
      const u = i / U;
      const theta = u * Math.PI * 2;
      const phase = ((y / spec.pitch - u) % 1 + 1) % 1;
      const tri = 1 - Math.abs(2 * phase - 1); // 0..1 triangle wave
      const profile = Math.min(1, Math.max(0, (tri - 0.18) / 0.64)); // flat crests and roots
      const r = (spec.core(t) + spec.depth * profile * fade) * apexScale;
      positions.push(Math.cos(theta) * r, y, Math.sin(theta) * r);
      uvs.push(u, t);
    }
  }
  for (let j = 0; j < V; j++) {
    for (let i = 0; i < U; i++) {
      const a = j * (U + 1) + i;
      const b = a + U + 1;
      indices.push(a, a + 1, b, b, a + 1, b + 1);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
  g.setIndex(indices);
  g.computeVertexNormals();
  return g;
}

const lathe = (pts: [number, number][], segments = 96) =>
  new THREE.LatheGeometry(
    pts.map(([r, y]) => new THREE.Vector2(r, y)),
    segments,
  );

/** Threaded titanium fixture (y 0 → 10) with a smooth collar and an internal hex. */
export function fixtureParts() {
  const body = threadedBody({
    length: 9.2,
    core: (t) => 1.35 + 0.25 * t,
    depth: 0.45,
    pitch: 0.85,
    fadeIn: 0.12,
    fadeOut: 0.05,
    apex: 0.1,
  });
  const collar = lathe([
    [1.6, 9.15],
    [2.02, 9.3],
    [2.05, 9.95],
    [1.95, 10.05],
    [1.0, 10.05],
    [0.92, 9.95],
  ]);
  const hex = new THREE.CylinderGeometry(0.92, 0.92, 2.2, 6, 1, true);
  hex.translate(0, 8.9, 0);
  return { metal: [body, collar], socket: hex };
}

/** Abutment: engaging hex, emergence collar, shoulder and tapered post with a screw-access hole. */
export function abutmentGeometry() {
  return lathe([
    [0.55, -1.2],
    [0.88, -1.2],
    [0.88, -0.05],
    [1.95, 0],
    [2.1, 0.35],
    [2.45, 1.35],
    [2.48, 1.6],
    [2.0, 1.9],
    [1.5, 4.7],
    [1.25, 5.05],
    [0.62, 5.1],
    [0.55, 4.9],
    [0.55, -1.2],
  ]);
}

/** Abutment screw: threaded shaft (y 0 → 3.6) under a slotted head (→ 4.5). */
export function screwParts() {
  const shaft = threadedBody({
    length: 3.6,
    core: () => 0.32,
    depth: 0.14,
    pitch: 0.35,
    fadeIn: 0.06,
    fadeOut: 0.1,
    radialSegments: 48,
    heightSegments: 220,
  });
  const neck = lathe(
    [
      [0, 3.5],
      [0.36, 3.5],
      [0.36, 3.75],
      [0.5, 3.85],
      [0.5, 4.4],
      [0.42, 4.5],
      [0, 4.5],
    ],
    48,
  );
  return [shaft, neck];
}

/**
 * Molar crown from a deformed sphere: superellipsoid body, narrowing toward
 * the cervical margin, four cusps and a central fissure on the occlusal surface.
 */
export function crownGeometry() {
  const g = new THREE.SphereGeometry(1, 160, 120);
  const p = g.attributes.position as THREE.BufferAttribute;
  const v = new THREE.Vector3();
  const n = 3.4;
  const cusps: [number, number][] = [
    [0.5, 0.45],
    [-0.5, 0.45],
    [0.5, -0.45],
    [-0.5, -0.45],
  ];
  for (let k = 0; k < p.count; k++) {
    v.fromBufferAttribute(p, k);
    // superellipsoid: push the sphere toward a rounded box
    const s = Math.pow(Math.pow(Math.abs(v.x), n) + Math.pow(Math.abs(v.y), n) + Math.pow(Math.abs(v.z), n), -1 / n);
    let x = v.x * s;
    let y = v.y * s;
    let z = v.z * s;
    // cervical taper and a slightly bulbous mid-crown
    const taper = y < 0 ? 1 - 0.22 * Math.pow(-y, 1.4) : 1 - 0.06 * y * y;
    x *= taper;
    z *= taper;
    if (y > 0.2) {
      const w = smooth(0.2, 1, y);
      let bump = 0;
      for (const [cx, cz] of cusps) bump += Math.exp(-((x - cx) ** 2 + (z - cz) ** 2) / 0.09);
      const fissure = Math.exp(-(x * x) / 0.012) * 0.5 + Math.exp(-(z * z) / 0.012) * 0.35;
      y += w * (0.28 * bump - 0.22 * fissure - 0.12);
    }
    p.setXYZ(k, x * 2.65, y * 2.25, z * 2.45);
  }
  g.computeVertexNormals();
  return g;
}

/** Cancellous-bone texture drawn on a canvas (no image download needed). */
export function boneTexture(): THREE.CanvasTexture {
  const size = 1024;
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = "#ecd6ad";
  ctx.fillRect(0, 0, size, size);
  // deterministic pseudo-random so every load looks the same
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < 900; i++) {
    const x = rnd() * size;
    const y = rnd() * size;
    const r = 6 + rnd() * 20;
    const grad = ctx.createRadialGradient(x - r * 0.2, y - r * 0.2, r * 0.1, x, y, r);
    grad.addColorStop(0, "#b98f5c");
    grad.addColorStop(0.75, "#cfa877");
    grad.addColorStop(1, "rgba(236,214,173,0)");
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.ellipse(x, y, r, r * (0.7 + rnd() * 0.5), rnd() * Math.PI, 0, Math.PI * 2);
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(0.09, 0.09);
  tex.anisotropy = 4;
  return tex;
}

/** Alveolar-ridge half-section with a socket notch for the fixture. */
export function boneGeometry() {
  const s = new THREE.Shape();
  s.moveTo(-6.5, -3);
  s.lineTo(6.5, -3);
  s.lineTo(6.5, 7.6);
  s.bezierCurveTo(6.5, 9.2, 4.2, 9.4, 2.7, 9.0);
  s.lineTo(2.0, 8.9);
  s.lineTo(1.95, 0.9);
  s.quadraticCurveTo(1.9, -0.25, 0, -0.3);
  s.quadraticCurveTo(-1.9, -0.25, -1.95, 0.9);
  s.lineTo(-2.0, 8.9);
  s.lineTo(-2.7, 9.0);
  s.bezierCurveTo(-4.2, 9.4, -6.5, 9.2, -6.5, 7.6);
  s.closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth: 7, bevelEnabled: true, bevelThickness: 0.25, bevelSize: 0.25, bevelSegments: 4, curveSegments: 32 });
  g.translate(0, 0, -7);
  return g;
}

/** Gum (gingiva) layer following the ridge crest and hugging the fixture collar. */
export function gumGeometry() {
  const s = new THREE.Shape();
  s.moveTo(-6.75, 7.4);
  s.bezierCurveTo(-6.75, 9.2, -4.2, 9.45, -2.7, 9.05);
  s.lineTo(-2.05, 9.0);
  s.lineTo(-2.08, 9.6);
  s.quadraticCurveTo(-2.1, 10.5, -2.7, 10.55);
  s.bezierCurveTo(-4.4, 10.9, -7.1, 10.6, -7.1, 8.2);
  s.closePath();
  const right = new THREE.Shape();
  right.moveTo(6.75, 7.4);
  right.bezierCurveTo(6.75, 9.2, 4.2, 9.45, 2.7, 9.05);
  right.lineTo(2.05, 9.0);
  right.lineTo(2.08, 9.6);
  right.quadraticCurveTo(2.1, 10.5, 2.7, 10.55);
  right.bezierCurveTo(4.4, 10.9, 7.1, 10.6, 7.1, 8.2);
  right.closePath();
  const g = new THREE.ExtrudeGeometry([s, right], { depth: 7.4, bevelEnabled: true, bevelThickness: 0.2, bevelSize: 0.15, bevelSegments: 4, curveSegments: 32 });
  g.translate(0, 0, -7.2);
  return g;
}
