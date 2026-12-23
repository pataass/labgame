// Builds the substance data used by the shop: src/data/chemData.json, the 2D
// structures in src/assets/chem/ and the GHS pictograms in src/assets/ghs/.
// Everything comes from PubChem. Run it by hand when a substance is added; the
// output is committed, so the game itself never makes a request.
//
//   node scripts/build-chem-data.mjs
import fs from 'node:fs';
import path from 'node:path';

const REST = 'https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/cid';
const CHEM_DIR = path.resolve('src/assets/chem');
const GHS_DIR = path.resolve('src/assets/ghs');

// Physical data, hazards and storage are quoted from the PubChem record of each
// CID (HSDB, ICSC and the EU classification, Regulation (EC) No 1272/2008).
const SUBSTANCES = {
  ethanol: {
    cid: 702, name: 'Ethanol', formula: 'C₂H₅OH', cas: '64-17-5',
    density: '0.7893 g/cm³ at 20 °C', boiling: '78.24 °C', melting: '−114.14 °C',
    signal: 'Danger', ghs: ['GHS02'], hazards: ['H225: Highly Flammable liquid and vapor'],
    storage: 'Keep tightly closed, cool and away from flame.',
  },
  water: {
    cid: 962, name: 'Water', formula: 'H₂O', cas: '7732-18-5',
    density: '1.000 g/mL at 3.98 °C', boiling: '99.974 °C', melting: '0 °C',
    signal: '', ghs: [], hazards: ['Not classified as hazardous in 99.5% of the reports to ECHA'],
    storage: 'No special storage conditions listed.',
  },
  hcl: {
    cid: 313, name: 'Hydrogen chloride', formula: 'HCl', cas: '7647-01-0',
    density: '1.639 g/L (gas)', boiling: '−85.05 °C', melting: '−114.22 °C',
    signal: 'Danger', ghs: ['GHS05', 'GHS06'], hazards: ['H314: Causes severe skin burns and eye damage', 'H331: Toxic if inhaled'],
    storage: 'Store in cool, dry, well-ventilated location. Separate from oxidizing materials, organic materials, and alkalies.',
  },
  naoh: {
    cid: 14798, name: 'Sodium hydroxide', formula: 'NaOH', cas: '1310-73-2',
    density: '2.13 g/cm³ at 25 °C', boiling: '1388 °C', melting: '323 °C',
    signal: 'Danger', ghs: ['GHS05'], hazards: ['H314: Causes severe skin burns and eye damage'],
    storage: 'Volumetric sodium hydroxide soln used in laboratory must be protected from air to avoid formation of carbonate.',
  },
  cuso4: {
    cid: 24463, name: 'Copper(II) sulfate pentahydrate', formula: 'CuSO₄·5H₂O', cas: '7758-99-8',
    density: '2.286 at 15.6 °C / 4 °C', boiling: 'decomposes above 150 °C (−5 H₂O)', melting: 'decomposes above 110 °C',
    signal: 'Danger', ghs: ['GHS05', 'GHS07', 'GHS09'],
    hazards: ['H302: Harmful if swallowed', 'H318: Causes serious eye damage', 'H400: Very toxic to aquatic life', 'H410: Very toxic to aquatic life with long lasting effects'],
    storage: 'Well closed. Store only in original container.',
  },
  phenolphthalein: {
    cid: 4764, name: 'Phenolphthalein', formula: 'C₂₀H₁₄O₄', cas: '77-09-8',
    density: '1.277 at 32 °C', boiling: 'not listed', melting: '262.5 °C',
    signal: 'Danger', ghs: ['GHS08'],
    hazards: ['H341: Suspected of causing genetic defects', 'H350: May cause cancer', 'H361f: Suspected of damaging fertility'],
    storage: 'P405: Store locked up.',
  },
  nacl: {
    cid: 5234, name: 'Sodium chloride', formula: 'NaCl', cas: '7647-14-5',
    density: '2.17 at 25 °C / 4 °C', boiling: '1465 °C', melting: '800.7 °C',
    signal: '', ghs: [], hazards: ['Not classified as hazardous in 89.2% of the reports to ECHA'],
    storage: 'Keep container tightly closed in a dry and well-ventilated place.',
  },
};

const pause = (ms) => new Promise((r) => setTimeout(r, ms));
async function get(url) {
  await pause(300); // PubChem allows five requests a second
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return res.text();
}

/* ---------- 2D structure ---------- */

function parseSdf(text) {
  const lines = text.split(/\r?\n/);
  const na = +lines[3].slice(0, 3);
  const nb = +lines[3].slice(3, 6);
  const atoms = lines.slice(4, 4 + na).map((l, i) => ({ i, x: +l.slice(0, 10), y: -+l.slice(10, 20), el: l.slice(31, 34).trim(), q: 0, nb: [] }));
  const bonds = lines.slice(4 + na, 4 + na + nb).map((l) => ({ a: +l.slice(0, 3) - 1, b: +l.slice(3, 6) - 1, order: +l.slice(6, 9) }));
  for (const l of lines) {
    if (!l.startsWith('M  CHG')) continue;
    const f = l.slice(6).trim().split(/\s+/).map(Number);
    for (let k = 1; k < f.length; k += 2) atoms[f[k] - 1].q = f[k + 1];
  }
  for (const b of bonds) {
    atoms[b.a].nb.push(b.b);
    atoms[b.b].nb.push(b.a);
  }
  return { atoms, bonds };
}

const SIZE = 17;
const UNIT = 38;
const TEXT = 'fill="currentColor" stroke="none"';
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const charge = (q) => (q ? (Math.abs(q) > 1 ? Math.abs(q) : '') + (q > 0 ? '+' : '−') : '');
/** Label text with subscripts and a raised charge; returns markup and an approximate width. */
function label(parts) {
  let w = 0;
  let out = '';
  let shift = 0;
  for (const [t, mode] of parts) {
    if (!t) continue;
    const to = mode === 'sub' ? 4.5 : mode === 'sup' ? -6.5 : 0;
    const fs = mode ? 11.5 : SIZE;
    out += `<tspan dy="${to - shift}"${mode ? ` font-size="${fs}"` : ''}>${esc(t)}</tspan>`;
    shift = to;
    w += t.length * fs * 0.66;
  }
  return { out, w };
}

function ringOf(atoms, a, b) {
  const prev = new Map([[a, null]]);
  const queue = [a];
  while (queue.length) {
    const u = queue.shift();
    for (const v of atoms[u].nb) {
      if ((u === a && v === b) || prev.has(v)) continue;
      prev.set(v, u);
      if (v === b) {
        const ring = [];
        for (let k = b; k != null; k = prev.get(k)) ring.push(k);
        return ring;
      }
      queue.push(v);
    }
  }
  return null;
}

/** Draw one molecule or ion; returns { svg, x0, y0, x1, y1, key }. */
function drawPart(ids, atoms, bonds) {
  const heavy = ids.filter((i) => atoms[i].el !== 'H');
  const small = heavy.length === 1;
  const alone = ids.length === 1;
  // an ion such as OH⁻ reads better as one symbol than as a drawn bond
  const merged = small && !alone && atoms[heavy[0]].q !== 0;
  if (small && !merged) {
    // PubChem draws bonds to hydrogen short; give them room between two letters
    const c = atoms[heavy[0]];
    for (const i of ids) {
      if (atoms[i].el !== 'H') continue;
      const [dx, dy] = [atoms[i].x - c.x, atoms[i].y - c.y];
      const k = 1 / Math.hypot(dx, dy);
      atoms[i].x = c.x + dx * k;
      atoms[i].y = c.y + dy * k;
    }
  }
  const shown = (i) => (small ? !merged || i === heavy[0] : atoms[i].el !== 'H');
  const P = (i) => [atoms[i].x * UNIT, atoms[i].y * UNIT];
  const box = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity };
  const grow = (x, y, rx, ry) => {
    box.x0 = Math.min(box.x0, x - rx); box.x1 = Math.max(box.x1, x + rx);
    box.y0 = Math.min(box.y0, y - ry); box.y1 = Math.max(box.y1, y + ry);
  };
  let texts = '';
  const gap = new Map();
  for (const i of ids.filter(shown)) {
    const at = atoms[i];
    const [x, y] = P(i);
    if (at.el === 'C' && !alone) { grow(x, y, 2, 2); gap.set(i, 0); continue; }
    const nH = small && !merged ? 0 : at.nb.filter((n) => atoms[n].el === 'H').length;
    const h = nH ? [['H'], nH > 1 ? [String(nH), 'sub'] : ['']] : [];
    const next = at.nb.filter((n) => atoms[n].el !== 'H');
    const right = next.length > 0 && next.every((n) => atoms[n].x > at.x + 0.1) && (nH || at.q);
    const { out, w } = label(right ? [[charge(at.q), 'sup'], ...h, [at.el]] : [[at.el], ...h, [charge(at.q), 'sup']]);
    const own = at.el.length * SIZE * 0.66;
    const cx = nH || at.q ? (right ? x - (w - own) / 2 : x + (w - own) / 2) : x;
    texts += `<text x="${(cx - w / 2).toFixed(1)}" y="${(y + 6).toFixed(1)}">${out}</text>`;
    grow(cx, y, w / 2 + 2, 13);
    gap.set(i, 11);
  }
  let lines = '';
  for (const b of bonds) {
    if (!ids.includes(b.a) || !shown(b.a) || !shown(b.b)) continue;
    const [ax, ay] = P(b.a);
    const [bx, by] = P(b.b);
    const len = Math.hypot(bx - ax, by - ay);
    const [ux, uy] = [(bx - ax) / len, (by - ay) / len];
    const line = (off, trim) => {
      const s = gap.get(b.a) + trim;
      const e = len - gap.get(b.b) - trim;
      lines += `<path d="M${(ax + ux * s - uy * off).toFixed(1)} ${(ay + uy * s + ux * off).toFixed(1)}L${(ax + ux * e - uy * off).toFixed(1)} ${(ay + uy * e + ux * off).toFixed(1)}"/>`;
    };
    if (b.order === 1) { line(0, 0); continue; }
    const ring = ringOf(atoms, b.a, b.b);
    if (!ring) { line(-2.6, 0); line(2.6, 0); continue; }
    const [mx, my] = ring.reduce(([sx, sy], k) => [sx + P(k)[0] / ring.length, sy + P(k)[1] / ring.length], [0, 0]);
    const side = Math.sign((mx - ax) * -uy + (my - ay) * ux) || 1;
    line(0, 0);
    line(5.4 * side, 4.5);
  }
  const key = heavy.map((i) => atoms[i].el + atoms[i].q).sort().join() + ids.length;
  return { svg: `${lines}<g ${TEXT}>${texts}</g>`, key, ...box };
}

function structureSvg(sdf, title) {
  const { atoms, bonds } = parseSdf(sdf);
  const seen = new Set();
  const groups = [];
  for (const at of atoms) {
    if (seen.has(at.i)) continue;
    const ids = [];
    const stack = [at.i];
    seen.add(at.i);
    while (stack.length) {
      const u = stack.pop();
      ids.push(u);
      for (const v of atoms[u].nb) if (!seen.has(v)) { seen.add(v); stack.push(v); }
    }
    groups.push(ids);
  }
  // salts: ions first (cation, then anion), repeated parts collapsed to "5 ×"
  const parts = [];
  for (const ids of groups) {
    const p = drawPart(ids, atoms, bonds);
    p.q = ids.reduce((s, i) => s + atoms[i].q, 0);
    const same = parts.find((o) => o.key === p.key);
    if (same) same.n += 1;
    else parts.push({ ...p, n: 1 });
  }
  parts.sort((a, b) => b.q * b.q - a.q * a.q || b.q - a.q);
  const mid = Math.max(...parts.map((p) => (p.y1 - p.y0) / 2));
  let x = 8;
  let body = '';
  for (const p of parts) {
    if (p.n > 1) {
      body += `<text ${TEXT} x="${x}" y="${(mid + 14).toFixed(1)}">${p.n} ×</text>`;
      x += 32;
    }
    body += `<g transform="translate(${(x - p.x0).toFixed(1)} ${(8 + mid - (p.y0 + p.y1) / 2).toFixed(1)})">${p.svg}</g>`;
    x += p.x1 - p.x0 + 20;
  }
  const w = Math.ceil(x - 12);
  const h = Math.ceil(mid * 2 + 16);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="2D structure of ${esc(title)}"><g fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" font-family="Arial, Helvetica, sans-serif" font-size="${SIZE}">${body}</g></svg>\n`;
}

/* ---------- run ---------- */

fs.mkdirSync(CHEM_DIR, { recursive: true });
fs.mkdirSync(GHS_DIR, { recursive: true });
const data = {};
for (const [key, s] of Object.entries(SUBSTANCES)) {
  const props = JSON.parse(await get(`${REST}/${s.cid}/property/MolecularWeight/JSON`)).PropertyTable.Properties[0];
  fs.writeFileSync(path.join(CHEM_DIR, `${key}.svg`), structureSvg(await get(`${REST}/${s.cid}/SDF?record_type=2d`), s.name));
  data[key] = { ...s, molarMass: Number(props.MolecularWeight) };
  console.log(key, s.cid, props.MolecularWeight);
}
for (const code of new Set(Object.values(SUBSTANCES).flatMap((s) => s.ghs))) {
  fs.writeFileSync(path.join(GHS_DIR, `${code}.svg`), await get(`https://pubchem.ncbi.nlm.nih.gov/images/ghs/${code}.svg`));
}
fs.writeFileSync(path.resolve('src/data/chemData.json'), `${JSON.stringify(data, null, 2)}\n`);
