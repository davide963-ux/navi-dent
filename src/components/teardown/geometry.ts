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

/**
 * Alveolar-ridge half-section (cut at z=0). With `socket`, a notch is left
 * for an implant fixture at x=0; without it the crest is continuous.
 */
export function boneGeometry({ halfWidth = 6.5, socket = true }: { halfWidth?: number; socket?: boolean } = {}) {
  const w = halfWidth;
  const s = new THREE.Shape();
  s.moveTo(-w, -3);
  s.lineTo(w, -3);
  s.lineTo(w, 7.6);
  if (socket) {
    s.bezierCurveTo(w, 9.2, w - 2.3, 9.4, 2.7, 9.0);
    s.lineTo(2.0, 8.9);
    s.lineTo(1.95, 0.9);
    s.quadraticCurveTo(1.9, -0.25, 0, -0.3);
    s.quadraticCurveTo(-1.9, -0.25, -1.95, 0.9);
    s.lineTo(-2.0, 8.9);
    s.lineTo(-2.7, 9.0);
    s.bezierCurveTo(-(w - 2.3), 9.4, -w, 9.2, -w, 7.6);
  } else {
    s.bezierCurveTo(w, 9.2, w - 2.3, 9.4, 0, 9.3);
    s.bezierCurveTo(-(w - 2.3), 9.4, -w, 9.2, -w, 7.6);
  }
  s.closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth: 7, bevelEnabled: true, bevelThickness: 0.25, bevelSize: 0.25, bevelSegments: 4, curveSegments: 32 });
  g.translate(0, 0, -7);
  return g;
}

/** Continuous gum band over a ridge without a socket (bridge model). */
export function gumBandGeometry(halfWidth = 11) {
  const w = halfWidth;
  const s = new THREE.Shape();
  s.moveTo(-w - 0.25, 7.4);
  s.bezierCurveTo(-w - 0.25, 9.2, -(w - 2.3), 9.5, 0, 9.4);
  s.bezierCurveTo(w - 2.3, 9.5, w + 0.25, 9.2, w + 0.25, 7.4);
  s.lineTo(w + 0.6, 8.2);
  s.bezierCurveTo(w + 0.6, 10.6, w - 2.4, 10.9, 0, 10.8);
  s.bezierCurveTo(-(w - 2.4), 10.9, -w - 0.6, 10.6, -w - 0.6, 8.2);
  s.closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth: 7.4, bevelEnabled: true, bevelThickness: 0.2, bevelSize: 0.15, bevelSegments: 4, curveSegments: 32 });
  g.translate(0, 0, -7.2);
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

const spow = (x: number, e: number) => Math.sign(x) * Math.pow(Math.abs(x), e);

/**
 * Upper central incisor crown as a parametric surface (y 0 = gum line → 9.6
 * incisal edge, facial side +z): wide and thin at the incisal edge, narrow and
 * thick at the cervical margin, with a flatter facial face and a rounded edge.
 * - `prep`: labial reduction (0–1) for a veneer preparation.
 * - `shell`: > 0 builds only the facial half, offset outward by `shell`
 *   (a veneer or bonding layer), wrapping slightly over the incisal edge.
 */
export function incisorGeometry({ prep = 0, shell = 0 }: { prep?: number; shell?: number } = {}) {
  const U = 96;
  const V = 80;
  const uStart = shell ? 0.03 : 0;
  const uEnd = shell ? Math.PI - 0.03 : Math.PI * 2;
  const positions: number[] = [];
  const indices: number[] = [];
  for (let j = 0; j <= V; j++) {
    const v = j / V;
    // Proportions of an upper central incisor (~8.5 mm wide, ~10.5 mm tall):
    // slightly narrower at the neck, a wedge-shaped side profile, rounded
    // incisal corners and a closed, gently rounded incisal edge.
    const w = 2.75 + 1.05 * smooth(0, 0.8, v);
    const corner = v > 0.82 ? 0.72 + 0.28 * Math.sqrt(Math.max(0, 1 - ((v - 0.82) / 0.18) ** 2)) : 1;
    const th = 0.45 + 2.7 * Math.pow(1 - v, 1.25);
    const tip = v > 0.965 ? Math.sqrt(Math.max(0, 1 - ((v - 0.965) / 0.035) ** 2)) : 1;
    const neck = v < 0.05 ? 0.82 + 0.18 * (v / 0.05) : 1;
    for (let i = 0; i <= U; i++) {
      const u = uStart + (i / U) * (uEnd - uStart);
      const cu = Math.cos(u);
      const su = Math.sin(u);
      let x = w * corner * spow(cu, 0.78) * neck * (0.25 + 0.75 * tip);
      let z = th * spow(su, 0.95) * neck * tip;
      // gentle facial convexity
      if (z > 0) z += 0.18 * (1 - cu * cu) * Math.sin(Math.PI * v) * tip;
      if (z > 0 && prep) z *= 1 - prep;
      if (shell) {
        x *= 1 + shell * 0.25;
        z += shell * (0.5 + 0.5 * su);
      }
      positions.push(x, v * 9.6 + (shell && v > 0.95 ? shell * 0.5 : 0), z);
    }
  }
  for (let j = 0; j < V; j++) {
    for (let i = 0; i < U; i++) {
      const a = j * (U + 1) + i;
      const b = a + U + 1;
      indices.push(a, b, a + 1, a + 1, b, b + 1);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  g.setIndex(indices);
  g.computeVertexNormals();
  return g;
}

/** Gum collar for a front-teeth segment: a scalloped band hugging the tooth necks. */
export function gumSegmentGeometry(halfWidth = 12.5) {
  const path: THREE.Vector3[] = [];
  for (let i = 0; i <= 60; i++) {
    const x = -halfWidth + (2 * halfWidth * i) / 60;
    path.push(new THREE.Vector3(x, 0, -0.035 * x * x));
  }
  const g = sweepProfile(path, roundedProfile(4.1, -3.4, 0.2, 1.5));
  // scallop: raise the gum between teeth (papillae), lower it at each tooth centre
  const p = g.attributes.position as THREE.BufferAttribute;
  for (let k = 0; k < p.count; k++) {
    const x = p.getX(k);
    const y = p.getY(k);
    if (y > -0.6) p.setY(k, y + 1.3 * Math.pow(Math.abs(Math.sin((x / 7.9) * Math.PI)), 3) - 0.35);
  }
  g.computeVertexNormals();
  return g;
}

/** Prepared molar (crown stump above the gum line, root below) for a bridge abutment tooth. */
export function stumpGeometry() {
  return lathe(
    [
      [0, -7.5],
      [0.55, -7.3],
      [1.25, -3],
      [1.7, 0.2],
      [1.75, 1.0],
      [1.55, 1.3],
      [1.2, 3.6],
      [0.9, 4.05],
      [0, 4.15],
    ],
    64,
  );
}

/**
 * Sweep a closed 2D profile (a = across the curve, b = up) along a horizontal
 * path, with flat end caps. Used for the All-on-4 jaw, gum and prosthesis base.
 */
export function sweepProfile(path: THREE.Vector3[], profile: [number, number][]): THREE.BufferGeometry {
  const up = new THREE.Vector3(0, 1, 0);
  const positions: number[] = [];
  const indices: number[] = [];
  const P = profile.length;
  const tangent = new THREE.Vector3();
  const side = new THREE.Vector3();
  path.forEach((pt, i) => {
    const prev = path[Math.max(0, i - 1)];
    const next = path[Math.min(path.length - 1, i + 1)];
    tangent.subVectors(next, prev).normalize();
    side.crossVectors(up, tangent).normalize();
    for (const [a, b] of profile) positions.push(pt.x + side.x * a, pt.y + b, pt.z + side.z * a);
  });
  for (let i = 0; i < path.length - 1; i++) {
    for (let j = 0; j < P; j++) {
      const a = i * P + j;
      const b = i * P + ((j + 1) % P);
      const c = a + P;
      const d = b + P;
      indices.push(a, c, b, b, c, d);
    }
  }
  // end caps (fan around the profile centroid)
  const cap = (ring: number, flip: boolean) => {
    const center = positions.length / 3;
    let cx = 0, cy = 0, cz = 0;
    for (let j = 0; j < P; j++) {
      cx += positions[(ring + j) * 3];
      cy += positions[(ring + j) * 3 + 1];
      cz += positions[(ring + j) * 3 + 2];
    }
    positions.push(cx / P, cy / P, cz / P);
    for (let j = 0; j < P; j++) {
      const a = ring + j;
      const b = ring + ((j + 1) % P);
      if (flip) indices.push(center, b, a);
      else indices.push(center, a, b);
    }
  };
  cap(0, false);
  cap((path.length - 1) * P, true);
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  g.setIndex(indices);
  g.computeVertexNormals();
  return g;
}

/** Rounded-rectangle profile for sweeps. */
export function roundedProfile(halfA: number, b0: number, b1: number, r: number, steps = 6): [number, number][] {
  const pts: [number, number][] = [];
  const corner = (cx: number, cy: number, start: number) => {
    for (let k = 0; k <= steps; k++) {
      const t = start + (k / steps) * (Math.PI / 2);
      pts.push([cx + Math.cos(t) * r, cy + Math.sin(t) * r]);
    }
  };
  corner(halfA - r, b0 + r, -Math.PI / 2);
  corner(halfA - r, b1 - r, 0);
  corner(-halfA + r, b1 - r, Math.PI / 2);
  corner(-halfA + r, b0 + r, Math.PI);
  return pts;
}

/** Dental arch path in the XZ plane (front of the mouth toward +z). */
export function archPath(samples = 80, halfWidth = 11, depth = 10): THREE.Vector3[] {
  const pts: THREE.Vector3[] = [];
  for (let i = 0; i <= samples; i++) {
    const u = -1 + (2 * i) / samples;
    pts.push(new THREE.Vector3(halfWidth * Math.sin(u * 1.25) / Math.sin(1.25), 0, depth * (Math.cos(u * 1.25) - 0.5)));
  }
  return pts;
}
