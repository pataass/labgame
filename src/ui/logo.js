/**
 * The Chemworks logo, drawn from one set of centre lines: a molecule (mesitylene:
 * an aromatic ring with three methyl groups) and the lettering, whose O is a
 * benzene hexagon. The menu, the canvases and the neon sign in the lab share it.
 * Units: capitals are 100 high, y points up.
 */
export const BRAND_STOPS = ['#2fe0f5', '#4d8dff', '#9a6bff', '#ff5fb0'];
export const WEIGHT = 17;
const GAP = 34;

const hex = (cx, cy, r, from = 90) => Array.from({ length: 6 }, (_, i) => {
  const a = ((from + i * 60) * Math.PI) / 180;
  return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
});

/* Letters: width, then strokes as corner points with a corner radius. */
const LETTERS = {
  C: [72, { p: [[72, 100], [0, 100], [0, 0], [72, 0]], r: 38 }],
  H: [70, { p: [[0, 0], [0, 100]] }, { p: [[70, 0], [70, 100]] }, { p: [[0, 50], [70, 50]] }],
  E: [62, { p: [[62, 100], [0, 100], [0, 0], [62, 0]], r: 20 }, { p: [[0, 50], [54, 50]] }],
  M: [88, { p: [[0, 0], [0, 100], [44, 38], [88, 100], [88, 0]], r: 7 }],
  W: [116, { p: [[0, 100], [29, 0], [58, 82], [87, 0], [116, 100]], r: 7 }],
  O: [96, { p: hex(48, 50, 55.4), r: 9, closed: true }],
  R: [68, { p: [[0, 0], [0, 100], [68, 100], [68, 44], [0, 44]], r: 27 }, { p: [[34, 44], [70, 0]] }],
  K: [68, { p: [[0, 0], [0, 100]] }, { p: [[66, 100], [2, 44]] }, { p: [[26, 65], [70, 0]] }],
  S: [68, { p: [[66, 100], [0, 100], [0, 50], [68, 50], [68, 0], [2, 0]], r: 24.9 }],
};

/** Corner points to a dense line with rounded corners. */
function trace({ p, r = 0, closed = false }) {
  const out = [];
  const n = p.length;
  p.forEach((c, i) => {
    if (!closed && (i === 0 || i === n - 1)) {
      out.push(c);
      return;
    }
    const a = p[(i - 1 + n) % n];
    const b = p[(i + 1) % n];
    const unit = (q) => {
      const l = Math.hypot(q[0] - c[0], q[1] - c[1]);
      return [(q[0] - c[0]) / l, (q[1] - c[1]) / l, l];
    };
    const [u, v] = [unit(a), unit(b)];
    const half = Math.acos(Math.max(-1, Math.min(1, u[0] * v[0] + u[1] * v[1]))) / 2;
    const cut = Math.min(r / Math.tan(half), u[2] * 0.5, v[2] * 0.5);
    const radius = cut * Math.tan(half);
    const m = [u[0] + v[0], u[1] + v[1]];
    const ml = Math.hypot(...m) || 1;
    const o = [c[0] + (m[0] / ml) * (radius / Math.sin(half)), c[1] + (m[1] / ml) * (radius / Math.sin(half))];
    const a0 = Math.atan2(c[1] + u[1] * cut - o[1], c[0] + u[0] * cut - o[0]);
    let turn = Math.atan2(c[1] + v[1] * cut - o[1], c[0] + v[0] * cut - o[0]) - a0;
    turn = Math.atan2(Math.sin(turn), Math.cos(turn));
    const steps = Math.max(2, Math.ceil(Math.abs(turn) / 0.16));
    for (let k = 0; k <= steps; k++) out.push([o[0] + radius * Math.cos(a0 + (turn * k) / steps), o[1] + radius * Math.sin(a0 + (turn * k) / steps)]);
  });
  if (closed) out.push(out[0]);
  return out;
}

function lettering(word) {
  let x = 0;
  const strokes = [];
  for (const ch of word) {
    const [w, ...parts] = LETTERS[ch];
    for (const part of parts) strokes.push({ closed: !!part.closed, points: trace(part).map(([px, py]) => [px + x, py]) });
    x += w + GAP;
  }
  return { strokes, width: x - GAP };
}

export const WORD = lettering('CHEMWORKS');

/** The molecule around (0, 0): atoms, and bonds between them; `double` adds the inner line. */
export const MOLECULE = (() => {
  const ring = hex(0, 0, 44);
  const ends = [0, 2, 4].map((i) => ring[i].map((v) => v * 1.95));
  const bonds = ring.map((a, i) => {
    const b = ring[(i + 1) % 6];
    return { a, b, inner: i % 2 ? null : [a, b].map((q, k) => [q[0] * 0.7 + ([b, a][k][0] - q[0]) * 0.1, q[1] * 0.7 + ([b, a][k][1] - q[1]) * 0.1]) };
  });
  ends.forEach((e, i) => bonds.push({ a: ring[i * 2], b: e, inner: null }));
  return { bonds, atoms: [...ring.map((at) => ({ at, r: 10 })), ...ends.map((at) => ({ at, r: 17 }))], left: -91.5, right: 91.5, top: 103, bottom: -60 };
})();

const f = (v) => +v.toFixed(1);
const line = (points) => points.map(([x, y], i) => `${i ? 'L' : 'M'}${f(x)} ${f(-y)}`).join('');
const WORD_PATH = WORD.strokes.map((s) => line(s.points) + (s.closed ? 'Z' : '')).join('');
const BOND_PATH = MOLECULE.bonds.map((b) => line([b.a, b.b])).join('');
const INNER_PATH = MOLECULE.bonds.filter((b) => b.inner).map((b) => line(b.inner)).join('');
const MARK_BOX = [MOLECULE.left, -MOLECULE.top, MOLECULE.right - MOLECULE.left, MOLECULE.top - MOLECULE.bottom];

const markBody = (paint) => `<g fill="none" stroke="${paint}" stroke-linecap="round"><path stroke-width="10" d="${BOND_PATH}"/><path stroke-width="7" d="${INNER_PATH}"/></g>
  <g fill="${paint}">${MOLECULE.atoms.map(({ at, r }) => `<circle cx="${f(at[0])}" cy="${f(-at[1])}" r="${r}"/>`).join('')}</g>`;

/** The molecule as SVG markup. Without `paint` it carries the brand gradient; `id` must be unique on the page. */
export function markSvg(id, paint) {
  const [x, y, w, h] = MARK_BOX;
  const gradient = paint ? '' : `<defs><linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${x}" y1="${y + h * 0.7}" x2="${x + w}" y2="${y + h * 0.3}">${BRAND_STOPS.map((c, i) => `<stop offset="${i / (BRAND_STOPS.length - 1)}" stop-color="${c}"/>`).join('')}</linearGradient></defs>`;
  return `<svg class="logo-mark" viewBox="${MARK_BOX.map(f).join(' ')}" aria-hidden="true">${gradient}${markBody(paint || `url(#${id})`)}</svg>`;
}

/** The lettering as SVG markup in the current text colour. */
export const wordSvg = () => {
  const m = WEIGHT / 2 + 5;
  return `<svg class="logo-word" viewBox="${-m} ${-100 - m} ${f(WORD.width + 2 * m)} ${100 + 2 * m}" role="img" aria-label="Chemworks"><path fill="none" stroke="currentColor" stroke-width="${WEIGHT}" stroke-linecap="round" stroke-linejoin="round" d="${WORD_PATH}"/></svg>`;
};

/** Brand gradient between two canvas x positions. */
export function brandGradient(ctx, x0, x1) {
  const g = ctx.createLinearGradient(x0, 0, x1, 0);
  BRAND_STOPS.forEach((c, i) => g.addColorStop(i / (BRAND_STOPS.length - 1), c));
  return g;
}

/** Lettering on a canvas; (x, y) is the left end of the baseline, `cap` the height of the capitals. Returns its width. */
export function drawWord(ctx, x, y, cap, paint) {
  const k = cap / 100;
  ctx.save();
  ctx.strokeStyle = paint;
  ctx.lineWidth = WEIGHT * k;
  ctx.lineCap = ctx.lineJoin = 'round';
  ctx.beginPath();
  for (const s of WORD.strokes) s.points.forEach(([px, py], i) => ctx[i ? 'lineTo' : 'moveTo'](x + px * k, y - py * k));
  ctx.stroke();
  ctx.restore();
  return WORD.width * k;
}

/** Molecule on a canvas, `size` high, with its ring centred on (x, y). */
export function drawMark(ctx, x, y, size, paint) {
  const k = size / (MOLECULE.top - MOLECULE.bottom);
  const at = ([px, py]) => [x + px * k, y - py * k];
  ctx.save();
  ctx.strokeStyle = ctx.fillStyle = paint;
  ctx.lineCap = 'round';
  for (const b of MOLECULE.bonds) {
    for (const [seg, w] of [[[b.a, b.b], 10], [b.inner, 7]]) {
      if (!seg) continue;
      ctx.lineWidth = w * k;
      ctx.beginPath();
      ctx.moveTo(...at(seg[0]));
      ctx.lineTo(...at(seg[1]));
      ctx.stroke();
    }
  }
  for (const a of MOLECULE.atoms) {
    ctx.beginPath();
    ctx.arc(...at(a.at), a.r * k, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}
