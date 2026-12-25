/* ============================================================
   CHEMWORKS — glassware and bench hardware models
   Jointed glass is modelled in millimetres (data/glassDims.js) and scaled once.
   Every jointed piece is planar: all ports lie in its local XY plane and local
   +Z is the printed front. scene/apparatus.js relies on that to pose assemblies.
   ============================================================ */
import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { ARM_SLOPE_DEG, baseId, BURETTE, DIMS, GLASS_SCALE, MODEL_MM as MM, NEST, NS, RIM_ABOVE_PORT } from '../data/glassDims.js';
import { analyzeContents } from '../sim/chemistry.js';
import { brandPlate, loadLogoInk } from './brandLogos.js';
import { OPEN_JAW, REACH, STAND } from './clamping.js';
import { MAT } from './labVisuals.js';
import { addModel, latheGeometry } from './modelKit.js';
import { JACK_REST } from './seating.js';

const ARM = THREE.MathUtils.degToRad(ARM_SLOPE_DEG);

/* ------------------------------------------------------------------ */
/*  Materials                                                         */
/* ------------------------------------------------------------------ */

/**
 * Clear thin-walled glass. The diffuse term is black, so the surface only adds
 * reflections; opacity rises towards grazing angles, which gives the thin dark
 * edge lines of real glass and keeps inner tubes and liquids visible.
 */
function makeClearGlass() {
  const mat = new THREE.MeshPhysicalMaterial({
    color: 0x000000,
    metalness: 0,
    roughness: 0.03,
    ior: 1.47,
    envMapIntensity: 1.15,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    blending: THREE.CustomBlending,
    blendSrc: THREE.OneFactor,
    blendDst: THREE.OneMinusSrcAlphaFactor,
  });
  mat.name = 'clear-glass';
  mat.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <opaque_fragment>',
      `float glassFacing = abs( dot( normalize( normal ), normalize( vViewPosition ) ) );
       float glassEdge = pow( 1.0 - glassFacing, 3.2 );
       float glassAlpha = clamp( 0.012 + 0.62 * glassEdge, 0.0, 1.0 );
       gl_FragColor = vec4( outgoingLight + vec3( 0.030, 0.042, 0.050 ) * glassAlpha, glassAlpha );`
    );
  };
  return mat;
}

export const MATERIALS = {
  glass: makeClearGlass(),
  // Ground-glass joint: matte, translucent
  frost: new THREE.MeshStandardMaterial({
    color: 0xc9d1d6,
    roughness: 1,
    metalness: 0,
    transparent: true,
    opacity: 0.52,
    depthWrite: false,
    side: THREE.DoubleSide,
  }),
  rubber: new THREE.MeshStandardMaterial({ color: 0x14181d, roughness: 0.9, metalness: 0.0 }),
  castIron: new THREE.MeshStandardMaterial({ color: 0x3a4652, roughness: 0.62, metalness: 0.25 }), // hammered paint
  zinc: new THREE.MeshStandardMaterial({ color: 0x8d979f, roughness: 0.42, metalness: 0.85 }), // die-cast clamp parts
  vinyl: new THREE.MeshStandardMaterial({ color: 0x1b46b4, roughness: 0.75, metalness: 0 }), // dipped clamp jaws
  bubble: new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.55, depthWrite: false }),
};
MATERIALS.glass.userData.seeThrough = true;
MATERIALS.frost.userData.seeThrough = true;
MATERIALS.bubble.userData.seeThrough = true;

/** Studio reflections for the glass only; the room keeps its own environment. */
export function setGlassEnvironment(texture) {
  MATERIALS.glass.envMap = texture;
  MATERIALS.glass.needsUpdate = true;
}

/* Draw order inside a piece: liquid, glass, ground zones, print. */
const ORDER = { liquid: 1, glass: 2, frost: 3, print: 4 };

/* ------------------------------------------------------------------ */
/*  Geometry: rings swept along a planar path                          */
/* ------------------------------------------------------------------ */

const geoCache = new Map();
function cached(key, make) {
  if (!geoCache.has(key)) geoCache.set(key, make());
  return geoCache.get(key);
}

const CREASE = Math.cos(THREE.MathUtils.degToRad(38));

/**
 * Build a surface from rings { x, y, r, tx, ty } (mm). Each ring is a circle
 * around the path tangent; the list may turn back on itself to form a closed,
 * thin-walled shell. Options per ring:
 *   onBody: R  — ring lies on a tube of radius R whose axis passes (x, y)
 *   cut: k     — shear the ring along the tangent, for angled drip tips
 */
function ringGeometry(rings, seg = 64) {
  const faces = [];
  for (let i = 0; i < rings.length - 1; i++) {
    const a = rings[i];
    const b = rings[i + 1];
    let tx = a.tx + b.tx;
    let ty = a.ty + b.ty;
    const tl = Math.hypot(tx, ty) || 1;
    tx /= tl;
    ty /= tl;
    const ax = a.onBody ? a.x + a.tx * a.onBody : a.x;
    const ay = a.onBody ? a.y + a.ty * a.onBody : a.y;
    const ds = (b.x - ax) * tx + (b.y - ay) * ty;
    const dr = b.r - a.r;
    const len = Math.hypot(ds, dr);
    if (len < 1e-6) continue;
    faces.push({ a, b, nr: ds / len, nt: -dr / len });
  }
  const pos = [];
  const nor = [];
  const idx = [];
  const blend = (f, g) => {
    if (!g || f.nr * g.nr + f.nt * g.nt < CREASE) return [f.nr, f.nt];
    const l = Math.hypot(f.nr + g.nr, f.nt + g.nt) || 1;
    return [(f.nr + g.nr) / l, (f.nt + g.nt) / l];
  };
  const pushRing = (ring, [nr, nt]) => {
    const nx = -ring.ty;
    const ny = ring.tx;
    for (let j = 0; j <= seg; j++) {
      const ang = (j / seg) * Math.PI * 2;
      const c = Math.cos(ang);
      const s = Math.sin(ang);
      const o = ring.r * c;
      let z = ring.r * s;
      let along = (ring.cut || 0) * o;
      if (ring.onBody) {
        z = Math.min(ring.r, ring.onBody * 0.96) * s;
        along = Math.sqrt(ring.onBody ** 2 - z * z);
      }
      pos.push((ring.x + nx * o + ring.tx * along) * MM, (ring.y + ny * o + ring.ty * along) * MM, z * MM);
      nor.push(nx * c * nr + ring.tx * nt, ny * c * nr + ring.ty * nt, s * nr);
    }
  };
  faces.forEach((f, i) => {
    const base = pos.length / 3;
    pushRing(f.a, blend(f, faces[i - 1]));
    pushRing(f.b, blend(f, faces[i + 1]));
    for (let j = 0; j < seg; j++) {
      const p = base + j;
      const q = p + seg + 1;
      idx.push(p, p + 1, q, p + 1, q + 1, q);
    }
  });
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setIndex(idx);
  return g;
}

/** Rings for a turned profile [[radius, y], ...] around the local Y axis. */
const turned = (profile) => profile.map(([r, y]) => ({ x: 0, y, r: Math.max(0.01, r), tx: 0, ty: 1 }));

/** Point at distance s along a straight axis starting at (x, y) with slope angle a. */
const onAxis = (x, y, a) => (s, r, extra) => ({
  x: x + Math.cos(a) * s,
  y: y + Math.sin(a) * s,
  r,
  tx: Math.cos(a),
  ty: Math.sin(a),
  ...extra,
});

/** Close a tube: outer rings forward, then the bore back. */
function shell(outer, wall) {
  const inner = outer.map((p) => ({ ...p, r: Math.max(0.2, p.bore ?? p.r - wall) }));
  return [...outer, ...inner.reverse()];
}

function addMesh(group, geo, mat, order) {
  const m = new THREE.Mesh(geo, mat);
  m.renderOrder = order;
  group.add(m);
  return m;
}
const addGlass = (group, key, rings, seg) => addMesh(group, cached(key, () => ringGeometry(rings(), seg)), MATERIALS.glass, ORDER.glass);
const addFrost = (group, key, rings) => addMesh(group, cached(key, () => ringGeometry(rings())), MATERIALS.frost, ORDER.frost);

function makePort(id, type, size, x, y, angle) {
  return {
    id,
    type,
    size,
    localPos: new THREE.Vector3(x * MM, y * MM, 0),
    localDir: new THREE.Vector3(Math.cos(angle), Math.sin(angle), 0),
  };
}
const UP = Math.PI / 2;
const DOWN = -Math.PI / 2;

/* ------------------------------------------------------------------ */
/*  Ground joints                                                      */
/* ------------------------------------------------------------------ */

/**
 * Ground socket. Distances run from the wide-end reference plane into the glass;
 * a cone's wide end lands on the same plane, so mated surfaces coincide.
 */
function socketRings(at, size) {
  const j = NS[size];
  const top = -RIM_ABOVE_PORT;
  const rt = j.wide / 2 + j.wall;
  const rb = j.narrow / 2 + j.wall;
  const rim = j.rim / 2;
  const bead = [
    at(top + j.rimH + 1.4, rt),
    at(top + j.rimH, (rt + rim) / 2 + 0.4),
    at(top + j.rimH - 1.2, rim),
    at(top + 1.5, rim),
    at(top + 0.45, rim - 0.7),
    at(top, rim - 1.8),
    at(top, j.wide / 2 + 0.7),
    at(top + 0.7, j.wide / 2 + 0.15),
    at(0, j.wide / 2),
  ];
  return {
    outer: [at(j.length + 1, rb), ...bead.slice(0, 7)], // up the outside to the rim
    bore: [...bead.slice(7), at(j.length, j.narrow / 2)], // down the ground bore
    frost: [...bead, at(j.length, j.narrow / 2)],
  };
}

/** Frosted ground surface of a cone, a hair outside the clear shell. */
const coneFrost = (at, size) => [at(0, NS[size].wide / 2), at(NS[size].length, NS[size].narrow / 2)];

/** Clear shell rings for a cone and its angled drip tip. */
function coneRings(at, size, tip, cut) {
  const j = NS[size];
  const rTip = (j.narrow / 2) * 0.8;
  return [
    at(-1, j.wide / 2 - 0.1),
    at(0, j.wide / 2 - 0.03),
    at(j.length, j.narrow / 2 - 0.03),
    at(j.length + 0.9, rTip + 0.45),
    at(j.length + 1.8, rTip),
    at(j.length + tip * 0.55, rTip),
    at(j.length + tip, rTip, { cut }),
  ];
}

/* ------------------------------------------------------------------ */
/*  Vessel profiles                                                    */
/* ------------------------------------------------------------------ */

const arc = (cx, cy, r, a0, a1, n) =>
  Array.from({ length: n + 1 }, (_, i) => {
    const a = a0 + ((a1 - a0) * i) / n;
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  });

/** Outer silhouette from the bottom centre up to the start of the joint. */
function bodyProfile(d) {
  const R = d.od / 2;
  if (d.shape === 'sphere') {
    const n = d.neck / 2;
    const f = d.fillet;
    const cy = R + Math.sqrt((R + f) ** 2 - (n + f) ** 2);
    const a = Math.atan2(cy - R, n + f);
    return [...arc(0, R, R, -Math.PI / 2, a, 44), ...arc(n + f, cy, f, Math.PI + a, Math.PI, 10).slice(1)];
  }
  if (d.shape === 'cylinder') {
    return [[0, 0], [R - 7, 0], ...arc(R - 6, 6, 6, -Math.PI / 2, 0, 8), ...[16, 13, 11, 9, 7, 5].map((k) => [R, d.height - k]), [R + 0.7, d.height - 2.2]];
  }
  // Conical flask: solve the wall angle that meets the neck where the joint needs it.
  const n = d.neck / 2;
  const rho = 7;
  const f = 11;
  const top = neckTop(d) - 2;
  let lo = 0.05;
  let hi = 0.9;
  for (let i = 0; i < 50; i++) {
    const a = (lo + hi) / 2;
    const x0 = R - rho + rho * Math.cos(a);
    const y0 = rho + rho * Math.sin(a);
    const x1 = n + f - f * Math.cos(a);
    const y1 = top - f * Math.sin(a);
    if ((x0 - x1) / (y1 - y0) > Math.tan(a)) lo = a;
    else hi = a;
  }
  return [[0, 0.6], [R - rho - 6, 0.4], [R - rho, 0], ...arc(R - rho, rho, rho, -Math.PI / 2, lo, 10).slice(1),
    ...arc(n + f, top, f, Math.PI + lo, Math.PI, 8)];
}

const neckTop = (d) => d.height - RIM_ABOVE_PORT - NS[d.joint].length - 7;

/** Offset a profile inwards by the wall thickness. */
function offsetProfile(profile, wall) {
  return profile.map(([r, y], i) => {
    const p = profile[Math.max(0, i - 1)];
    const q = profile[Math.min(profile.length - 1, i + 1)];
    const dr = q[0] - p[0];
    const dy = q[1] - p[1];
    const l = Math.hypot(dr, dy) || 1;
    return i === 0 ? [0, y + wall] : [Math.max(0, r - (dy / l) * wall), y + (dr / l) * wall];
  });
}

const vesselCache = new Map();
/** Profiles and volume table of a vessel, all in millimetres. */
export function vesselModel(anyId) {
  const itemId = baseId(anyId); // every maker shares one shape
  if (vesselCache.has(itemId)) return vesselCache.get(itemId);
  const d = DIMS[itemId];
  const outer = bodyProfile(d);
  const inner = offsetProfile(outer, d.wall);
  if (d.joint) {
    const j = NS[d.joint];
    const n = d.neck / 2;
    const port = d.height - RIM_ABOVE_PORT;
    const y0 = neckTop(d);
    const y1 = port - j.length;
    const rb = j.narrow / 2 + j.wall;
    outer.push([n, y0 + 2.6], [n - 0.4, y0 + 3.6], [n - 1.2, y0 + 4.3], [rb + 0.5, y0 + 5.2], [rb, y0 + 6]);
    inner.push([n - d.wall, y0 - 1], [j.narrow / 2, y1]);
  }
  // Cumulative volume of the bore, frustum by frustum (1000 mm3 = 1 mL).
  const table = [{ y: inner[0][1], mL: 0 }];
  for (let i = 1; i < inner.length; i++) {
    const [r0, a] = inner[i - 1];
    const [r1, b] = inner[i];
    if (b <= a) continue;
    const steps = Math.max(1, Math.ceil((b - a) / 0.5));
    for (let k = 1; k <= steps; k++) {
      const u = r0 + ((r1 - r0) * (k - 1)) / steps;
      const v = r0 + ((r1 - r0) * k) / steps;
      const dv = ((Math.PI * (b - a)) / steps / 3) * (u * u + u * v + v * v);
      table.push({ y: a + ((b - a) * k) / steps, mL: table[table.length - 1].mL + dv / 1000 });
    }
  }
  const model = {
    dims: d,
    outer,
    inner,
    brimVolume: table[table.length - 1].mL,
    levelFor(mL) {
      let i = 1;
      while (i < table.length - 1 && table[i].mL < mL) i++;
      const a = table[i - 1];
      const b = table[i];
      const t = b.mL > a.mL ? (mL - a.mL) / (b.mL - a.mL) : 0;
      return a.y + (b.y - a.y) * Math.min(1, Math.max(0, t));
    },
  };
  vesselCache.set(itemId, model);
  return model;
}

/* ------------------------------------------------------------------ */
/*  Printed markings                                                   */
/* ------------------------------------------------------------------ */

const INK = '#ffffff'; // white ceramic enamel
const INK_ON_FROST = '#24333d'; // white print would vanish on a ground zone
const FONT = 'Arial, Helvetica, sans-serif';
const PRINT_RES = 20; // canvas pixels per millimetre
const printCache = new Map();

/** Canvas print, w x h mm. draw(ctx, logo) works in mm with (0, 0) in the centre. */
function printMaterial(key, w, h, draw, res = PRINT_RES) {
  if (printCache.has(key)) return printCache.get(key);
  const c = document.createElement('canvas');
  c.width = Math.round(w * res);
  c.height = Math.round(h * res);
  const ctx = c.getContext('2d');
  ctx.setTransform(res, 0, 0, res, c.width / 2, c.height / 2);
  ctx.fillStyle = INK;
  ctx.strokeStyle = INK;
  ctx.textBaseline = 'middle';
  const tex = new THREE.CanvasTexture(c);
  tex.name = `print-${key}`;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 16; // the scale is mostly seen at an angle
  ctx.imageSmoothingQuality = 'high';
  const logo = (brand, x, y, bw, bh, color = INK) => {
    loadLogoInk(brand, color).then((ink) => {
      if (!ink) return;
      const k = Math.min(bw / ink.width, bh / ink.height);
      ctx.drawImage(ink, x - (ink.width * k) / 2, y - (ink.height * k) / 2, ink.width * k, ink.height * k);
      tex.needsUpdate = true;
    });
  };
  draw(ctx, logo);
  const mat = new THREE.MeshStandardMaterial({
    map: tex,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    roughness: 0.7,
    metalness: 0,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1,
  });
  mat.name = `print-${key}`;
  printCache.set(key, mat);
  return mat;
}

/** Curved patch: surf(u, v) returns the point (mm) under print coordinate u right, v up. */
function patchGeometry(w, h, surf, nu = 28, nv = 28) {
  const g = new THREE.PlaneGeometry(1, 1, nu, nv);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const [x, y, z] = surf(p.getX(i) * w, p.getY(i) * h);
    p.setXYZ(i, x * MM, y * MM, z * MM);
  }
  g.computeVertexNormals();
  return g;
}

function addPrint(group, key, w, h, surf, draw, res) {
  const mesh = addMesh(group, cached(`print:${key}`, () => patchGeometry(w, h, surf)), printMaterial(key, w, h, draw, res), ORDER.print);
  mesh.name = `print-${key}`;
  mesh.raycast = () => {};
  return mesh;
}

const LIFT = 0.12; // mm the print sits above the glass

/** Print surface that follows a turned profile, centred on the front (+Z) at height y0. */
function profileSurface(profile, y0) {
  const pts = [];
  let s = 0;
  profile.forEach(([r, y], i) => {
    if (i) s += Math.hypot(r - profile[i - 1][0], y - profile[i - 1][1]);
    pts.push({ r, y, s });
  });
  const lerpBy = (k, v) => {
    let i = 1;
    while (i < pts.length - 1 && pts[i][k] < v) i++;
    const a = pts[i - 1];
    const b = pts[i];
    const t = (v - a[k]) / (b[k] - a[k] || 1);
    return { r: a.r + (b.r - a.r) * t, y: a.y + (b.y - a.y) * t, s: a.s + (b.s - a.s) * t };
  };
  const mid = lerpBy('y', y0).s;
  return {
    /** Print coordinate (canvas y, downwards) of a real height on the glass. */
    yOf: (y) => mid - lerpBy('y', y).s,
    at: (u, v) => {
      const p = lerpBy('s', mid + v);
      const phi = u / p.r;
      return [Math.sin(phi) * (p.r + LIFT), p.y, Math.cos(phi) * (p.r + LIFT)];
    },
  };
}

const tubeSurface = (r, y0) => (u, v) => [Math.sin(u / r) * (r + LIFT), y0 + v, Math.cos(u / r) * (r + LIFT)];

function text(ctx, str, x, y, size, { align = 'center', weight = '' } = {}) {
  ctx.font = `${weight} ${size}px ${FONT}`;
  ctx.textAlign = align;
  ctx.fillText(str, x, y);
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

/** Every graduation of a vessel: volume, height on the glass, and whether it carries a number. */
const gradation = ({ from, to, step, label }, model) =>
  Array.from({ length: Math.round((to - from) / step) + 1 }, (_, i) => from + i * step)
    .map((mL) => ({ mL, y: model.levelFor(mL), major: mL % label === 0 }));

/** Tick marks with numbers, x to the right of a spine at sx. yOf gives the print height of a mark. */
function drawGradation(ctx, marks, yOf, { sx, tick, size, line }) {
  ctx.lineWidth = line;
  ctx.beginPath();
  ctx.moveTo(sx, yOf(marks[marks.length - 1].y));
  ctx.lineTo(sx, yOf(marks[0].y));
  for (const m of marks) {
    ctx.moveTo(sx - line / 2, yOf(m.y));
    ctx.lineTo(sx + tick * (m.major ? 1 : 0.55), yOf(m.y));
  }
  ctx.stroke();
  for (const m of marks) if (m.major) text(ctx, String(m.mL), sx + tick * 1.15, yOf(m.y), size, { align: 'left' });
}

/** Capacity and logo on the equator, with the volume scale to the right of them. */
function printRoundFlask(group, def, model) {
  const D = model.dims.od;
  const R = D / 2;
  const arcAt = (f) => R * Math.asin(2 * f); // projected offset (share of the width) to arc length
  const surf = profileSurface(model.outer, R * 0.94);
  addPrint(group, `${def.id}:row`, D * 0.98, 24, surf.at, (ctx, logo) => {
    const x0 = arcAt(-0.291);
    const x1 = arcAt(-0.037);
    let size = 9;
    ctx.font = `${size}px ${FONT}`;
    size *= (x1 - x0) / ctx.measureText(`${def.capacity} ml`).width;
    text(ctx, `${def.capacity} ml`, (x0 + x1) / 2, 0, size);
    const lw = arcAt(0.184) - arcAt(0.01);
    logo(def.brand, (arcAt(0.184) + arcAt(0.01)) / 2, 0, lw, lw);
  });
  const marks = gradation(model.dims.scale, model);
  const k = D / 85;
  const scale = addPrint(group, `${def.id}:scale`, 20 * k, R * 1.75, surf.at, (ctx) => {
    drawGradation(ctx, marks, surf.yOf, { sx: -4 * k, tick: 5 * k, size: 3.6 * k, line: 0.4 * k });
    text(ctx, 'ml', 2 * k, surf.yOf(marks[marks.length - 1].y) - 3.6 * k, 2.6 * k);
  });
  scale.rotation.y = 0.68;
  const n = model.dims.neck / 2;
  addPrint(group, `${def.id}:ns`, 24, 5, tubeSurface(n, neckTop(model.dims) - 5), (ctx) => {
    text(ctx, model.dims.joint, 0, 0, 3.6);
  });
}

/** Brand block on the left, volume scale on the right, as on the PYREX flasks. */
function printScaleVessel(group, def, model) {
  const d = model.dims;
  const k = d.od / 85;
  const marks = gradation(d.scale, model);
  const y0 = d.height * 0.4;
  const h = d.height * 0.78;
  const w = d.od * 0.92;
  const surf = profileSurface(model.outer, y0);
  addPrint(group, `${def.id}:scale`, w, h, surf.at, (ctx, logo) => {
    // a cone narrows upwards, so its block sits lower and closer to the middle
    const cone = !!d.joint;
    const lx = (cone ? -11.5 : -14.5) * k;
    const by = d.height * (cone ? 0.385 : 0.425);
    logo(def.brand, lx, surf.yOf(by) - 2 * k, (cone ? 14 : 17) * k, 13 * k); // room for a tall mark like DURAN's
    text(ctx, `${def.capacity} ml`, lx, surf.yOf(by - d.height * 0.065), 4.6 * k);
    const patchTop = surf.yOf(by - d.height * 0.1);
    ctx.globalAlpha = 0.86;
    roundRect(ctx, lx - 8.5 * k, patchTop, 17 * k, 8.6 * k, 1.1 * k);
    ctx.fill();
    ctx.globalAlpha = 1;
    text(ctx, d.joint || 'BORO 3.3', lx, patchTop + 11 * k, 2.7 * k);
    ctx.lineWidth = 0.28 * k;
    roundRect(ctx, lx - 8.5 * k, patchTop + 13.2 * k, 17 * k, 4 * k, 1 * k);
    ctx.stroke();
    text(ctx, `LOT CW-${def.capacity}`, lx, patchTop + 15.3 * k, 2.3 * k);
    // scale
    const sx = 1.5 * k;
    drawGradation(ctx, marks, surf.yOf, { sx, tick: 6.5 * k, size: 4.3 * k, line: 0.4 * k });
    text(ctx, 'APPROX', sx, surf.yOf(marks[marks.length - 1].y) - 2.4 * k, 1.8 * k, { align: 'left' });
  });
}

/* ------------------------------------------------------------------ */
/*  Liquids and bubbles                                                */
/* ------------------------------------------------------------------ */

function makeLiquidMesh(group) {
  const mat = new THREE.MeshPhysicalMaterial({
    color: 0x9fd8ff,
    transparent: true,
    opacity: 0.35,
    roughness: 0.12,
    metalness: 0,
    clearcoat: 0.6,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const mesh = new THREE.Mesh(new THREE.BufferGeometry(), mat);
  mesh.renderOrder = ORDER.liquid;
  mesh.visible = false;
  group.add(mesh);
  return mesh;
}

function makeBubbles(group, region, count = 12) {
  const bgroup = new THREE.Group();
  const geo = cached('bubble', () => new THREE.SphereGeometry(1, 8, 6));
  const spheres = [];
  for (let i = 0; i < count; i++) {
    const m = new THREE.Mesh(geo, MATERIALS.bubble);
    m.userData.seed = Math.random();
    m.userData.phase = Math.random();
    m.userData.speed = 0.35 + Math.random() * 0.45;
    m.userData.r = 0.004 + Math.random() * 0.007;
    m.userData.ox = (Math.random() - 0.5) * 2;
    m.userData.oz = (Math.random() - 0.5) * 2;
    m.scale.setScalar(0.01);
    m.raycast = () => {}; // decorative bubbles must never intercept bench clicks
    bgroup.add(m);
    spheres.push(m);
  }
  bgroup.visible = false;
  group.add(bgroup);
  return { group: bgroup, region, spheres };
}

/* ------------------------------------------------------------------ */
/*  Glass builders                                                     */
/* ------------------------------------------------------------------ */

function buildVessel(def) {
  const group = new THREE.Group();
  const shape = baseId(def.id);
  const model = vesselModel(shape);
  const d = model.dims;
  const portY = d.height - RIM_ABOVE_PORT;
  const at = (s, r) => ({ x: 0, y: portY - s, r, tx: 0, ty: 1 });
  let ports = [];
  if (d.joint) {
    addGlass(group, `${shape}:glass`, () => {
      const s = socketRings(at, d.joint);
      return [...turned(model.outer), ...s.outer, ...s.bore, ...turned(model.inner).reverse()];
    });
    addFrost(group, `${shape}:frost`, () => socketRings(at, d.joint).frost);
    ports = [makePort('socket', 'socket', d.joint, 0, portY, UP)];
  } else {
    const geo = cached(`${shape}:glass`, () => {
      const r = d.od / 2;
      const rim = [[r + 1.7, d.height - 0.9], [r + 1.6, d.height - 0.2], [r + 0.8, d.height], [r - 0.6, d.height - 1.2], [r - d.wall, d.height - 5]];
      return addSpout(ringGeometry([...turned(model.outer), ...turned(rim), ...turned(model.inner.slice(0, -2)).reverse()], 96), d);
    });
    addMesh(group, geo, MATERIALS.glass, ORDER.glass);
  }
  if (d.shape === 'sphere') printRoundFlask(group, def, model);
  else printScaleVessel(group, def, model);
  const liquid = makeLiquidMesh(group);
  const bubbles = d.joint
    ? makeBubbles(group, { y0: (d.wall + 3) * MM, y1: d.height * 0.4 * MM, radius: d.od * 0.33 * MM }, def.role === 'receiver' ? 8 : 12)
    : null;
  return { group, ports, liquid, liquidSpec: { model }, bubbles };
}

/** Pull the beaker rim out into a pour spout on the left side. */
function addSpout(geo, d) {
  const p = geo.attributes.position;
  const n = geo.attributes.normal;
  const pull = (x, y, z) => {
    const rise = Math.max(0, (y - (d.height - 13)) / 13);
    const off = Math.atan2(z, -x) / 0.34;
    return 6.5 * rise * rise * Math.exp(-off * off);
  };
  const e = 0.01;
  const v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    const [x, y, z] = [p.getX(i) / MM, p.getY(i) / MM, p.getZ(i) / MM];
    const at = pull(x, y, z);
    if (at < 0.005) continue;
    // bend the normal with the surface: n + grad(pull) * nx / (1 - dpull/dx)
    const gx = (pull(x + e, y, z) - pull(x - e, y, z)) / (2 * e);
    const gy = (pull(x, y + e, z) - pull(x, y - e, z)) / (2 * e);
    const gz = (pull(x, y, z + e) - pull(x, y, z - e)) / (2 * e);
    const k = n.getX(i) / Math.max(0.2, 1 - gx);
    v.set(n.getX(i) + gx * k, n.getY(i) + gy * k, n.getZ(i) + gz * k).normalize();
    n.setXYZ(i, v.x, v.y, v.z);
    p.setX(i, (x - at) * MM);
  }
  return geo;
}

function buildStillHead(def) {
  const d = DIMS.stillHead;
  const big = NS['NS 29/32'];
  const small = NS['NS 14/23'];
  const group = new THREE.Group();
  const rb = d.body / 2;
  const portY = d.height - RIM_ABOVE_PORT;
  const top = (s, r) => ({ x: 0, y: portY - s, r, tx: 0, ty: 1 });
  const bottom = (s, r) => ({ x: 0, y: big.length - s, r, tx: 0, ty: 1 });
  // Side arm: centre line measured on the photo, ending at the ARM slope.
  const side = { x: 43.4, y: big.length + 29.8 };
  const arm = onAxis(side.x, side.y, -ARM);
  const armR = d.arm / 2;

  addGlass(group, 'stillHead:body', () => {
    const s = socketRings(top, 'NS 14/23');
    const y0 = big.length;
    const outer = [
      [big.narrow / 2 - 0.7, 0], [big.narrow / 2 - 0.03, 0.7], [big.wide / 2 - 0.03, y0], [big.wide / 2 - 0.3, y0 + 1.5],
      [12.6, y0 + 4.2], [9.8, y0 + 7.2], [8.3, y0 + 10], [rb, y0 + 13.5], [rb, portY - small.length - 5],
    ];
    const inner = [
      [big.narrow / 2 - 1.8, 0], [big.wide / 2 - 1.9, y0 - 1], [11.2, y0 + 4], [8.5, y0 + 7.4], [rb - 1.1, y0 + 12.5], [rb - 1.1, portY - small.length - 5],
    ];
    return [...turned(outer), ...s.outer, ...s.bore, ...turned(inner).reverse(), ...turned([outer[0]])];
  });
  addGlass(group, 'stillHead:arm', () => {
    const dir = (x0, y0, x1, y1) => ({ tx: (x1 - x0) / Math.hypot(x1 - x0, y1 - y0), ty: (y1 - y0) / Math.hypot(x1 - x0, y1 - y0) });
    const bend = [[9.9, 61.9, 8.0], [13.8, 63.2, 6.9], [17.8, 64.6, armR], [21.5, 65.5, armR], [24.8, 65.7, armR], [28.5, 65.2, armR], [33, side.y + (side.x - 33) * Math.tan(ARM), armR]];
    const outer = [{ x: 0, y: 61.4, r: 9.4, tx: 1, ty: 0, onBody: rb }];
    bend.forEach(([x, y, r], i) => {
      const p = bend[Math.max(0, i - 1)];
      const q = bend[Math.min(bend.length - 1, i + 1)];
      outer.push({ x, y, r, ...(i === bend.length - 1 ? { tx: Math.cos(ARM), ty: -Math.sin(ARM) } : dir(p[0], p[1], q[0], q[1])) });
    });
    outer.push(arm(-3.5, armR), ...coneRings(arm, 'NS 14/23', 10, -0.62));
    return shell(outer, 1.1);
  });
  addFrost(group, 'stillHead:frost-top', () => socketRings(top, 'NS 14/23').frost);
  addFrost(group, 'stillHead:frost-bottom', () => coneFrost(bottom, 'NS 29/32'));
  addFrost(group, 'stillHead:frost-side', () => coneFrost(arm, 'NS 14/23'));

  addPrint(group, 'stillHead:top', 13, 4, tubeSurface(small.wide / 2 + small.wall + 0.1, portY - 11), (ctx) => {
    ctx.fillStyle = INK_ON_FROST;
    text(ctx, '14/23', 0, 0, 3.2);
  });
  addPrint(group, `${def.id}:brand`, 13, 13, tubeSurface(rb, big.length + 19), (ctx, logo) => {
    logo(def.brand, 0, -3, 9.5, 6);
    text(ctx, '29/32', 0, 3.4, 3);
  });
  const ports = [
    makePort('cone-bottom', 'cone', 'NS 29/32', 0, big.length, DOWN),
    makePort('socket-top', 'socket', 'NS 14/23', 0, portY, UP),
    makePort('cone-side', 'cone', 'NS 14/23', side.x, side.y, -ARM),
  ];
  return { group, ports };
}

function buildCondenser(def) {
  const d = DIMS.liebigCondenser;
  const group = new THREE.Group();
  const half = d.jacket / 2;
  const R = d.jacketOd / 2;
  const rt = d.tube / 2;
  const inlet = -half - d.inlet + RIM_ABOVE_PORT;
  const outlet = half + d.outlet;
  const line = onAxis(0, 0, 0);
  const sock = (s, r) => line(inlet + s, r);
  const cone = (s, r, extra) => line(outlet + s, r, extra);

  addGlass(group, 'condenser:tube', () => {
    const s = socketRings(sock, 'NS 14/23');
    const outer = [
      ...s.outer.slice().reverse(), sock(27, 7.1), sock(32, rt), line(-half, rt), line(half - 1, rt), line(half + 1.5, 7.3), line(half + 5, 6.5),
      line(half + 10, 5.9), line(half + 16, 6.3), line(half + 20, 7.0), ...coneRings(cone, 'NS 14/23', d.tip, -0.7),
    ];
    const bore = [];
    for (const p of outer.slice(s.outer.length)) bore.push({ ...p, r: p.r - 1.1 });
    return [...outer, ...bore.reverse(), ...s.bore.slice().reverse(), outer[0]];
  });
  addGlass(group, 'condenser:jacket', () => {
    const end = (sign) => [
      line(sign * half, rt + 0.6), line(sign * (half - 0.8), 8.6), line(sign * (half - 2.6), 10.1), line(sign * (half - 5), 10.9),
      line(sign * (half - 8), 11.1), line(sign * (half - 11), 10.9), line(sign * (half - 14.5), 10.2), line(sign * (half - 17), R),
    ];
    return shell([...end(-1), ...end(1).reverse()], 1.1);
  });
  for (const [i, x] of [-(half - 8), half - 8].entries()) {
    addGlass(group, `condenser:hose${i}`, () => {
      const up = onAxis(x, 0, UP);
      const rings = [up(0, 5.2, { onBody: 11 }), up(12.6, 4.1), up(15, 3.5), up(23, 3.4)];
      for (let k = 0; k < 4; k++) rings.push(up(23.6 + k * 3.4, 4.75), up(26.2 + k * 3.4, 3.75));
      rings.push(up(37.2, 3.2));
      return shell(rings, 1);
    }, 32);
  }
  addFrost(group, 'condenser:frost-in', () => socketRings(sock, 'NS 14/23').frost);
  addFrost(group, 'condenser:frost-out', () => coneFrost(cone, 'NS 14/23'));

  // Print reads along the tube on its front.
  const along = (r, x0) => (u, v) => [x0 + u, Math.sin(v / r) * (r + LIFT), Math.cos(v / r) * (r + LIFT)];
  addPrint(group, `${def.id}:brand`, 62, 11, along(R, 0), (ctx, logo) => {
    logo(def.brand, -14, 0, 26, 8);
    text(ctx, '200 mm', 14, 0, 4.4);
  });
  addPrint(group, 'condenser:ns', 12, 3.4, along(6.4, half + 12), (ctx) => text(ctx, 'NS 14/23', 0, 0, 2.5));
  const ports = [
    makePort('socket-in', 'socket', 'NS 14/23', inlet, 0, Math.PI),
    makePort('cone-out', 'cone', 'NS 14/23', outlet, 0, 0),
  ];
  return { group, ports };
}

/** Receiving adapter (alonž): tilted socket, bulb and bend, straight stem, NS 14/23 cone. */
function buildAdapter(def) {
  const d = DIMS.receivingAdapter;
  const j = NS['NS 14/23'];
  const group = new THREE.Group();
  const coneY = 8 + j.length;
  const port = { x: -d.reach, y: d.height - 0.5 };
  const sock = onAxis(port.x, port.y, -ARM);
  const stem = onAxis(0, coneY, DOWN);
  const rs = d.tube / 2;

  addGlass(group, 'adapter:glass', () => {
    const s = socketRings(sock, 'NS 14/23');
    const start = sock(j.length + 1, 7.3);
    const R = (0 - start.x) / (1 - Math.sin(ARM));
    const outer = s.outer.slice().reverse();
    const n = 18;
    for (let i = 1; i <= n; i++) {
      const h = -ARM - ((Math.PI / 2 - ARM) * i) / n;
      const t = i / n;
      const r = t < 0.22 ? 7.3 + 1.9 * Math.sin((t / 0.22) * (Math.PI / 2)) : rs + (9.2 - rs) * Math.pow(Math.cos(((t - 0.22) / 0.78) * (Math.PI / 2)), 1.25);
      outer.push({ x: start.x + R * (-Math.sin(h) - Math.sin(ARM)), y: start.y - R * (Math.cos(ARM) - Math.cos(h)), r, tx: Math.cos(h), ty: Math.sin(h) });
    }
    outer.push(stem(-12, rs), stem(-8, rs + 0.9), stem(-4, 5.6), stem(-2, 6.8), ...coneRings(stem, 'NS 14/23', 8, -0.9));
    const bore = outer.slice(s.outer.length).map((p) => ({ ...p, r: p.r - 0.9 }));
    return [...outer, ...bore.reverse(), ...s.bore.slice().reverse(), outer[0]];
  });
  addGlass(group, 'adapter:nipple', () => {
    const out = onAxis(0, coneY + 25, 0);
    const rings = [out(0, 2.1, { onBody: rs }), out(5, 1.9), out(8, 1.8)];
    for (let k = 0; k < 3; k++) rings.push(out(8.4 + k * 2.6, 2.6), out(10.6 + k * 2.6, 2));
    return shell(rings, 0.7);
  }, 28);
  addFrost(group, 'adapter:frost-in', () => socketRings(sock, 'NS 14/23').frost);
  addFrost(group, 'adapter:frost-out', () => coneFrost(stem, 'NS 14/23'));
  const mid = sock(12, 0);
  const rp = 7.9;
  addPrint(group, `${def.id}:brand`, 14, 7, (u, v) => {
    const y = Math.sin(v / rp) * (rp + LIFT);
    return [mid.x + mid.tx * u - mid.ty * y, mid.y + mid.ty * u + mid.tx * y, Math.cos(v / rp) * (rp + LIFT)];
  }, (ctx, logo) => {
    ctx.fillStyle = INK_ON_FROST;
    logo(def.brand, 0, -1.6, 12, 3, INK_ON_FROST);
    text(ctx, '14/23', 0, 1.9, 2.5);
  });
  const ports = [
    makePort('socket-in', 'socket', 'NS 14/23', port.x, port.y, Math.PI - ARM),
    makePort('cone-out', 'cone', 'NS 14/23', 0, coneY, DOWN),
  ];
  return { group, ports };
}

function buildColumn(def) {
  const d = DIMS.vigreuxColumn;
  const j = NS['NS 29/32'];
  const group = new THREE.Group();
  const r = d.tube / 2;
  const base = j.length;
  const portY = base + d.length + j.length;
  const top = (s, rr) => ({ x: 0, y: portY - s, r: rr, tx: 0, ty: 1 });
  const bottom = (s, rr) => ({ x: 0, y: base - s, r: rr, tx: 0, ty: 1 });
  addGlass(group, 'column:glass', () => {
    const s = socketRings(top, 'NS 29/32');
    const outer = [[j.narrow / 2 - 0.7, 0], [j.narrow / 2 - 0.03, 0.7], [j.wide / 2 - 0.03, base], [j.wide / 2 - 0.4, base + 2], [r + 0.8, base + 5], [r, base + 9], [r, portY - j.length - 10], [r + 1, portY - j.length - 6], [j.narrow / 2 + j.wall - 0.3, portY - j.length - 2]];
    const inner = [[j.narrow / 2 - 1.8, 0], [j.wide / 2 - 1.9, base], [r - 1.3, base + 8], [r - 1.3, portY - j.length - 9]];
    return [...turned(outer), ...s.outer, ...s.bore, ...turned(inner).reverse(), ...turned([outer[0]])];
  });
  // Vigreux indentations: rings of glass points sloping down into the vapour path.
  const spikes = cached('column:spikes', () => {
    const parts = [];
    for (let i = 0; i < 13; i++) {
      for (let k = 0; k < 3; k++) {
        const g = new THREE.ConeGeometry(2.3 * MM, 11 * MM, 12, 1, true);
        g.rotateZ(Math.PI / 2 + 0.5);
        g.translate(-(r - 6) * MM, -2.6 * MM, 0);
        g.rotateY((k * 2 * Math.PI) / 3 + i * 1.05);
        g.translate(0, (base + 20 + i * 13.2) * MM, 0);
        parts.push(g);
      }
    }
    return mergeGeometries(parts);
  });
  addMesh(group, spikes, MATERIALS.glass, ORDER.glass);
  addFrost(group, 'column:frost-top', () => socketRings(top, 'NS 29/32').frost);
  addFrost(group, 'column:frost-bottom', () => coneFrost(bottom, 'NS 29/32'));
  // printed on the plain length above the last row of points
  addPrint(group, `${def.id}:brand`, 20, 9, tubeSurface(r, base + 186), (ctx, logo) => {
    logo(def.brand, 0, -1.9, 12.5, 4);
    text(ctx, '29/32', 0, 2.4, 3);
  });
  return { group, ports: [makePort('cone-bottom', 'cone', 'NS 29/32', 0, base, DOWN), makePort('socket-top', 'socket', 'NS 29/32', 0, portY, UP)] };
}

function buildStopper(def) {
  const j = NS['NS 29/32'];
  const group = new THREE.Group();
  const base = j.length;
  const bottom = (s, r) => ({ x: 0, y: base - s, r, tx: 0, ty: 1 });
  addGlass(group, 'stopper:glass', () => turned([
    [0, 0.6], [j.narrow / 2 - 1, 0], [j.narrow / 2 - 0.03, 0.8], [j.wide / 2 - 0.03, base], [j.wide / 2 - 1.6, base + 1.5], [12, base + 5], [12.5, base + 7],
    [18.5, base + 8.5], [19.2, base + 10], [19.2, base + 18], [18, base + 20], [0, base + 20.6],
  ]));
  addFrost(group, 'stopper:frost', () => coneFrost(bottom, 'NS 29/32'));
  addPrint(group, `${def.id}:brand`, 18, 8.5, tubeSurface(19.2, base + 14), (ctx, logo) => {
    logo(def.brand, 0, -1.9, 15, 3.6);
    text(ctx, 'NS 29/32', 0, 2.3, 3);
  });
  return { group, ports: [makePort('cone', 'cone', 'NS 29/32', 0, base, DOWN)] };
}

/* ------------------------------------------------------------------ */
/*  Hardware                                                           */
/* ------------------------------------------------------------------ */

function nameplate(group, brand, title, sub, w, x, y, z, ink) {
  const map = brandPlate(brand, title, sub, ink);
  const mat = new THREE.MeshStandardMaterial({ map, transparent: true, depthWrite: false, roughness: 0.5 });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, w * 0.6), mat);
  mesh.position.set(x, y, z);
  group.add(mesh);
  return mesh;
}

/** Woven glass-fibre heating cloth with the heating wire stitched through it. */
let clothMaps = null;
function heatingCloth() {
  if (clothMaps) return clothMaps;
  const canvas = (draw) => {
    const c = document.createElement('canvas');
    c.width = c.height = 512;
    draw(c.getContext('2d'));
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.wrapS = THREE.RepeatWrapping;
    t.repeat.set(4, 1);
    return t;
  };
  const wires = (ctx) => {
    for (let y = 24; y < 512; y += 44) {
      ctx.beginPath();
      for (let x = 0; x <= 512; x += 8) ctx.lineTo(x, y + Math.sin((x / 64) * Math.PI) * 9);
      ctx.stroke();
    }
  };
  clothMaps = {
    map: canvas((ctx) => {
      ctx.fillStyle = '#d9d2c4';
      ctx.fillRect(0, 0, 512, 512);
      for (let y = 0; y < 512; y += 8) for (let x = 0; x < 512; x += 8) {
        ctx.fillStyle = (x + y) % 16 ? 'rgba(80,66,48,0.36)' : 'rgba(255,250,240,0.4)';
        ctx.fillRect(x, y, 7, 7);
      }
      ctx.strokeStyle = 'rgba(60,40,24,0.7)';
      ctx.lineWidth = 5;
      wires(ctx);
    }),
    emissiveMap: canvas((ctx) => {
      ctx.fillStyle = '#4a3a30';
      ctx.fillRect(0, 0, 512, 512);
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 8;
      wires(ctx);
    }),
  };
  return clothMaps;
}

/** Printed control panel of the mantle, 0.38 x 0.34 model units. */
let mantlePanel = null;
function mantlePanelMaterial() {
  if (mantlePanel) return mantlePanel;
  const c = document.createElement('canvas');
  c.width = 760;
  c.height = 680;
  const ctx = c.getContext('2d');
  ctx.setTransform(2000, 0, 0, -2000, 380, 340); // model units, y up
  const label = (str, x, y, size) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(0.001, -0.001);
    ctx.font = `600 ${size * 1000}px ${FONT}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(str, 0, 0);
    ctx.restore();
  };
  ctx.fillStyle = '#e9ecec';
  ctx.fillRect(-0.19, -0.17, 0.38, 0.34);
  ctx.fillStyle = ctx.strokeStyle = '#1a2026';
  for (let i = 0; i <= 20; i++) {
    const a = MANTLE_DIAL.angle(i / 20);
    const [cos, sin] = [Math.cos(a), Math.sin(a)];
    ctx.lineWidth = i % 2 ? 0.0014 : 0.0028;
    ctx.beginPath();
    ctx.moveTo(MANTLE_DIAL.x + cos * 0.064, MANTLE_DIAL.y + sin * 0.064);
    ctx.lineTo(MANTLE_DIAL.x + cos * (i % 2 ? 0.071 : 0.076), MANTLE_DIAL.y + sin * (i % 2 ? 0.071 : 0.076));
    ctx.stroke();
    if (i % 2 === 0) label(String(i / 2), MANTLE_DIAL.x + cos * 0.089, MANTLE_DIAL.y + sin * 0.089, 0.019);
  }
  label('POWER', -0.142, 0.142, 0.015);
  label('HEAT', -0.068, 0.142, 0.015);
  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 8;
  mantlePanel = new THREE.MeshStandardMaterial({ map, roughness: 0.5 });
  return mantlePanel;
}
/** Where the power dial sits on the panel, and the angle of its pointer for 0..1. */
const MANTLE_DIAL = { x: 0.082, y: 0.03, angle: (p) => Math.PI * (1.25 - 1.5 * p) };

/**
 * Heating mantle after the Electrothermal EM series: a tapered moulded tub with an
 * aluminium rim and a console with neon lamps, a rocker switch and a power dial.
 */
function buildMantle(def) {
  const group = new THREE.Group();
  const rimY = (NEST.bottom + NEST.rim) * MM;
  const rimR = NEST.rimRadius * MM;
  const nestR = NEST.radius * MM;
  const consoleAt = { y: 0.262, z: 0.5215, rx: -0.0973 };
  addModel(group, 'mantle', (k) => {
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
      k.cyl(MATERIALS.rubber, 0.03, 0.034, 0.03, Math.cos(a) * 0.36, 0.015, Math.sin(a) * 0.36, { seg: 20 });
    }
    // pale base tray, tapered tub, rolled shoulder and the metal ring around the nest
    k.lathe(MAT.whitePlastic, [[0, 0.028], [0.43, 0.028], [0.452, 0.04], [0.458, 0.1], [0.45, 0.106], [0, 0.106]], { seg: 80 });
    const shoulder = Array.from({ length: 11 }, (_, i) => [0.36 + 0.04 * Math.cos((i / 10) * Math.PI / 2), rimY - 0.04 + 0.04 * Math.sin((i / 10) * Math.PI / 2)]);
    k.lathe(MAT.mantleBlue, [[0.44, 0.106], [0.452, 0.112], [0.452, 0.15], [0.444, 0.16], ...shoulder, [0.262, rimY], [0.258, rimY - 0.006]], { seg: 80 });
    k.lathe(MAT.steel, [[0.262, rimY - 0.012], [0.256, rimY + 0.003], [rimR + 0.012, rimY + 0.003], [rimR + 0.002, rimY - 0.005], [rimR + 0.002, rimY - 0.04]], { seg: 80 });
    for (let i = 0; i < 40; i++) {
      const a = (i / 40) * Math.PI * 2;
      if (Math.cos(a) > 0.6) continue; // behind the console
      k.box(MAT.graphite, 0.012, 0.036, 0.004, Math.sin(a) * 0.4555, 0.07, Math.cos(a) * 0.4555, { r: 0.002, ry: a });
    }
    // console
    k.prism(MAT.whitePlastic, [[0.3, 0.03], [0.552, 0.03], [0.548, 0.075], [0.3, 0.075]], 0.47, { bevel: 0.008 });
    k.prism(MAT.mantleBlue, [[0.28, 0.07], [0.54, 0.07], [0.5, 0.47], [0.44, 0.5], [0.28, 0.5]], 0.45, { bevel: 0.014 });
    for (const x of [-0.17, 0.17]) k.cyl(MAT.graphite, 0.01, 0.01, 0.008, x, 0.053, 0.551, { axis: 'z', seg: 16 });
    k.at(consoleAt, () => {
      k.lathe(MAT.graphite, [[0.05, 0], [0.05, 0.006], [0.046, 0.008], [0, 0.008]], { x: MANTLE_DIAL.x, y: MANTLE_DIAL.y, z: 0.006, rx: Math.PI / 2 });
      for (const x of [-0.142, -0.068]) k.lathe(MAT.steel, [[0.021, 0], [0.021, 0.006], [0.016, 0.009]], { x, y: 0.108, z: 0.006, rx: Math.PI / 2, seg: 28 });
      k.box(MATERIALS.rubber, 0.05, 0.078, 0.01, -0.142, 0.03, 0.008, { r: 0.003 });
    });
    // mains cable at the back
    k.cyl(MATERIALS.rubber, 0.022, 0.022, 0.05, 0.12, 0.066, -0.455, { axis: 'z', seg: 16 });
    k.tube(MATERIALS.rubber, [[0.12, 0.066, -0.47], [0.12, 0.05, -0.55], [0.17, 0.014, -0.62], [0.27, 0.012, -0.64]], 0.011, { seg: 8 });
  });
  const panel = new THREE.Group();
  panel.position.set(0, consoleAt.y, consoleAt.z);
  panel.rotation.x = consoleAt.rx;
  group.add(panel);
  const face = new THREE.Mesh(cached('mantle:face', () => new THREE.PlaneGeometry(0.38, 0.34)), mantlePanelMaterial());
  face.position.z = 0.006;
  panel.add(face);
  nameplate(panel, def.brand, 'Heating mantle', '450 °C, 230 V', 0.17, -0.088, -0.105, 0.0075, '#12263a');

  const knob = new THREE.Group(); // pointer up at rotation 0
  knob.position.set(MANTLE_DIAL.x, MANTLE_DIAL.y, 0.012);
  addModel(knob, 'mantle:knob', (k) => {
    k.lathe(MAT.capBlack, [[0.046, 0], [0.046, 0.012], [0.04, 0.018], [0.037, 0.05], [0.033, 0.055], [0, 0.055]], { rx: Math.PI / 2, seg: 40 });
    for (let i = 0; i < 18; i++) {
      const a = (i / 18) * Math.PI * 2;
      k.box(MAT.capBlack, 0.006, 0.006, 0.034, Math.cos(a) * 0.0385, Math.sin(a) * 0.0385, 0.034, { r: 0.002, rz: a });
    }
    k.box(MAT.paper, 0.006, 0.036, 0.003, 0, 0.018, 0.0555, { r: 0 });
    k.box(MAT.paper, 0.006, 0.004, 0.012, 0, 0.0445, 0.007, { r: 0 });
  });
  const rocker = new THREE.Group();
  rocker.position.set(-0.142, 0.03, 0.012);
  addModel(rocker, 'mantle:rocker', (k) => {
    k.box(MAT.capBlack, 0.036, 0.062, 0.018, 0, 0, 0, { r: 0.004 });
    k.box(MAT.paper, 0.003, 0.014, 0.001, 0, 0.018, 0.0092, { r: 0 });
    k.add(MAT.paper, new THREE.TorusGeometry(0.0065, 0.0012, 6, 20), { y: -0.018, z: 0.0092 });
  });
  const lamp = (x, colour) => {
    const mat = new THREE.MeshStandardMaterial({ color: 0x5a4a40, emissive: colour, emissiveIntensity: 0, roughness: 0.25 });
    const m = new THREE.Mesh(cached('mantle:lamp', () => new THREE.SphereGeometry(0.016, 20, 14)), mat);
    m.scale.z = 0.6;
    m.position.set(x, 0.108, 0.012);
    panel.add(m);
    return mat;
  };
  const powerLamp = lamp(-0.142, 0x59ff7a);
  const ledMat = lamp(-0.068, 0xff7a1c);
  panel.add(knob, rocker);

  // heating cloth: the cup itself
  const glowMat = new THREE.MeshStandardMaterial({ ...heatingCloth(), color: 0x2a1608, emissive: 0xff7a1c, emissiveIntensity: 0.05, roughness: 0.95, metalness: 0, side: THREE.DoubleSide });
  const cup = cached('mantle:cup', () => {
    const pts = [];
    const cy = NEST.bottom * MM + nestR;
    const end = Math.asin((rimY - cy) / nestR);
    for (let i = 0; i <= 20; i++) {
      const a = -Math.PI / 2 + ((end + Math.PI / 2) * i) / 20;
      pts.push(new THREE.Vector2(Math.max(0.0005, Math.cos(a) * nestR), cy + Math.sin(a) * nestR - 0.002));
    }
    return new THREE.LatheGeometry(pts, 48);
  });
  group.add(new THREE.Mesh(cup, glowMat));

  const setMantle = ({ on, power }) => {
    knob.rotation.z = MANTLE_DIAL.angle(power) - Math.PI / 2;
    rocker.rotation.x = on ? -0.16 : 0.16;
    powerLamp.emissiveIntensity = on ? 1.6 : 0;
  };
  setMantle({ on: false, power: 0.7 });
  const controls = [
    { id: 'mantleSwitch', parent: panel, pos: [-0.142, 0.03, 0.03], size: [0.064, 0.09, 0.05] },
    { id: 'mantleDial', parent: panel, pos: [MANTLE_DIAL.x, MANTLE_DIAL.y, 0.04], size: [0.14, 0.14, 0.07] },
  ];
  return { group, ports: [], glowMat, ledMat, setMantle, controls };
}

/** Burette on its stand. The stand is behind the tube, so a flask fits under the tip. */
function buildBurette(def) {
  const group = new THREE.Group();
  const B = BURETTE;
  const rodZ = B.rodZ * MM;
  const cockY = B.cock * MM;
  addModel(group, 'burette:stand', (k) => {
    k.box(MATERIALS.castIron, 0.8, 0.04, 0.46, 0, 0.026, rodZ - 0.1, { r: 0.012 });
    for (const x of [-0.35, 0.35]) for (const z of [-0.28, 0.08]) k.cyl(MATERIALS.rubber, 0.024, 0.028, 0.008, x, 0.004, rodZ + z, { seg: 16 });
    k.cyl(MAT.steel, 0.034, 0.042, 0.03, 0, 0.058, rodZ);
    k.cyl(MAT.steel, 0.022, 0.022, 2.96, 0, 1.52, rodZ, { seg: 24 });
    // two sprung holders on boss heads
    for (const y of [1.55, 2.6]) {
      k.box(MATERIALS.zinc, 0.075, 0.08, 0.075, 0, y, rodZ, { r: 0.012 });
      k.cyl(MAT.steel, 0.01, 0.01, 0.05, 0.06, y, rodZ, { axis: 'x', seg: 12 });
      k.box(MAT.steel, 0.008, 0.05, 0.02, 0.088, y, rodZ, { r: 0.003 });
      k.cyl(MAT.steel, 0.011, 0.011, -rodZ - 0.05, 0, y, (rodZ - 0.05) / 2, { axis: 'z', seg: 14 });
      k.add(MATERIALS.vinyl, latheGeometry([[0.0395, -0.018], [0.05, -0.018], [0.05, 0.018], [0.0395, 0.018], [0.0395, -0.018]], 36, 0.5, 5.3), { y });
    }
  });
  addGlass(group, 'burette:tube', () => shell(turned([
    [1.6, B.tip], [2.4, B.tip + 11], [2.8, B.cock - 9], [2.8, B.cock + 9], [B.r - 1, B.full - 9], [B.r, B.full - 5], [B.r, B.zero + 14], [B.r + 0.5, B.zero + 17], [12, B.zero + 28], [12.4, B.zero + 31],
  ]), B.wall), 36);
  const barrel = new THREE.Mesh(cached('burette:barrel', () => new THREE.CylinderGeometry(0.036, 0.036, 0.1, 24).rotateX(Math.PI / 2)), MATERIALS.frost);
  barrel.position.y = cockY;
  group.add(barrel);
  const tap = new THREE.Group(); // PTFE plug with its lever: across the tube is closed
  tap.position.y = cockY;
  addModel(tap, 'burette:tap', (k) => {
    k.cyl(MAT.whitePlastic, 0.02, 0.024, 0.15, 0, 0, 0.012, { axis: 'z', seg: 24 });
    k.box(MAT.cobalt, 0.16, 0.03, 0.022, 0, 0, 0.094, { r: 0.008 });
  });
  group.add(tap);
  // 0 at the top, 50 above the stopcock; the bore is cylindrical, so the scale is linear
  const mid = (B.zero + B.full) / 2;
  const yOf = (mL) => mid - (B.full + ((B.zero - B.full) * (50 - mL)) / 50);
  addPrint(group, 'burette:scale', 17, B.zero - B.full + 12, tubeSurface(B.r, mid), (ctx) => {
    for (let i = 0; i <= 500; i++) {
      const len = i % 10 === 0 ? 5 : i % 5 === 0 ? 3.4 : 2;
      ctx.lineWidth = i % 10 === 0 ? 0.24 : 0.15;
      ctx.beginPath();
      ctx.moveTo(-3, yOf(i / 10));
      ctx.lineTo(-3 + len, yOf(i / 10));
      ctx.stroke();
    }
    for (let mL = 0; mL <= 50; mL++) text(ctx, String(mL), 2.6, yOf(mL), 3, { align: 'left' });
  }, 10);
  addPrint(group, `${def.id}:brand`, 9, 40, (u, v) => tubeSurface(B.r, B.zero - 60)(u - 10, v), (ctx, logo) => {
    ctx.save();
    ctx.rotate(-Math.PI / 2);
    text(ctx, '50 ml  B  ±0,1', -8, 0, 3);
    ctx.restore();
    logo(def.brand, 0, -12, 8, 8);
  });
  const liqMat = new THREE.MeshPhysicalMaterial({ color: 0x9fd8ff, transparent: true, opacity: 0.45, roughness: 0.1, depthWrite: false });
  const column = (r, mat) => {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(r * MM, r * MM, 1, 20), mat);
    m.renderOrder = ORDER.liquid;
    m.visible = false;
    m.raycast = () => {};
    group.add(m);
    return m;
  };
  const liq = column(B.r - B.wall - 0.1, liqMat);
  const stream = column(0.7, MAT.stream);
  const span = (mesh, from, to) => {
    mesh.scale.y = Math.max(0.001, to - from);
    mesh.position.y = (from + to) / 2;
  };
  /** Level, tap position (0..1), and how far down the liquid runs, in world units, while it flows. */
  const setBurette = (volume, open, runsTo = null) => {
    liq.visible = volume > 0.02;
    span(liq, (B.full - 6) * MM, (B.full + ((B.zero - B.full) * volume) / 50) * MM);
    tap.rotation.z = open * (Math.PI / 2);
    stream.visible = runsTo != null;
    if (stream.visible) {
      stream.scale.x = stream.scale.z = 0.5 + open;
      span(stream, runsTo / GLASS_SCALE, B.tip * MM);
    }
  };
  const controls = [
    { id: 'stopcock', parent: group, pos: [0, cockY, 0.07], size: [0.2, 0.2, 0.12] },
    { id: 'buretteFill', parent: group, pos: [0, (B.zero + 26) * MM, 0], size: [0.16, 0.12, 0.16] },
  ];
  return { group, ports: [], setBurette, controls };
}

function buildRetortStand(def) {
  const group = new THREE.Group();
  const [rodZ, rodTop] = [STAND.rodZ / GLASS_SCALE, STAND.rodTop / GLASS_SCALE];
  addModel(group, 'retort-stand', (k) => {
    // cast base: a plate with a raised rim, and a boss for the rod
    k.box(MATERIALS.castIron, 0.66, 0.028, 0.42, 0, 0.02, 0, { r: 0.012 });
    k.box(MATERIALS.castIron, 0.6, 0.012, 0.36, 0, 0.034, 0, { r: 0.006 });
    for (const x of [-0.285, 0.285]) for (const z of [-0.165, 0.165]) k.cyl(MATERIALS.rubber, 0.022, 0.026, 0.01, x, 0.005, z, { seg: 20 });
    k.lathe(MATERIALS.castIron, [[0.05, 0.036], [0.044, 0.05], [0.034, 0.066], [0.03, 0.07], [0, 0.07]], { z: rodZ });
    k.cyl(MAT.steel, 0.031, 0.031, 0.014, 0, 0.077, rodZ, { seg: 6 });
    k.cyl(MAT.steel, 0.02, 0.02, rodTop - 0.06, 0, (rodTop + 0.06) / 2 - 0.006, rodZ, { seg: 32 });
    k.lathe(MAT.cobalt, [[0.0205, rodTop - 0.03], [0.023, rodTop - 0.028], [0.023, rodTop - 0.008], [0.015, rodTop], [0, rodTop]], { z: rodZ, seg: 28 });
  });
  nameplate(group, def.brand, 'Retort stand', '60 cm rod', 0.17, 0, 0.0406, 0.055).rotation.x = -Math.PI / 2;
  return { group, ports: [] };
}

/** Clamp: the boss head at the origin sits on the rod, the arm runs along +X to the jaw. */
function buildClamp() {
  const group = new THREE.Group();
  addModel(group, 'clamp:boss', (k) => {
    // body with an open throat around the rod, and a second one for the arm
    k.box(MATERIALS.zinc, 0.024, 0.08, 0.078, -0.033, 0, 0, { r: 0.008 });
    k.box(MATERIALS.zinc, 0.068, 0.08, 0.022, -0.008, 0, -0.031, { r: 0.008 });
    k.box(MATERIALS.zinc, 0.03, 0.08, 0.078, 0.036, 0, 0, { r: 0.008 });
    // wing screws: one on the rod, one on the arm
    k.cyl(MAT.steel, 0.009, 0.009, 0.046, 0, 0, 0.042, { axis: 'z', seg: 16 });
    k.cyl(MAT.steel, 0.014, 0.014, 0.012, 0, 0, 0.066, { axis: 'z', seg: 20 });
    k.box(MAT.steel, 0.052, 0.018, 0.007, 0, 0, 0.074, { r: 0.0034, rz: 0.5 });
    k.cyl(MAT.steel, 0.009, 0.009, 0.03, 0.036, 0.05, 0, { seg: 16 });
    k.cyl(MAT.steel, 0.014, 0.014, 0.012, 0.036, 0.066, 0, { seg: 20 });
    k.box(MAT.steel, 0.052, 0.007, 0.018, 0.036, 0.074, 0, { r: 0.0034, ry: 0.7 });
  });
  const arm = new THREE.Mesh(cached('clamp:arm', () => new THREE.CylinderGeometry(0.0115, 0.0115, 1, 20)), MAT.steel);
  arm.rotation.z = Math.PI / 2;
  const wrist = new THREE.Group(); // hinge between arm and jaw, with the screw that closes the fingers
  addModel(wrist, 'clamp:wrist', (k) => {
    k.cyl(MATERIALS.zinc, 0.017, 0.017, 0.04, -0.03, 0, 0, { axis: 'x', seg: 20 });
    k.box(MATERIALS.zinc, 0.026, 0.034, 0.05, -0.004, 0, 0, { r: 0.008 });
    k.cyl(MAT.steel, 0.006, 0.006, 0.075, -0.004, 0, 0.01, { axis: 'z', seg: 12 });
    k.box(MAT.steel, 0.008, 0.032, 0.006, -0.004, 0, 0.05, { r: 0.003 });
  });
  const jaw = new THREE.Group();
  const steel = new THREE.Mesh(new THREE.BufferGeometry(), MATERIALS.zinc);
  const pad = new THREE.Mesh(new THREE.BufferGeometry(), MATERIALS.vinyl);
  jaw.add(steel, pad);
  group.add(arm, wrist, jaw);
  // two curved fingers, open on the side facing away from the arm
  const fingers = (inner, outer, h, from, to) => cached(`jaw:${inner.toFixed(4)}:${h}`, () => {
    const c = Math.min(0.003, (outer - inner) / 3);
    const section = [[inner, -h + c], [inner + c, -h], [outer - c, -h], [outer, -h + c], [outer, h - c], [outer - c, h], [inner + c, h], [inner, h - c], [inner, -h + c]];
    const back = -Math.PI / 2; // lathe angle that points along -X
    return mergeGeometries([[back + from, to - from], [back - to, to - from]].map(([start, span]) => latheGeometry(section, 18, start, span)));
  });
  const up = new THREE.Vector3(0, 1, 0);
  const poseArm = ({ reach, radius, axis }) => {
    steel.geometry = fingers(radius + 0.0085, radius + 0.0165, 0.0125, 0.02, 2.3);
    pad.geometry = fingers(radius + 0.0005, radius + 0.009, 0.017, 0.3, 2.38);
    jaw.position.x = reach;
    jaw.quaternion.setFromUnitVectors(up, axis);
    const length = Math.max(0.02, reach - radius - 0.018);
    wrist.position.x = length;
    arm.scale.y = length;
    arm.position.x = length / 2;
  };
  poseArm({ reach: REACH.rest / GLASS_SCALE, radius: OPEN_JAW / GLASS_SCALE, axis: up });
  return { group, ports: [], poseArm };
}

/** Scissor lab jack; setHeight moves the platform. */
function buildLabJack(def) {
  const group = new THREE.Group();
  addModel(group, 'jack:base', (k) => {
    k.box(MAT.enamel, 0.36, 0.018, 0.3, 0, 0.014, 0, { r: 0.006 });
    for (const x of [-0.15, 0.15]) for (const z of [-0.12, 0.12]) k.cyl(MATERIALS.rubber, 0.016, 0.018, 0.006, x, 0.003, z, { seg: 16 });
    for (const z of [-0.138, 0.138]) k.box(MAT.enamel, 0.34, 0.036, 0.008, 0, 0.036, z, { r: 0.003 });
  });
  const plate = new THREE.Group();
  addModel(plate, 'jack:plate', (k) => {
    k.box(MAT.enamel, 0.36, 0.019, 0.3, 0, 0, 0, { r: 0.006 });
    k.box(MATERIALS.rubber, 0.335, 0.006, 0.275, 0, 0.0125, 0, { r: 0.002 });
    for (const z of [-0.138, 0.138]) k.box(MAT.enamel, 0.34, 0.03, 0.008, 0, -0.018, z, { r: 0.003 });
  });
  group.add(plate);
  const STAGES = 5;
  const bars = [];
  const pins = [];
  const barGeo = cached('jack:bar', () => new THREE.BoxGeometry(1, 0.02, 0.006));
  const pinGeo = cached('jack:pin', () => new THREE.CylinderGeometry(0.0075, 0.0075, 0.268, 14).rotateX(Math.PI / 2));
  const addPart = (geo, mat, z = 0) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.z = z;
    group.add(m);
    return m;
  };
  for (let s = 0; s < STAGES; s++) {
    for (const z of [-0.12, 0.12]) for (const dir of [1, -1]) bars.push({ b: addPart(barGeo, MAT.steel, z + dir * 0.0045), s, dir });
    pins.push({ m: addPart(pinGeo, MATERIALS.zinc), x: 0, at: s + 0.5 });
  }
  for (let s = 0; s <= STAGES; s++) for (const x of [-1, 1]) pins.push({ m: addPart(pinGeo, MATERIALS.zinc), x, at: s });
  const knob = new THREE.Group();
  addModel(knob, 'jack:knob', (k) => {
    k.cyl(MAT.steel, 0.009, 0.009, 0.32, 0, 0, -0.17, { axis: 'z', seg: 16 });
    k.cyl(MAT.cobalt, 0.032, 0.034, 0.026, 0, 0, 0, { axis: 'z', seg: 32 });
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2;
      k.cyl(MAT.cobalt, 0.0085, 0.0085, 0.026, Math.cos(a) * 0.0295, Math.sin(a) * 0.0295, 0, { axis: 'z', seg: 12 });
    }
    k.cyl(MAT.steel, 0.011, 0.011, 0.004, 0, 0, 0.014, { axis: 'z', seg: 16 });
  });
  group.add(knob);
  nameplate(plate, def.brand, 'Lab jack', '45–460 mm', 0.038, 0.13, -0.0205, 0.1425, '#050d16');
  const setHeight = (h) => {
    plate.position.y = h - 0.0155;
    // use as many scissor stages as the height needs, so the bars never fold flat or stand upright
    const span = h - 0.053;
    const n = Math.min(STAGES, Math.max(1, Math.ceil(span / 0.42)));
    const step = span / n;
    const w = 0.3;
    for (const { b, s, dir } of bars) {
      b.visible = s < n;
      const stage = Math.min(s, n - 1); // spare bars stay inside the jack, hidden behind the top stage
      b.scale.x = Math.hypot(w, step) + 0.014;
      b.rotation.z = dir * Math.atan2(step, w);
      b.position.y = 0.025 + step * (stage + 0.5);
    }
    for (const { m, x, at } of pins) {
      m.visible = at <= n;
      m.position.x = (x * w) / 2;
      m.position.y = 0.025 + step * Math.min(at, n);
    }
    knob.position.set(0, 0.025 + step / 2, 0.18);
  };
  setHeight(JACK_REST / GLASS_SCALE);
  return { group, ports: [], setHeight, jackKnob: knob, controls: [{ id: 'jackKnob', parent: knob, size: [0.11, 0.11, 0.07] }] };
}

/* ------------------------------------------------------------------ */
/*  Public API                                                         */
/* ------------------------------------------------------------------ */

const BUILDERS = {
  rbFlask: buildVessel,
  erlenmeyer: buildVessel,
  receivingFlask: buildVessel,
  beaker: buildVessel,
  stillHead: buildStillHead,
  condenser: buildCondenser,
  adapter: buildAdapter,
  column: buildColumn,
  stopper: buildStopper,
  mantle: buildMantle,
  burette: buildBurette,
  retortStand: buildRetortStand,
  clamp: buildClamp,
  labJack: buildLabJack,
};

const boundsCache = new Map();

function visibleBounds(group) {
  const box = new THREE.Box3();
  group.updateMatrixWorld(true);
  group.traverseVisible((o) => {
    if (o.isMesh) box.expandByObject(o);
  });
  return box;
}

export function createGlassware(def) {
  const built = BUILDERS[def.model](def);
  // The builders work in model units; everything outside this file sees world units.
  const group = new THREE.Group();
  built.group.scale.setScalar(GLASS_SCALE);
  group.add(built.group);
  built.group = group;
  for (const p of built.ports) p.localPos.multiplyScalar(GLASS_SCALE);
  const { poseArm, setHeight } = built;
  if (poseArm) built.poseArm = (arm) => poseArm({ ...arm, reach: arm.reach / GLASS_SCALE, radius: arm.radius / GLASS_SCALE });
  if (setHeight) built.setHeight = (h) => setHeight(h / GLASS_SCALE);
  if (!boundsCache.has(def.id)) boundsCache.set(def.id, visibleBounds(built.group));
  return { liquid: null, liquidSpec: null, bubbles: null, ...built, bounds: boundsCache.get(def.id) };
}

/** Rebuild the liquid mesh when volume or colour changes. */
export function updateLiquidVisual(node) {
  const spec = node.liquidSpec;
  const mesh = node.liquid;
  if (!spec || !mesh || !node.contents) return;
  const c = node.contents;
  const analysis = analyzeContents(c);
  const key = `${Math.round(c.volume * 2)}|${analysis.color}|${c.indicator ? 1 : 0}|${Math.round((c.temp || 0) / 5)}`;
  if (node._liquidKey === key) return;
  node._liquidKey = key;

  if (c.volume <= 0.3) {
    mesh.visible = false;
    return;
  }
  mesh.visible = true;

  // Fill the real bore up to the height that holds this volume.
  const { model } = spec;
  const level = model.levelFor(c.volume);
  const pts = [];
  let last = model.inner[0];
  for (const p of model.inner) {
    if (p[1] > level) {
      const t = (level - last[1]) / (p[1] - last[1] || 1);
      last = [last[0] + (p[0] - last[0]) * t, level];
      pts.push(last);
      break;
    }
    pts.push(p);
    last = p;
  }
  pts.push([0, level]);
  mesh.geometry.dispose();
  mesh.geometry = new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(Math.max(0.0001, (r - 0.1) * MM), y * MM)), 48);
  if (node.bubbles) node.bubbles.region.y1 = Math.max(node.bubbles.region.y0 + 0.01, level * MM - 0.01);

  const mat = mesh.material;
  mat.color.set(analysis.color);
  const isCopper = c.cuso4 > 1e-6;
  const isPink = c.indicator && analysis.pH > 8.2;
  mat.opacity = isCopper ? 0.86 : isPink ? 0.72 : 0.32;
  mat.roughness = isCopper ? 0.18 : 0.08;
}
