/* ============================================================
   CHEMWORKS — shared visual assets for the first-person lab
   Shared materials, procedural CanvasTextures, 3D GHS labels,
   reagent / shipping bottles, cardboard boxes and screens.
   ============================================================ */
import * as THREE from 'three';
import { GHS } from '../data/catalog.js';
import { analyzeContents } from '../sim/chemistry.js';

export const lerp = (a, b, t) => a + (b - a) * t;
export const damp = (cur, target, lambda, dt) => lerp(cur, target, 1 - Math.exp(-lambda * dt));
export const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

/* ------------------------------------------------------------------ */
/*  Shared materials                                                   */
/* ------------------------------------------------------------------ */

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
  cardboard: new THREE.MeshStandardMaterial({ color: 0xb98d5f, roughness: 0.88, metalness: 0.02 }),
  cardboardDark: new THREE.MeshStandardMaterial({ color: 0x8f6a45, roughness: 0.9, metalness: 0.02 }),
  tape: new THREE.MeshStandardMaterial({ color: 0xd9c7a3, roughness: 0.35, metalness: 0.05, transparent: true, opacity: 0.9 }),
  paper: new THREE.MeshStandardMaterial({ color: 0xf1ede2, roughness: 0.75, metalness: 0.0 }),
  shelfMetal: new THREE.MeshStandardMaterial({ color: 0x27313c, roughness: 0.48, metalness: 0.75 }),
  shelfBoard: new THREE.MeshStandardMaterial({ color: 0x1c242d, roughness: 0.62, metalness: 0.35 }),
  deviceBody: new THREE.MeshStandardMaterial({ color: 0x1d242c, roughness: 0.55, metalness: 0.2 }),
  deviceTrim: new THREE.MeshStandardMaterial({ color: 0x3a4654, roughness: 0.25, metalness: 0.9 }),
  deviceAccent: new THREE.MeshStandardMaterial({ color: 0x0f1720, roughness: 0.5, metalness: 0.3 }),
  darkScreen: new THREE.MeshStandardMaterial({ color: 0x05090d, roughness: 0.25, metalness: 0.1 }),
  glassShield: new THREE.MeshPhysicalMaterial({
    color: 0xbfe9ff,
    roughness: 0.04,
    metalness: 0,
    transmission: 0.85,
    thickness: 0.03,
    transparent: true,
    opacity: 0.35,
    depthWrite: false,
    side: THREE.DoubleSide,
  }),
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
  capBlack: new THREE.MeshStandardMaterial({ color: 0x14181d, roughness: 0.55, metalness: 0.1 }),
  capBlue: new THREE.MeshStandardMaterial({ color: 0x1d4ed8, roughness: 0.45, metalness: 0.15 }),
  capWhite: new THREE.MeshStandardMaterial({ color: 0xd7dee6, roughness: 0.5, metalness: 0.05 }),
  capAmber: new THREE.MeshStandardMaterial({ color: 0x1a1a1a, roughness: 0.4, metalness: 0.2 }),
  padBody: new THREE.MeshStandardMaterial({ color: 0x2b333d, roughness: 0.6, metalness: 0.3 }),
  padStripe: new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.55, metalness: 0.1, emissive: 0xf59e0b, emissiveIntensity: 0.25 }),
  cyanEmissive: new THREE.MeshBasicMaterial({ color: 0x06b6d4 }),
  amberEmissive: new THREE.MeshBasicMaterial({ color: 0xf59e0b }),
  stream: new THREE.MeshBasicMaterial({ color: 0x9fe7ff, transparent: true, opacity: 0.72, depthWrite: false }),
  drop: new THREE.MeshBasicMaterial({ color: 0xbff1ff, transparent: true, opacity: 0.85, depthWrite: false }),
  // Machine badge — metallic screen-printed nameplate material for lab equipment
  machineBadge: new THREE.MeshStandardMaterial({
    color: 0x2A2A2A,
    roughness: 0.3,
    metalness: 0.85,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
  }),
  machineTrim: new THREE.MeshStandardMaterial({
    color: 0x8E8E8E,
    roughness: 0.25,
    metalness: 0.9,
  }),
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

export function makeCanvasTexture(key, w, h, draw, opts = {}) {
  if (texCache.has(key)) return texCache.get(key);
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
  texCache.set(key, tex);
  return tex;
}

/* ---- shared cardboard texture ---- */
export function cardboardTexture() {
  return makeCanvasTexture('cardboard-tex', 256, 256, (ctx, w, h) => {
    ctx.fillStyle = '#b98d5f';
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 1400; i++) {
      const a = Math.random() * 0.08;
      ctx.fillStyle = Math.random() > 0.5 ? `rgba(70,45,20,${a})` : `rgba(255,235,200,${a})`;
      ctx.fillRect(Math.random() * w, Math.random() * h, 1 + Math.random() * 10, 1);
    }
    ctx.strokeStyle = 'rgba(80,52,24,0.18)';
    ctx.lineWidth = 1;
    for (let i = 0; i < 6; i++) {
      const y = Math.random() * h;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y + (Math.random() - 0.5) * 8);
      ctx.stroke();
    }
  });
}

let cardboardMatTex = null;
export function cardboardMaterial() {
  if (!cardboardMatTex) {
    const tex = cardboardTexture();
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    cardboardMatTex = new THREE.MeshStandardMaterial({ map: tex, color: 0xffffff, roughness: 0.88, metalness: 0.02 });
  }
  return cardboardMatTex;
}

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

function drawDiamond(ctx, cx, cy, size, code) {
  const g = GHS[code];
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(Math.PI / 4);
  ctx.fillStyle = '#ffffff';
  ctx.strokeStyle = '#dc2626';
  ctx.lineWidth = size * 0.14;
  ctx.beginPath();
  ctx.rect(-size * 0.62, -size * 0.62, size * 1.24, size * 1.24);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
  if (g) {
    ctx.save();
    ctx.fillStyle = '#0b0f13';
    ctx.font = `${Math.round(size * 0.82)}px "Segoe UI Symbol", "Segoe UI Emoji", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(g.icon, cx, cy + size * 0.04);
    ctx.restore();
  }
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
  ctx.fillText('CERTIFIED REAGENT · GHS / CLP', W - pad, 36);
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
  const iconSize = 46;
  if (codes.length) {
    codes.slice(0, 4).forEach((code, i) => {
      const cx = pad + 38 + i * 92;
      const cy = hy + 58;
      drawDiamond(ctx, cx, cy, iconSize, code);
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

export function ghsLabelTexture(data) {
  const key = 'ghs:' + JSON.stringify(data);
  return makeCanvasTexture(key, 512, 640, (ctx, w, h) => drawGhsLabel(ctx, w, h, data));
}

/* ------------------------------------------------------------------ */
/*  Reagent bottles (stockroom / in-hand / ghost)                      */
/* ------------------------------------------------------------------ */

const reagentLabelCache = new Map();
function reagentLabelTexture(def) {
  if (reagentLabelCache.has(def.id)) return reagentLabelCache.get(def.id);
  const specValue = (def.specs && def.specs[1]) || `${def.pack} ${def.unit || 'mL'}`;
  const tex = ghsLabelTexture({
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
  });
  reagentLabelCache.set(def.id, tex);
  return tex;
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
  const glassMat = opts.ghost ? MAT.ghost : MAT.bottleGlass;
  const body = new THREE.Mesh(sharedCylGeo(0.058, 0.058, 0.17, 20), glassMat);
  body.position.y = 0.085;
  group.add(body);
  const shoulder = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.058, 0.045, 20, 1, true), glassMat);
  shoulder.position.y = 0.1925;
  group.add(shoulder);
  const neck = new THREE.Mesh(sharedCylGeo(0.024, 0.026, 0.045, 16), glassMat);
  neck.position.y = 0.2375;
  group.add(neck);
  const capMat = opts.ghost ? MAT.ghost : def.unit === 'g' ? MAT.capBlue : MAT.capBlack;
  const cap = new THREE.Mesh(sharedCylGeo(0.03, 0.03, 0.035, 16), capMat);
  cap.position.y = 0.2775;
  group.add(cap);

  if (!opts.ghost) {
    const pack = def.pack || 500;
    const capAmount = Math.max(0.0001, Math.min(1, amount / pack));
    const fullH = 0.145;
    const liquid = new THREE.Mesh(sharedCylGeo(0.049, 0.049, fullH, 18), reagentLiquidMaterial(reagentColor(def)));
    liquid.scale.y = capAmount;
    liquid.position.y = 0.008 + (fullH * capAmount) / 2;
    group.add(liquid);
    group.userData.liquid = liquid;
    group.userData.liquidFullH = fullH;
    group.userData.liquidPack = pack;

    // curved GHS label
    const labelGeo = new THREE.CylinderGeometry(0.0595, 0.0595, 0.122, 20, 1, true, -0.95, 1.9);
    const labelMat = new THREE.MeshStandardMaterial({
      map: reagentLabelTexture(def),
      roughness: 0.62,
      metalness: 0.0,
      side: THREE.DoubleSide,
      polygonOffset: true,
      polygonOffsetFactor: -1,
    });
    const label = new THREE.Mesh(labelGeo, labelMat);
    label.position.y = 0.092;
    label.rotation.y = 0;
    group.add(label);
  }
  group.traverse((o) => {
    if (o.isMesh) {
      o.castShadow = !opts.ghost;
      o.receiveShadow = false;
      if (opts.ghost) o.material = MAT.ghost;
    }
  });
  return group;
}

/* ------------------------------------------------------------------ */
/*  Amber shipping bottles (with applied GHS label)                    */
/* ------------------------------------------------------------------ */

function shipLabelData(bottle, game) {
  const label = bottle.label;
  const a = bottle.contents ? analyzeContents(bottle.contents) : null;
  if (label) {
    return {
      name: label.name,
      formula: label.formula,
      field: (label.valueLabel || 'VALUE').replace(/\s*\(.*\)/, ''),
      value: label.value,
      unit: label.valueUnit || '',
      volume: a?.volume || 0,
      batchId: label.batchId,
      date: label.date || '',
      hazards: label.hazards || [],
      warning: a?.product?.hazardStatement || 'Handle according to the safety data sheet.',
    };
  }
  return {
    name: a?.product?.name || 'Unlabelled solution',
    formula: a?.product?.formula || '—',
    field: 'STATUS',
    value: 'UNLABELLED',
    unit: '',
    volume: a?.volume || 0,
    batchId: '—',
    date: '—',
    hazards: [],
    warning: 'Print and apply a GHS label before shipping this bottle.',
  };
}

export function buildShippingBottle(bottle, opts = {}) {
  const group = new THREE.Group();
  group.name = `bottle-${bottle.uid || 'x'}`;
  const glassMat = opts.ghost ? MAT.ghost : MAT.amberGlass;
  const body = new THREE.Mesh(sharedCylGeo(0.054, 0.054, 0.155, 20), glassMat);
  body.position.y = 0.0775;
  group.add(body);
  const shoulder = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.054, 0.045, 20, 1, true), glassMat);
  shoulder.position.y = 0.1775;
  group.add(shoulder);
  const neck = new THREE.Mesh(sharedCylGeo(0.022, 0.024, 0.04, 16), glassMat);
  neck.position.y = 0.22;
  group.add(neck);
  const cap = new THREE.Mesh(sharedCylGeo(0.028, 0.028, 0.034, 16), opts.ghost ? MAT.ghost : MAT.capAmber);
  cap.position.y = 0.257;
  group.add(cap);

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
    const liquid = new THREE.Mesh(sharedCylGeo(0.046, 0.046, h, 18), liqMat);
    liquid.position.y = 0.008 + h / 2;
    group.add(liquid);
  }

  if (!opts.ghost && bottle.label) {
    const data = shipLabelData(bottle);
    const tex = ghsLabelTexture(data);
    const labelGeo = new THREE.CylinderGeometry(0.0555, 0.0555, 0.12, 20, 1, true, -0.95, 1.9);
    const labelMat = new THREE.MeshStandardMaterial({
      map: tex,
      roughness: 0.6,
      metalness: 0,
      side: THREE.DoubleSide,
      polygonOffset: true,
      polygonOffsetFactor: -1,
    });
    const label = new THREE.Mesh(labelGeo, labelMat);
    label.position.y = 0.08;
    group.add(label);
  }

  group.traverse((o) => {
    if (o.isMesh) {
      o.castShadow = !opts.ghost;
      if (opts.ghost) o.material = MAT.ghost;
    }
  });
  return group;
}

/* ------------------------------------------------------------------ */
/*  Cardboard crates & shipping boxes                                  */
/* ------------------------------------------------------------------ */

function deliveryLabelTexture(delivery, text) {
  const key = `crlabel:${delivery?.id || 'x'}`;
  return makeCanvasTexture(key, 384, 240, (ctx, w, h) => {
    ctx.fillStyle = '#f1ede2';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#0b0f13';
    ctx.lineWidth = 6;
    ctx.strokeRect(4, 4, w - 8, h - 8);
    ctx.fillStyle = '#0b0f13';
    ctx.font = '800 34px "Segoe UI", Arial, sans-serif';
    ctx.fillText('CHEMWORKS SUPPLY', 20, 50);
    ctx.font = '600 20px Consolas, monospace';
    ctx.fillStyle = '#334155';
    ctx.fillText('DELIVERY CRATE · LAB STOCK', 20, 82);
    ctx.strokeStyle = '#0b0f13';
    ctx.lineWidth = 3;
    ctx.strokeRect(20, 100, w - 40, 78);
    ctx.fillStyle = '#0b0f13';
    ctx.font = '700 22px Consolas, monospace';
    const line = String(text || 'LAB SUPPLIES').slice(0, 30);
    ctx.fillText(line, 32, 132);
    ctx.font = '600 16px Consolas, monospace';
    ctx.fillStyle = '#475569';
    ctx.fillText(`ORDER ${delivery?.id || '—'}`, 32, 162);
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
  const tape = boxMesh(0.05, 0.004, d + 0.012, MAT.tape, 0, h + 0.016, 0);
  tape.visible = false;
  group.add(tape);
  const tapeSide = boxMesh(0.05, 0.07, 0.003, MAT.tape, 0, h - 0.028, d / 2 + 0.001);
  tapeSide.visible = false;
  group.add(tapeSide);

  // label on the front face
  let labelMesh = null;
  if (type === 'crate') {
    const tex = deliveryLabelTexture(delivery, text);
    labelMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(Math.min(0.26, w * 0.68), Math.min(0.17, h * 0.66)),
      new THREE.MeshStandardMaterial({ map: tex, roughness: 0.7 })
    );
    labelMesh.position.set(-w * 0.08, h * 0.55, d / 2 + 0.008);
    group.add(labelMesh);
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
    labelMesh,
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
  const material = new THREE.MeshStandardMaterial({
    map: texture,
    emissive: 0xffffff,
    emissiveMap: texture,
    emissiveIntensity: 0.55,
    roughness: 0.35,
    metalness: 0.1,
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
      'round-bottom flask': 'RB Flask',
      'receiving flask': 'Receiving Flask',
      'erlenmeyer flask': 'Erlenmeyer',
      'beaker': 'Beaker',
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
