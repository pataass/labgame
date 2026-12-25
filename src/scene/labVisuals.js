/* ============================================================
   CHEMWORKS — shared visual assets for the first-person lab
   Shared materials, procedural CanvasTextures, 3D GHS labels,
   reagent / shipping bottles, cardboard boxes and screens.
   ============================================================ */
import * as THREE from 'three';
import { GHS } from '../data/catalog.js';
import { drawGhsSymbol, ghsReady } from './ghsSymbols.js';
import { analyzeContents } from '../sim/chemistry.js';
import { drawMark, drawWord } from '../ui/logo.js';
import { addModel } from './modelKit.js';

export const lerp = (a, b, t) => a + (b - a) * t;
export const damp = (cur, target, lambda, dt) => lerp(cur, target, 1 - Math.exp(-lambda * dt));
export const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

/* ------------------------------------------------------------------ */
/*  Shared materials                                                   */
/* ------------------------------------------------------------------ */

const std = (color, roughness, metalness = 0) => new THREE.MeshStandardMaterial({ color, roughness, metalness });

export const MAT = {
  ghost: new THREE.MeshBasicMaterial({
    color: 0x22d3ee,
    transparent: true,
    opacity: 0.38,
    depthWrite: false,
    side: THREE.DoubleSide,
  }),
  ghostLine: new THREE.LineBasicMaterial({ color: 0x67e8f9, transparent: true, opacity: 0.9 }),
  outline: new THREE.LineBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.0, depthWrite: false }),
  cardboard: std(0xa9804f, 0.9),
  cardboardDark: std(0x7d5b38, 0.92),
  tape: new THREE.MeshStandardMaterial({ color: 0xb88a4e, roughness: 0.28, transparent: true, opacity: 0.88 }),
  tapeRoll: std(0xb98f58, 0.35),
  bulb: std(0xcfe6f2, 0.08),
  paper: std(0xe6e4dc, 0.8),
  // powder-coated metal and moulded plastic
  enamel: std(0xc6cfd5, 0.45),
  enamelShade: std(0x97a3ad, 0.5),
  whitePlastic: std(0xe2e6e8, 0.5),
  instrument: std(0x9fa5a3, 0.6),
  keyGrey: std(0x7f888d, 0.65),
  keyGreen: std(0x1b7a3e, 0.55),
  cobalt: std(0x1b46b4, 0.4),
  mantleBlue: std(0x1f4f96, 0.6),
  graphite: std(0x272d34, 0.55),
  steelPainted: std(0x39444f, 0.5, 0.2),
  rubber: std(0x15181c, 0.92),
  // metal
  steel: std(0xbfc6cc, 0.3, 1),
  // room
  wall: std(0x141b23, 0.9),
  wallPanel: std(0x2a3642, 0.78),
  epoxyEdge: std(0x1c2127, 0.4),
  beechEdge: std(0x8a5a30, 0.5),
  nightGlass: std(0x0a141e, 0.08, 0.3),
  lamp: new THREE.MeshBasicMaterial({ color: 0xf6faff }),
  signPanel: new THREE.MeshLambertMaterial({ color: 0x0b0e1c }),
  darkScreen: std(0x05090d, 0.25, 0.1),
  glassShield: new THREE.MeshStandardMaterial({ color: 0xdff1ff, roughness: 0.05, transparent: true, opacity: 0.13, depthWrite: false, side: THREE.DoubleSide, envMapIntensity: 1.6 }),
  bottleGlass: new THREE.MeshPhysicalMaterial({
    color: 0xe8f6ff,
    roughness: 0.06,
    metalness: 0,
    transmission: 0.6,
    thickness: 0.04,
    transparent: true,
    opacity: 0.55,
    depthWrite: false,
    envMapIntensity: 1.4,
  }),
  amberGlass: new THREE.MeshPhysicalMaterial({
    color: 0xb45309,
    roughness: 0.07,
    metalness: 0.05,
    transmission: 0.35,
    thickness: 0.05,
    transparent: true,
    opacity: 0.82,
    clearcoat: 0.8,
    clearcoatRoughness: 0.06,
    envMapIntensity: 1.5,
    depthWrite: false,
  }),
  amberOpaque: std(0x5e2c0a, 0.16),
  capBlack: std(0x171b20, 0.5),
  capBlue: std(0x1d4ed8, 0.42),
  padStripe: new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.55, emissive: 0xf59e0b, emissiveIntensity: 0.25 }),
  ledBlue: new THREE.MeshBasicMaterial({ color: 0x6f9dff }),
  stream: new THREE.MeshBasicMaterial({ color: 0x9fe7ff, transparent: true, opacity: 0.72, depthWrite: false }),
  drop: new THREE.MeshBasicMaterial({ color: 0xbff1ff, transparent: true, opacity: 0.85, depthWrite: false }),
};

const liquidMats = new Map();
export function reagentLiquidMaterial(colorHex) {
  if (!liquidMats.has(colorHex)) {
    liquidMats.set(
      colorHex,
      new THREE.MeshPhysicalMaterial({
        color: colorHex,
        transparent: true,
        opacity: 0.82,
        roughness: 0.12,
        metalness: 0,
        depthWrite: false,
      })
    );
  }
  return liquidMats.get(colorHex);
}

export const REAGENT_COLORS = {
  water: 0xa9dcf5,
  ethanol60: 0xc4e6fa,
  ethanol96: 0xd8f0ff,
  hcl1m: 0xe6f4ff,
  naoh1m: 0xc9f5e3,
  cuso4: 0x1d4ed8,
  phenolphthalein: 0xf3c6d7,
};

/* ------------------------------------------------------------------ */
/*  Geometry cache helpers                                             */
/* ------------------------------------------------------------------ */

const geoCache = new Map();
export function sharedBoxGeo(w, h, d) {
  const k = `b:${w}:${h}:${d}`;
  if (!geoCache.has(k)) geoCache.set(k, new THREE.BoxGeometry(w, h, d));
  return geoCache.get(k);
}
export function sharedCylGeo(rt, rb, h, seg = 20, open = false) {
  const k = `c:${rt}:${rb}:${h}:${seg}:${open ? 1 : 0}`;
  if (!geoCache.has(k)) geoCache.set(k, new THREE.CylinderGeometry(rt, rb, h, seg, 1, open));
  return geoCache.get(k);
}

export function boxMesh(w, h, d, mat, x = 0, y = 0, z = 0, cast = false) {
  const m = new THREE.Mesh(sharedBoxGeo(w, h, d), mat);
  m.position.set(x, y, z);
  if (cast) m.castShadow = true;
  m.receiveShadow = true;
  return m;
}

export function edgesOutline(w, h, d, y = 0) {
  const geo = new THREE.EdgesGeometry(sharedBoxGeo(w, h, d));
  const mat = MAT.outline.clone();
  const line = new THREE.LineSegments(geo, mat);
  line.position.y = y;
  line.userData.isOutline = true;
  return line;
}

/* ------------------------------------------------------------------ */
/*  Textures (cached)                                                  */
/* ------------------------------------------------------------------ */

const texCache = new Map();

/** Texture drawn once and kept under its key. Without a key it is the caller's to dispose. */
export function makeCanvasTexture(key, w, h, draw, opts = {}) {
  if (key && texCache.has(key)) return texCache.get(key);
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');
  draw(ctx, w, h);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = opts.anisotropy || 4;
  tex.wrapS = opts.wrapS || THREE.ClampToEdgeWrapping;
  tex.wrapT = opts.wrapT || THREE.ClampToEdgeWrapping;
  tex.needsUpdate = true;
  if (key) texCache.set(key, tex);
  return tex;
}

/* ---- shared cardboard texture: kraft paper with the flutes showing through ---- */
export function cardboardTexture() {
  return makeCanvasTexture('cardboard-tex', 512, 512, (ctx, w, h) => {
    ctx.fillStyle = '#b48855';
    ctx.fillRect(0, 0, w, h);
    for (let x = 0; x < w; x += 8) {
      ctx.fillStyle = 'rgba(74,46,18,0.07)';
      ctx.fillRect(x, 0, 3, h);
    }
    for (let i = 0; i < 4200; i++) {
      const a = Math.random() * 0.14;
      ctx.fillStyle = Math.random() > 0.5 ? `rgba(70,45,20,${a})` : `rgba(255,232,196,${a})`;
      ctx.fillRect(Math.random() * w, Math.random() * h, 2 + Math.random() * 12, 1);
    }
  });
}

let cardboardMat = null;
export function cardboardMaterial() {
  if (!cardboardMat) cardboardMat = new THREE.MeshStandardMaterial({ map: cardboardTexture(), color: 0xd8cfc6, roughness: 0.9, metalness: 0 });
  return cardboardMat;
}

/** Handling marks printed on a box: this way up, fragile, keep dry. */
function boxPrintMaterial() {
  const map = makeCanvasTexture('box-print', 512, 192, (ctx) => {
    ctx.strokeStyle = ctx.fillStyle = 'rgba(38,24,12,0.86)';
    ctx.lineWidth = 9;
    ctx.lineJoin = 'round';
    for (const x of [52, 112]) {
      ctx.beginPath();
      ctx.moveTo(x, 26);
      ctx.lineTo(x + 24, 66);
      ctx.lineTo(x + 9, 66);
      ctx.lineTo(x + 9, 138);
      ctx.lineTo(x - 9, 138);
      ctx.lineTo(x - 9, 66);
      ctx.lineTo(x - 24, 66);
      ctx.closePath();
      ctx.fill();
    }
    ctx.fillRect(26, 152, 112, 10);
    // wine glass
    ctx.beginPath();
    ctx.moveTo(222, 28);
    ctx.lineTo(290, 28);
    ctx.quadraticCurveTo(292, 98, 256, 100);
    ctx.quadraticCurveTo(220, 98, 222, 28);
    ctx.fill();
    ctx.fillRect(251, 98, 10, 52);
    ctx.fillRect(230, 150, 52, 12);
    // umbrella
    ctx.beginPath();
    ctx.arc(420, 92, 62, Math.PI, 0);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(420, 88);
    ctx.lineTo(420, 142);
    ctx.arc(406, 142, 14, 0, Math.PI);
    ctx.stroke();
  });
  boxPrint ||= new THREE.MeshStandardMaterial({ map, transparent: true, depthWrite: false, roughness: 0.9 });
  return boxPrint;
}
let boxPrint = null;

/* ------------------------------------------------------------------ */
/*  GHS label canvas                                                   */
/* ------------------------------------------------------------------ */

function fitText(ctx, text, maxWidth, startPx, minPx, font) {
  let px = startPx;
  while (px > minPx) {
    ctx.font = font.replace('{px}', String(px));
    if (ctx.measureText(text).width <= maxWidth) break;
    px -= 2;
  }
  return px;
}

function wrapLines(ctx, text, maxWidth, maxLines = 3) {
  const words = String(text || '').split(/\s+/);
  const lines = [];
  let line = '';
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = word;
      if (lines.length >= maxLines) break;
    } else {
      line = test;
    }
  }
  if (line && lines.length < maxLines) lines.push(line);
  return lines;
}

/**
 * Draw a crisp GHS / CLP shipping label onto a canvas.
 * data: { name, formula, field, value, unit, volume, batchId, date, hazards, warning, brand }
 */
export function drawGhsLabel(ctx, W, H, data) {
  const pad = 20;
  ctx.fillStyle = '#f8fafc';
  ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = '#0b0f13';
  ctx.lineWidth = 6;
  ctx.strokeRect(4, 4, W - 8, H - 8);

  // header
  ctx.fillStyle = '#0b0f13';
  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'left';
  ctx.font = '700 30px "Segoe UI", Arial, sans-serif';
  ctx.fillText(data.brand || 'CHEMWORKS LABS', pad, 52);
  ctx.font = '600 15px Consolas, monospace';
  ctx.fillStyle = '#475569';
  ctx.textAlign = 'right';
  ctx.fillText('GHS / CLP LABEL', W - pad, 36);
  ctx.fillText(`BATCH ${data.batchId || '—'}`, W - pad, 56);
  ctx.strokeStyle = '#0b0f13';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(pad, 68);
  ctx.lineTo(W - pad, 68);
  ctx.stroke();

  // name + formula
  ctx.textAlign = 'left';
  ctx.fillStyle = '#0b0f13';
  const nameSize = fitText(ctx, data.name || 'Chemical', W - pad * 2, 50, 26, '800 {px} "Segoe UI", Arial, sans-serif');
  ctx.font = `800 ${nameSize}px "Segoe UI", Arial, sans-serif`;
  ctx.fillText(data.name || 'Chemical', pad, 72 + nameSize);
  ctx.font = '600 26px Consolas, monospace';
  ctx.fillStyle = '#334155';
  ctx.fillText(data.formula || '', pad, 106 + nameSize);

  // value grid
  const gy = 134 + nameSize;
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(pad, gy - 12);
  ctx.lineTo(W - pad, gy - 12);
  ctx.stroke();

  const cols = 2;
  const cw = (W - pad * 2) / cols;
  const rows = [
    [String(data.field || 'VALUE').toUpperCase(), `${data.value ?? '—'}${data.unit ? ' ' + data.unit : ''}`],
    ['NET VOLUME', `${Number(data.volume || 0).toFixed(1)} mL`],
    ['BATCH ID', data.batchId || '—'],
    ['BATCH DATE', data.date || '—'],
  ];
  rows.forEach(([k, v], i) => {
    const x = pad + (i % cols) * cw;
    const y = gy + Math.floor(i / cols) * 58;
    ctx.textAlign = 'left';
    ctx.fillStyle = '#64748b';
    ctx.font = '600 13px Consolas, monospace';
    ctx.fillText(k, x, y + 16);
    ctx.fillStyle = '#0b0f13';
    const vs = fitText(ctx, String(v), cw - 12, 30, 16, '700 {px} "Segoe UI", Arial, sans-serif');
    ctx.font = `700 ${vs}px "Segoe UI", Arial, sans-serif`;
    ctx.fillText(String(v), x, y + 46);
  });

  // divider
  const hy = gy + 128;
  ctx.strokeStyle = '#cbd5e1';
  ctx.beginPath();
  ctx.moveTo(pad, hy);
  ctx.lineTo(W - pad, hy);
  ctx.stroke();

  // hazards
  const codes = data.hazards || [];
  if (codes.length) {
    codes.slice(0, 4).forEach((code, i) => {
      const cx = pad + 48 + i * 96;
      const cy = hy + 58;
      drawGhsSymbol(ctx, code, cx, cy, 90);
      const g = GHS[code];
      if (g) {
        ctx.fillStyle = '#334155';
        ctx.font = '600 11px Consolas, monospace';
        ctx.textAlign = 'center';
        ctx.fillText(g.name.toUpperCase(), cx, cy + 64);
      }
    });
  } else {
    ctx.fillStyle = '#64748b';
    ctx.font = '600 18px Consolas, monospace';
    ctx.textAlign = 'left';
    ctx.fillText('NO GHS HAZARD PICTOGRAMS', pad, hy + 54);
  }

  // warning box
  const wy = hy + 142;
  const wh = 48;
  ctx.fillStyle = '#ffedd5';
  ctx.strokeStyle = '#fdba74';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(pad, wy, W - pad * 2, wh, 5);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#7c2d12';
  ctx.font = '600 12px Consolas, monospace';
  ctx.textAlign = 'left';
  const warn = data.warning || 'Read the safety data sheet before use.';
  const lines = wrapLines(ctx, warn, W - pad * 2 - 20, 2);
  ctx.fillText(lines[0] || '', pad + 10, wy + 20);
  if (lines[1]) ctx.fillText(lines[1], pad + 10, wy + 37);

  // footer
  ctx.strokeStyle = '#0b0f13';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(pad, H - 46);
  ctx.lineTo(W - pad, H - 46);
  ctx.stroke();
  ctx.fillStyle = '#475569';
  ctx.font = '600 11px Consolas, monospace';
  ctx.textAlign = 'left';
  ctx.fillText('CHEMWORKS CONTRACT LABORATORY', pad, H - 22);
  ctx.textAlign = 'right';
  ctx.fillText('KEEP OUT OF REACH OF CHILDREN', W - pad, H - 22);
}

/* Printed labels by what they say. Bottles with the same label share one texture and
   one material, and those are freed once no bottle in the scene wears the label. */
const labels = new Map();
const LABEL_LINGER = 1500; // ms, so a bottle carried from one place to another keeps its label

/** Material of a printed label. Every call needs one releaseLabel() with the same data. */
function acquireLabel(data) {
  const key = JSON.stringify(data);
  let label = labels.get(key);
  if (!label) {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 640;
    const ctx = canvas.getContext('2d');
    drawGhsLabel(ctx, 512, 640, data);
    const map = new THREE.CanvasTexture(canvas);
    map.colorSpace = THREE.SRGBColorSpace;
    map.anisotropy = 4;
    const material = new THREE.MeshStandardMaterial({ map, roughness: 0.6, metalness: 0, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -1 });
    label = { material, users: 0, timer: 0 };
    labels.set(key, label);
    // a label printed while the game was still loading gets its pictograms now
    if (data.hazards?.length) {
      ghsReady.then(() => {
        if (labels.get(key) !== label) return;
        drawGhsLabel(ctx, 512, 640, data);
        map.needsUpdate = true;
      });
    }
  }
  clearTimeout(label.timer);
  label.users++;
  return label.material;
}

function releaseLabel(data) {
  const key = JSON.stringify(data);
  const label = labels.get(key);
  if (!label || --label.users > 0) return;
  label.timer = setTimeout(() => {
    labels.delete(key);
    label.material.map.dispose();
    label.material.dispose();
  }, LABEL_LINGER);
}

/** How many labels are held and how often they are worn, for the tests. */
export const labelStats = () => ({ labels: labels.size, users: [...labels.values()].reduce((n, l) => n + l.users, 0) });

/**
 * Free what a removed bottle, crate or marker had for itself. Shared geometry,
 * materials and textures stay. mesh.userData.own lists the parts to dispose.
 */
export function freeVisual(root) {
  root.traverse((o) => {
    const { own, isOutline, label } = o.userData;
    if (isOutline || own?.includes('geometry')) o.geometry.dispose();
    if (own?.includes('map')) o.material.map.dispose();
    if (isOutline || own?.includes('material')) o.material.dispose();
    if (label) releaseLabel(label);
    o.userData.own = o.userData.label = null; // a second call does nothing
  });
}

/** The label wrapped around the front of a bottle. */
function labelMesh(data, r, h, y) {
  const key = `label:${r}:${h}`;
  if (!geoCache.has(key)) geoCache.set(key, new THREE.CylinderGeometry(r, r, h, 40, 1, true, -0.95, 1.9));
  const mesh = new THREE.Mesh(geoCache.get(key), acquireLabel(data));
  mesh.userData.label = data;
  mesh.position.y = y;
  return mesh;
}

/* ------------------------------------------------------------------ */
/*  Reagent bottles (stockroom / in-hand / ghost)                      */
/* ------------------------------------------------------------------ */

/** Moulded bottle with a ribbed screw cap. r: body radius, h: height to the shoulder, top: height of the cap. */
function bottleShape(k, { glass, cap }, { r, h, neck, top }) {
  k.lathe(glass, [
    [0, 0.004], [r * 0.72, 0.004], [r * 0.8, 0], [r * 0.93, 0.003], [r, 0.012], [r, h], [r * 0.985, h + 0.012], [r * 0.9, h + 0.025],
    [r * 0.7, h + 0.038], [neck + 0.004, h + 0.047], [neck, h + 0.056], [neck, top - 0.034],
  ], { seg: 48 });
  k.lathe(cap, [[neck + 0.004, top - 0.036], [neck + 0.0075, top - 0.034], [neck + 0.0075, top - 0.03], [neck + 0.0055, top - 0.028], [neck + 0.0055, top - 0.003], [neck + 0.003, top], [0, top]], { seg: 32 });
  for (let i = 0; i < 26; i++) {
    const a = (i / 26) * Math.PI * 2;
    k.box(cap, 0.0032, 0.022, 0.0026, Math.sin(a) * (neck + 0.0056), top - 0.0155, Math.cos(a) * (neck + 0.0056), { r: 0, ry: a });
  }
}
export const buildReagentShape = (k, mats) => bottleShape(k, mats, { r: 0.058, h: 0.165, neck: 0.0245, top: 0.295 });
const buildShippingShape = (k, mats) => bottleShape(k, mats, { r: 0.054, h: 0.15, neck: 0.0225, top: 0.274 });

function reagentLabelData(def) {
  const specValue = (def.specs && def.specs[1]) || `${def.pack} ${def.unit || 'mL'}`;
  return {
    name: def.name,
    formula: def.formula || '',
    field: def.unit === 'g' ? 'NET MASS' : 'CONCENTRATION',
    value: String(specValue).replace(/\s*(mL|g)$/i, ''),
    unit: '',
    volume: def.unit === 'mL' ? def.pack : 0,
    batchId: 'STOCK',
    date: 'SUPPLIER',
    hazards: def.ghs || [],
    warning: 'Supplier stock reagent. Read the SDS and wear PPE before handling.',
    brand: def.supplier ? def.supplier.toUpperCase() : 'CHEMWORKS LABS',
  };
}

export function reagentColor(def) {
  return REAGENT_COLORS[def.family || def.id] ?? 0x9fd8ff;
}

/**
 * 3D reagent bottle with a crisp GHS label wrapped on the glass.
 * Local origin at the bottle base, total height ~0.28.
 */
export function buildReagentBottle(def, amount = def.pack || 500, opts = {}) {
  const group = new THREE.Group();
  group.name = `reagent-${def.id}`;
  const cap = def.unit === 'g' ? MAT.capBlue : MAT.capBlack;
  addModel(group, `reagent:${def.unit === 'g'}`, (k) => buildReagentShape(k, { glass: MAT.bottleGlass, cap }));

  if (!opts.ghost) {
    const pack = def.pack || 500;
    const capAmount = Math.max(0.0001, Math.min(1, amount / pack));
    const fullH = 0.145;
    const liquid = new THREE.Mesh(sharedCylGeo(0.0525, 0.0525, fullH, 40), reagentLiquidMaterial(reagentColor(def)));
    liquid.scale.y = capAmount;
    liquid.position.y = 0.008 + (fullH * capAmount) / 2;
    group.add(liquid);
    group.userData.liquid = liquid;
    group.userData.liquidFullH = fullH;
    group.userData.liquidPack = pack;

    // curved GHS label
    group.add(labelMesh(reagentLabelData(def), 0.0587, 0.122, 0.092));
  }
  group.traverse((o) => {
    if (o.isMesh) {
      o.castShadow = !opts.ghost && !o.material.transparent;
      o.receiveShadow = false;
      if (opts.ghost) o.material = MAT.ghost;
    }
  });
  return group;
}

/* ------------------------------------------------------------------ */
/*  Amber shipping bottles (with applied GHS label)                    */
/* ------------------------------------------------------------------ */

function shipLabelData({ label, contents }) {
  const a = contents ? analyzeContents(contents) : null;
  return {
    name: label.name,
    formula: label.formula,
    field: (label.valueLabel || 'VALUE').replace(/\s*\(.*\)/, ''),
    value: label.value,
    unit: label.valueUnit || '',
    volume: Number((a?.volume || 0).toFixed(1)), // as printed, so that equal labels are shared
    batchId: label.batchId,
    date: label.date || '',
    hazards: label.hazards || [],
    warning: a?.product?.hazardStatement || 'Handle according to the safety data sheet.',
  };
}

export function buildShippingBottle(bottle, opts = {}) {
  const group = new THREE.Group();
  group.name = `bottle-${bottle.uid || 'x'}`;
  addModel(group, 'shipping-bottle', (k) => buildShippingShape(k, { glass: MAT.amberGlass, cap: MAT.capBlack }));

  if (!opts.ghost && bottle.contents && bottle.contents.volume > 0.2) {
    const a = analyzeContents(bottle.contents);
    const f = clamp(bottle.contents.volume / 250, 0.05, 1);
    const h = 0.13 * f;
    const liqMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(a.color),
      transparent: true,
      opacity: 0.86,
      roughness: 0.12,
      depthWrite: false,
    });
    const liquid = new THREE.Mesh(sharedCylGeo(0.049, 0.049, 1, 40), liqMat);
    liquid.scale.y = h;
    liquid.userData.own = ['material'];
    liquid.position.y = 0.008 + h / 2;
    group.add(liquid);
  }

  if (!opts.ghost && bottle.label) {
    group.add(labelMesh(shipLabelData(bottle), 0.0547, 0.12, 0.08));
  }

  group.traverse((o) => {
    if (o.isMesh) {
      o.castShadow = !opts.ghost && !o.material.transparent;
      if (opts.ghost) o.material = MAT.ghost;
    }
  });
  return group;
}

/* ------------------------------------------------------------------ */
/*  Cardboard crates & shipping boxes                                  */
/* ------------------------------------------------------------------ */

function deliveryLabelTexture(delivery, text) {
  return makeCanvasTexture(null, 384, 240, (ctx, w, h) => {
    ctx.fillStyle = '#f4f3ee';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#12338a';
    ctx.fillRect(0, 0, w, 62);
    drawMark(ctx, 38, 37, 42, '#ffffff');
    drawWord(ctx, 76, 43, 23, '#ffffff');
    ctx.fillStyle = '#4d6072';
    ctx.font = '600 16px Inter, sans-serif';
    ctx.fillText('Lab delivery', 20, 90);
    ctx.fillStyle = '#12263a';
    ctx.font = '700 25px Inter, sans-serif';
    wrapLines(ctx, text || 'Lab supplies', w - 40, 2).forEach((line, i) => ctx.fillText(line, 20, 120 + i * 29, w - 40));
    ctx.fillStyle = '#4d6072';
    ctx.font = '500 14px "IBM Plex Mono", monospace';
    ctx.fillText(`ORDER ${delivery?.id || '—'}`, 20, 174);
    // barcode
    let x = 22;
    for (let i = 0; i < 44 && x < w - 24; i++) {
      const bw = 2 + ((i * 7) % 4);
      ctx.fillStyle = '#0b0f13';
      if (i % 3 !== 0) ctx.fillRect(x, 190, bw, 32);
      x += bw + 2;
    }
  });
}

/**
 * Build a cardboard box with hinged flaps.
 * type: 'crate' (delivery) or 'shipping' (outgoing parcel)
 * Returns { group, flaps, tape, labelMesh, W, D, H, openFlaps(), closeFlaps() }
 */
export function buildCardboardBox({ type = 'shipping', w = 0.4, h = 0.26, d = 0.32, delivery = null, text = '' } = {}) {
  const group = new THREE.Group();
  const cMat = cardboardMaterial();
  const t = 0.012;
  const bottom = boxMesh(w, t, d, cMat, 0, t / 2, 0);
  group.add(bottom);
  group.add(boxMesh(w, h, t, cMat, 0, h / 2, d / 2 - t / 2));
  group.add(boxMesh(w, h, t, cMat, 0, h / 2, -d / 2 + t / 2));
  group.add(boxMesh(t, h, d, cMat, -w / 2 + t / 2, h / 2, 0));
  group.add(boxMesh(t, h, d, cMat, w / 2 - t / 2, h / 2, 0));

  // handling marks on the back and sides
  for (const [x, z, ry, span] of [[0, -d / 2 - 0.001, Math.PI, w], [w / 2 + 0.001, 0, Math.PI / 2, d], [-w / 2 - 0.001, 0, -Math.PI / 2, d]]) {
    const pw = Math.min(0.2, span * 0.62);
    const print = new THREE.Mesh(new THREE.PlaneGeometry(pw, pw * 0.375), boxPrintMaterial());
    print.position.set(x, h * 0.62, z);
    print.rotation.y = ry;
    print.userData.own = ['geometry'];
    group.add(print);
  }

  // inner floor marker (used for snapping)
  const inner = new THREE.Mesh(sharedBoxGeo(w - 0.03, 0.004, d - 0.03), MAT.cardboardDark);
  inner.position.y = t + 0.002;
  group.add(inner);

  // flaps: 4 pivots at the top rim
  const flapLen = Math.min(w, d) * 0.5;
  const flaps = [];
  const mkFlap = (axis, side, len, width) => {
    const pivot = new THREE.Group();
    if (axis === 'z') {
      pivot.position.set(0, h, side * (d / 2 - 0.004));
      const flap = boxMesh(width, 0.009, len, cMat, 0, 0, -side * len / 2);
      pivot.add(flap);
      pivot.userData.openRot = side * 2.05; // rotate around X
      pivot.userData.axis = 'x';
    } else {
      pivot.position.set(side * (w / 2 - 0.004), h, 0);
      const flap = boxMesh(len, 0.009, width, cMat, -side * len / 2, 0, 0);
      pivot.add(flap);
      pivot.userData.openRot = -side * 2.05; // rotate around Z
      pivot.userData.axis = 'z';
    }
    group.add(pivot);
    flaps.push(pivot);
  };
  mkFlap('z', 1, d * 0.48, w - 0.01);
  mkFlap('z', -1, d * 0.48, w - 0.01);
  mkFlap('x', 1, w * 0.48, d - 0.03);
  mkFlap('x', -1, w * 0.48, d - 0.03);

  // tape strip across the top seam (shown when sealed)
  const tape = boxMesh(0.05, 0.003, d + 0.012, MAT.tape, 0, h + 0.0065, 0);
  tape.visible = type === 'crate';
  group.add(tape);
  const tapeSide = boxMesh(0.05, 0.07, 0.003, MAT.tape, 0, h - 0.028, d / 2 + 0.003);
  tapeSide.visible = type === 'crate';
  group.add(tapeSide);

  // label on the front face
  let crateLabel = null;
  if (type === 'crate') {
    const tex = deliveryLabelTexture(delivery, text);
    crateLabel = new THREE.Mesh(
      new THREE.PlaneGeometry(Math.min(0.26, w * 0.68), Math.min(0.17, h * 0.66)),
      new THREE.MeshStandardMaterial({ map: tex, roughness: 0.7 })
    );
    crateLabel.userData.own = ['geometry', 'material', 'map'];
    crateLabel.position.set(0, h * 0.42, d / 2 + 0.002);
    group.add(crateLabel);
  } else {
    const paper = new THREE.Mesh(new THREE.PlaneGeometry(w * 0.5, d * 0.42), MAT.paper);
    paper.rotation.x = -Math.PI / 2;
    paper.position.set(w * 0.18, t + 0.006, d * 0.2);
    group.add(paper);
  }

  const setFlapOpen = (open) => {
    for (const f of flaps) {
      if (f.userData.axis === 'x') f.rotation.x = open ? f.userData.openRot : 0;
      else f.rotation.z = open ? f.userData.openRot : 0;
    }
  };
  setFlapOpen(type === 'shipping');

  return {
    group,
    flaps,
    tape,
    tapeSide,
    labelMesh: crateLabel,
    W: w,
    H: h,
    D: d,
    setFlapOpen,
  };
}

export function setBoxFlapProgress(box, progress, dir = 1) {
  // progress 0 = closed, 1 = open
  for (const f of box.flaps) {
    const ang = f.userData.openRot * progress;
    if (f.userData.axis === 'x') f.rotation.x = ang;
    else f.rotation.z = ang;
  }
}

/* ------------------------------------------------------------------ */
/*  Dynamic screen texture helper                                      */
/* ------------------------------------------------------------------ */

export function createScreen({ width = 256, height = 160, planeW = 0.24, planeH = 0.15, draw }) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  // the picture is all emitted light, so lamps in the room do not wash it out
  const material = new THREE.MeshLambertMaterial({
    color: 0x000000,
    emissive: 0xffffff,
    emissiveMap: texture,
    emissiveIntensity: 0.85,
    toneMapped: false,
  });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(planeW, planeH), material);
  let lastKey = '';
  const screen = {
    canvas,
    ctx,
    texture,
    material,
    mesh,
    redraw(data, force = false) {
      const key = typeof data === 'string' ? data : JSON.stringify(data);
      if (!force && key === lastKey) return;
      lastKey = key;
      ctx.clearRect(0, 0, width, height);
      draw(ctx, width, height, data);
      texture.needsUpdate = true;
    },
  };
  if (draw) {
    ctx.fillStyle = '#05090d';
    ctx.fillRect(0, 0, width, height);
    texture.needsUpdate = true;
  }
  return screen;
}

/* ------------------------------------------------------------------ */
/*  Misc helpers                                                       */
/* ------------------------------------------------------------------ */

export function shortName(def) {
  if (!def) return 'Item';
  if (def.short) return def.short;
  const name = def.name;
  let m = name.match(/^(Round-bottom flask|Receiving flask|Erlenmeyer flask|Beaker),\s*(\d+)\s*mL/i);
  if (m) {
    const cap = `${m[2]} mL`;
    const map = {
      'round-bottom flask': 'RB flask',
      'receiving flask': 'receiving flask',
      'erlenmeyer flask': 'Erlenmeyer flask',
      'beaker': 'beaker',
    };
    return `${cap} ${map[m[1].toLowerCase()]}`;
  }
  m = name.match(/^(.*?),\s*(\d+)\s*mL$/i);
  if (m) return `${m[2]} mL ${m[1]}`;
  return name.replace(/,.*$/, '');
}

export function displayValueForAnalysis(a, label) {
  if (label) {
    return {
      field: (label.valueLabel || 'VALUE').replace(/\s*\(.*\)/, ''),
      value: label.value,
      unit: label.valueUnit || '',
    };
  }
  return { field: 'VALUE', value: '—', unit: '' };
}
