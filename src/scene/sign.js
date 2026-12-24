/**
 * The Chemworks sign on the back wall: gradient neon lettering and a glowing
 * ball-and-stick molecule on a dark acrylic panel. Shapes come from ui/logo.js.
 */
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { BRAND_STOPS, drawMark, drawWord, brandGradient, MOLECULE, WEIGHT, WORD } from '../ui/logo.js';
import { makeCanvasTexture, MAT } from './labVisuals.js';
import { buildInto } from './modelKit.js';

export const SIGN = { w: 2.76, h: 0.52 };
const CAP = 0.19;
const K = CAP / 100; // logo units to world units
const WORD_X = -0.74;
const WORD_Y = -0.055;
const MARK = { x: -1.085, y: -0.025, k: 0.00205 };

const stops = BRAND_STOPS.map((c) => new THREE.Color(c));
/** Brand colour at a position across the sign. */
function colourAt(x, out) {
  const t = THREE.MathUtils.clamp(x / SIGN.w + 0.5, 0, 1) * (stops.length - 1);
  const i = Math.min(stops.length - 2, Math.floor(t));
  return out.copy(stops[i]).lerp(stops[i + 1], t - i);
}

function paint(geo, offsetX = 0, white = 0) {
  const p = geo.attributes.position;
  const c = new THREE.Color();
  const col = new Float32Array(p.count * 3);
  const w = new THREE.Color(0xffffff);
  for (let i = 0; i < p.count; i++) colourAt(p.getX(i) + offsetX, c).lerp(w, white).toArray(col, i * 3);
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  return geo;
}

/** Walks a polyline at even speed, so tubes keep their thickness through corners. */
class LineCurve extends THREE.Curve {
  constructor(points) {
    super();
    this.points = points;
    this.at = [0];
    for (let i = 1; i < points.length; i++) this.at.push(this.at[i - 1] + points[i].distanceTo(points[i - 1]));
    this.total = this.at[this.at.length - 1];
  }
  getPoint(t, target = new THREE.Vector3()) {
    const s = THREE.MathUtils.clamp(t, 0, 1) * this.total;
    let i = 1;
    while (i < this.at.length - 1 && this.at[i] < s) i++;
    return target.copy(this.points[i - 1]).lerp(this.points[i], (s - this.at[i - 1]) / (this.at[i] - this.at[i - 1] || 1));
  }
  getPointAt(t, target) { return this.getPoint(t, target); }
  getTangentAt(t, target) { return this.getTangent(t, target); }
}

const plain = (geo) => {
  geo.deleteAttribute('uv');
  return geo.toNonIndexed();
};

function neon(lines, radius, z) {
  const parts = [];
  for (const { points, closed } of lines) {
    const pts = points.map(([x, y]) => new THREE.Vector3(x, y, z));
    const curve = new LineCurve(pts);
    parts.push(plain(new THREE.TubeGeometry(curve, Math.max(6, Math.ceil(curve.total / 0.006)), radius, 10)));
    if (!closed) for (const end of [pts[0], pts[pts.length - 1]]) parts.push(plain(new THREE.SphereGeometry(radius, 12, 10)).translate(end.x, end.y, end.z));
  }
  return mergeGeometries(parts);
}

function roundedOutline(w, h, r) {
  const pts = [];
  [[1, 1, 0], [-1, 1, 1], [-1, -1, 2], [1, -1, 3]].forEach(([sx, sy, q]) => {
    for (let k = 0; k <= 8; k++) {
      const a = (q + k / 8) * (Math.PI / 2);
      pts.push([sx * (w / 2 - r) + r * Math.cos(a), sy * (h / 2 - r) + r * Math.sin(a)]);
    }
  });
  pts.push(pts[0]);
  return pts;
}

export function buildSign() {
  const group = new THREE.Group();
  group.name = 'wall-sign';
  const glow = new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false });

  // light the sign throws on the wall behind it
  const halo = makeCanvasTexture('sign-halo', 1024, 320, (ctx, w, h) => {
    ctx.filter = 'blur(30px)';
    ctx.fillStyle = brandGradient(ctx, w * 0.12, w * 0.88);
    ctx.beginPath();
    ctx.roundRect(w * 0.12, h * 0.32, w * 0.76, h * 0.36, 40);
    ctx.fill();
  });
  const wash = new THREE.Mesh(
    new THREE.PlaneGeometry(SIGN.w * 1.32, SIGN.h * 2.8),
    new THREE.MeshBasicMaterial({ map: halo, transparent: true, opacity: 0.75, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false })
  );
  wash.position.z = 0.004;
  group.add(wash);

  buildInto(group, (k) => {
    k.box(MAT.signPanel, SIGN.w, SIGN.h, 0.03, 0, 0, 0.045, { r: 0.014 });
    for (const x of [-1, 1]) for (const y of [-1, 1]) k.cyl(MAT.steel, 0.013, 0.013, 0.034, x * (SIGN.w / 2 - 0.05), y * (SIGN.h / 2 - 0.05), 0.05, { axis: 'z' });
  });

  // printed face: glow of the tubes on the acrylic, and the line under the name
  const face = makeCanvasTexture('sign-face', 2048, 386, (ctx, w, h) => {
    const s = w / SIGN.w;
    const [ox, oy] = [w / 2, h / 2];
    const g = brandGradient(ctx, 0, w);
    ctx.filter = 'blur(16px)';
    ctx.globalAlpha = 0.8;
    drawWord(ctx, ox + WORD_X * s, oy - WORD_Y * s, CAP * s, g);
    drawMark(ctx, ox + MARK.x * s, oy - MARK.y * s, (MOLECULE.top - MOLECULE.bottom) * MARK.k * s, brandGradient(ctx, ox + (MARK.x - 0.19) * s, ox + (MARK.x + 0.19) * s));
    ctx.filter = 'none';
    ctx.globalAlpha = 1;
    ctx.fillStyle = '#dfe8ff';
    ctx.font = '600 45px Inter, sans-serif';
    ctx.letterSpacing = '9.5px';
    ctx.textBaseline = 'middle';
    ctx.fillText('CONTRACT ANALYTICAL LABORATORY', ox + (WORD_X - 0.012) * s, oy + 0.155 * s);
  }, { anisotropy: 8 });
  const print = new THREE.Mesh(new THREE.PlaneGeometry(SIGN.w, SIGN.h), new THREE.MeshBasicMaterial({ map: face, transparent: true, depthWrite: false, toneMapped: false }));
  print.position.z = 0.0615;
  group.add(print);

  const word = WORD.strokes.map((s) => ({ closed: s.closed, points: s.points.map(([x, y]) => [x * K + WORD_X, y * K + WORD_Y]) }));
  const radius = (WEIGHT / 2) * K;
  group.add(new THREE.Mesh(paint(neon(word, radius, 0.082)), glow));
  group.add(new THREE.Mesh(paint(neon(word, radius * 0.42, 0.082 + radius * 0.72), 0, 0.72), glow)); // bright core
  group.add(new THREE.Mesh(paint(neon([{ closed: true, points: roundedOutline(SIGN.w + 0.012, SIGN.h + 0.012, 0.022) }], 0.007, 0.045)), glow));

  // the molecule, free to turn around its own axis
  const mol = new THREE.Group();
  mol.position.set(MARK.x, MARK.y, 0.135);
  const at = ([x, y]) => new THREE.Vector3(x * MARK.k, y * MARK.k, 0);
  const sticks = [];
  for (const b of MOLECULE.bonds) {
    for (const [seg, r] of [[[b.a, b.b], 0.0095], [b.inner, 0.0065]]) {
      if (seg) sticks.push(plain(new THREE.TubeGeometry(new THREE.LineCurve3(at(seg[0]), at(seg[1])), 6, r, 10)));
    }
  }
  const balls = MOLECULE.atoms.map((a) => {
    const p = at(a.at);
    return plain(new THREE.SphereGeometry(a.r * MARK.k * 1.12, 28, 20)).translate(p.x, p.y, p.z);
  });
  const lit = new THREE.MeshStandardMaterial({ vertexColors: true, color: 0x8a8f9c, roughness: 0.3, metalness: 0, emissive: 0xffffff, emissiveIntensity: 0.42 });
  // the emissive light takes the vertex colour as well
  lit.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance *= vColor;');
  };
  // stretched over the whole gradient, as in the flat logo
  const stretch = (geo) => {
    const p = geo.attributes.position;
    const c = new THREE.Color();
    const col = new Float32Array(p.count * 3);
    for (let i = 0; i < p.count; i++) colourAt((p.getX(i) / 0.38) * SIGN.w, c).toArray(col, i * 3);
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    return geo;
  };
  mol.add(new THREE.Mesh(stretch(mergeGeometries([...sticks, ...balls])), lit));
  group.add(mol);

  const still = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  return {
    group,
    update(t) {
      if (!still) mol.rotation.set(Math.sin(t * 0.5) * 0.12, Math.sin(t * 0.7) * 0.42, 0);
    },
  };
}
