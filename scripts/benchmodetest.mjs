// Verifies bench mode (Q): entering and leaving, building and moving a setup with real mouse drags, pulling pieces off.
import puppeteer from 'puppeteer-core';
import { CHROME_ARGS, findChrome, shotsDir } from './lib/chrome.mjs';
import path from 'node:path';

const URL = process.argv[2] || 'http://localhost:4173/?play';
const CHROME = findChrome();
const SHOTS = shotsDir();
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const browser = await puppeteer.launch({
  executablePath: CHROME, headless: true,
  args: CHROME_ARGS,
  defaultViewport: { width: 1440, height: 900 },
});
const page = await browser.newPage();
const errors = [];
page.on('console', (m) => { if (['error', 'warn', 'warning'].includes(m.type())) errors.push(m.text()); });
page.on('pageerror', (e) => errors.push(e.message));
let failed = 0;
const check = (name, ok, detail = '') => {
  if (!ok) failed++;
  console.log(`${ok ? 'OK  ' : 'FAIL'} ${name}${detail !== '' ? ` (${JSON.stringify(detail)})` : ''}`);
};
const ev = (fn, arg) => page.evaluate(fn, arg);
const shot = (name) => page.screenshot({ path: path.join(SHOTS, name) });
const press = async (key) => { await page.keyboard.press(key); await sleep(350); };
const bench = () => ev(() => window.CHEMWORKS.fp.bench?.surface.id || null);
const cam = () => ev(() => { const c = window.CHEMWORKS.lab.camera; return [...c.position.toArray(), ...c.quaternion.toArray()]; });
const near = (a, b, tol = 0.02) => a.every((v, i) => Math.abs(v - b[i]) < tol);
const locked = () => ev(() => window.CHEMWORKS.fp.isLocked && !!document.pointerLockElement);

const toScreen = (w) => ev((w) => {
  const { lab } = window.CHEMWORKS;
  const r = lab.renderer.domElement.getBoundingClientRect();
  lab.camera.updateMatrixWorld();
  const v = lab.camera.position.clone().set(...w).project(lab.camera);
  return { x: r.left + (v.x / 2 + 0.5) * r.width, y: r.top + (0.5 - v.y / 2) * r.height };
}, w);
const pos = (uid) => ev((u) => window.CHEMWORKS.apparatus.nodes.get(u).group.position.toArray(), uid);
const port = async (uid, id) => toScreen(await ev(([u, id]) => {
  const a = window.CHEMWORKS.apparatus;
  const n = a.nodes.get(u);
  return a.portWorldPos(n, n.ports.find((p) => p.id === id)).toArray();
}, [uid, id]));
/** A pixel where a click really lands on this piece, not on a joint or something in front of it. */
const handle = (uid) => ev((u) => {
  const { lab, apparatus: a } = window.CHEMWORKS;
  const n = a.nodes.get(u);
  const box = a._footprint(n);
  const r = lab.renderer.domElement.getBoundingClientRect();
  const found = [];
  for (let i = 1; i < 12; i++) for (let j = 1; j < 12; j++) for (const k of [0.3, 0.5, 0.7]) {
    const v = box.min.clone().set(box.min.x + (box.max.x - box.min.x) * i / 12, box.min.y + (box.max.y - box.min.y) * j / 12, box.min.z + (box.max.z - box.min.z) * k).project(lab.camera);
    if (Math.abs(v.x) > 0.97 || Math.abs(v.y) > 0.97) continue;
    if (!a._activePortHit(v) && a._nodeHit(v) === n) found.push({ x: r.left + (v.x / 2 + 0.5) * r.width, y: r.top + (0.5 - v.y / 2) * r.height });
  }
  return found[Math.floor(found.length / 2)] || null;
}, uid);
async function drag(from, to, { shift = false, hold = false } = {}) {
  if (!from) throw new Error('nothing to grab');
  if (shift) await page.keyboard.down('Shift');
  await page.mouse.move(from.x, from.y);
  await page.mouse.down();
  for (let i = 1; i <= 10; i++) {
    await page.mouse.move(from.x + ((to.x - from.x) * i) / 10, from.y + ((to.y - from.y) * i) / 10);
    await sleep(25);
  }
  if (hold) { await sleep(150); return; }
  await page.mouse.up();
  if (shift) await page.keyboard.up('Shift');
  await sleep(250);
}
const joints = () => ev(() => {
  const a = window.CHEMWORKS.apparatus;
  const id = (u) => a.nodes.get(u).itemId;
  return a.connections.map((c) => [id(c.a.uid), id(c.b.uid)].sort().join('+')).sort();
});
/** Setups that touch nothing: not the bench, not a support, not held by a clamp. */
const floating = () => ev(() => {
  const a = window.CHEMWORKS.apparatus;
  const out = [];
  for (const asm of new Set([...a.nodes.values()].map((n) => n.assembly))) {
    const ns = [...asm].map((u) => a.nodes.get(u));
    if (ns.some((n) => n.clamp?.stand || a._supportUnder(n)) || a._clampsHolding(asm).length) continue;
    const low = Math.min(...ns.map((n) => a._footprint(n).min.y));
    if (low > 0.03 || low < -0.05) out.push([ns.map((n) => n.itemId).join('+'), +low.toFixed(3)]);
  }
  return out;
});
const layout = () => ev(() => window.CHEMWORKS.apparatus.serialize().placements.map((p) => [p.uid, ...p.position.map((v) => +v.toFixed(3))]));

try {
  await page.goto('about:blank');
  await page.goto(URL, { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => !!window.CHEMWORKS, { timeout: 20000 });
  await sleep(900);
  await page.keyboard.press('KeyQ');
  await sleep(200);

  /* ---- enter from the free cursor ---- */
  await ev(() => { const f = window.CHEMWORKS.fp; if (f.bench) f.leaveBench(); });
  const parts = await ev(() => {
    const { apparatus: a, game } = window.CHEMWORKS;
    const out = {};
    for (const id of ['stillHead', 'liebigCondenser', 'receivingAdapter', 'receivingFlask100']) {
      game.addInventory(id, 2);
      out[id] = a.placeFromInventory(id).uid;
    }
    for (const n of a.nodes.values()) { if (n.itemId.startsWith('rbFlask')) out.flask = n.uid; if (n.kind === 'mantle') out.mantle = n.uid; }
    a.select(null);
    return out;
  });
  await sleep(300);
  const before = await cam();
  const spot = await toScreen([-1.25, 0, 0.5]);
  await page.mouse.click(spot.x, spot.y);
  await press('KeyQ');
  check('click a bench and press Q opens it', (await bench()) === 'bench', await bench());
  check('stock cannot be placed in bench mode', !(await page.$('[data-action="place"]')));
  check('the Walk button is hidden', await ev(() => document.getElementById('fp-enter').hidden));
  await shot('60-bench-mode.png');

  /* ---- build a distillation setup by dragging ---- */
  await drag(await handle(parts.stillHead), await port(parts.flask, await ev((u) => window.CHEMWORKS.apparatus.nodes.get(u).ports[0].id, parts.flask)), { hold: true });
  check('near a joint it says what will connect', /Let go to connect/.test(await ev(() => document.getElementById('fp-hint').textContent)), await ev(() => document.getElementById('fp-hint').textContent));
  await shot('61-bench-mode-joint.png');
  await page.mouse.up();
  await sleep(250);
  await drag(await handle(parts.liebigCondenser), await port(parts.stillHead, 'cone-side'));
  await drag(await handle(parts.receivingAdapter), await port(parts.liebigCondenser, 'cone-out'));
  const outPort = await ev((u) => window.CHEMWORKS.apparatus.nodes.get(u).ports.find((p) => p.type === 'cone').id, parts.receivingAdapter);
  await drag(await handle(parts.receivingFlask100), await port(parts.receivingAdapter, outPort));
  check('four drags build the whole setup', (await joints()).length === 4, await joints());
  check('the game accepts it for distilling', await ev((u) => { const p = window.CHEMWORKS.sim.findDistillPath(u); return !!(p?.receiver && p.hasCondenser); }, parts.flask));
  check('nothing floats', !(await floating()).length, await floating());
  await shot('62-bench-mode-built.png');

  /* ---- move it as one ---- */
  const p0 = await Promise.all(Object.values(parts).map(pos));
  let from = await handle(parts.flask);
  await drag(from, { x: from.x - 60, y: from.y + 25 });
  const p1 = await Promise.all(Object.values(parts).map(pos));
  const d = p1.map((p, i) => p.map((v, k) => v - p0[i][k]));
  check('the whole setup moves together, mantle too', Math.hypot(...d[0]) > 0.05 && d.every((v) => near(v, d[0], 0.002)), d[0]);
  check('no joint came loose', (await joints()).length === 4);

  /* ---- Esc takes a drag back ---- */
  const l0 = await layout();
  from = await handle(parts.liebigCondenser);
  await drag(from, { x: from.x + 40, y: from.y + 120 }, { shift: true, hold: true });
  check('Shift and drag pulls the condenser out', (await joints()).length === 2, await joints());
  await press('Escape');
  await page.mouse.up();
  await page.keyboard.up('Shift');
  check('Esc during a drag puts everything back', (await joints()).length === 4 && JSON.stringify(await layout()) === JSON.stringify(l0) && (await bench()) === 'bench');

  /* ---- pull one piece off ---- */
  from = await handle(parts.receivingFlask100);
  await drag(from, { x: from.x - 30, y: from.y + 130 }, { shift: true });
  check('Shift and drag takes one piece off', (await joints()).length === 3, await joints());
  from = await handle(parts.liebigCondenser);
  await drag(from, { x: from.x - 60, y: from.y + 170 }, { shift: true });
  check('a piece from the middle comes off alone', (await joints()).length === 1, await joints());
  check('what is left over does not float', !(await floating()).length, await floating());
  await shot('63-bench-mode-detached.png');

  /* ---- reload keeps it ---- */
  const saved = await layout();
  await page.reload({ waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => !!window.CHEMWORKS);
  await sleep(900);
  const again = await layout();
  check('a reload keeps every piece in place', saved.every((p) => { const q = again.find((o) => o[0] === p[0]); return q && near(p.slice(1), q.slice(1), 0.01); }));
  check('a reload starts outside bench mode', (await bench()) === null);

  /* ---- a clamp and a loose bottle ---- */
  await page.mouse.click(spot.x, spot.y);
  await press('KeyQ');
  await ev(() => window.CHEMWORKS.stations.placeReagentBottle({ itemId: 'water', amount: 50, position: { x: -1.1, y: 0, z: 0.4 } }));
  await sleep(200);
  const bottleAt = () => ev(() => {
    const { stations, lab } = window.CHEMWORKS;
    const ray = window.CHEMWORKS.apparatus.raycaster;
    const r = lab.renderer.domElement.getBoundingClientRect();
    for (let y = r.top; y < r.bottom; y += 8) for (let x = r.left; x < r.right; x += 8) {
      const v = { x: ((x - r.left) / r.width) * 2 - 1, y: 1 - ((y - r.top) / r.height) * 2 };
      ray.setFromCamera(v, lab.camera);
      const h = stations.looseBottleHit(ray, window.CHEMWORKS.fp.bench.surface);
      if (h) return { x: x + 4, y: y + 12, p: h.entry.group.position.toArray() };
    }
    return null;
  });
  const b0 = await bottleAt();
  check('the reagent bottle can be found on the bench', !!b0);
  await drag(b0, { x: b0.x + 90, y: b0.y });
  const b1 = await bottleAt();
  check('a reagent bottle can be moved', b1.p[0] - b0.p[0] > 0.1 && Math.abs(b1.p[1] - b0.p[1]) < 1e-6, [b0.p, b1.p]);
  await press('KeyQ');
  check('Q leaves bench mode', (await bench()) === null && !(await ev(() => document.getElementById('fp-enter').hidden)));
  check('the view goes back', near(await cam(), before, 0.05));

  /* ---- the analytical bench ---- */
  const beaker = await ev(() => {
    const { apparatus: a, game } = window.CHEMWORKS;
    game.addInventory('receivingFlask100', 1);
    const n = a.placeFromInventory('receivingFlask100');
    n.group.position.set(3.5, 0, 0.3);
    a.syncToState(true);
    a.select(null);
    return n.uid;
  });

  /* ---- from walking ---- */
  await page.click('#fp-enter');
  await sleep(700);
  check('walking works', await locked());
  await ev(() => { const c = window.CHEMWORKS.lab.camera; c.position.set(3.2, c.position.y, 1.9); c.lookAt(3.2, 0, 0.3); });
  await sleep(200);
  const walk = await cam();
  await press('KeyQ');
  await sleep(300);
  check('Q while walking opens the bench in view', (await bench()) === 'analyticalBench' && !(await locked()), await bench());
  await shot('64-bench-mode-analytical.png');
  from = await handle(beaker);
  const q0 = await pos(beaker);
  await drag(from, { x: from.x - 60, y: from.y + 20 });
  const q1 = await pos(beaker);
  check('a piece stays on the analytical bench', q1[0] > 2.44 && q1[0] < 3.98 && Math.hypot(q1[0] - q0[0], q1[2] - q0[2]) > 0.05, [q0, q1]);
  from = await handle(beaker);
  await drag(from, { x: 20, y: from.y });
  check('it cannot be dragged off the bench', (await pos(beaker))[0] >= 2.44, await pos(beaker));
  await sleep(1400); // the browser refuses a new pointer lock for about a second
  await press('KeyQ');
  await sleep(500);
  check('Q returns to walking', (await bench()) === null && (await locked()));
  check('at the same spot, looking the same way', near(await cam(), walk, 0.05), [walk, await cam()]);

  /* ---- packaging desk, Esc, and hands full ---- */
  await ev(() => { const c = window.CHEMWORKS.lab.camera; c.position.set(-1.6, c.position.y, 1.45); c.lookAt(-3, 0, 1.45); });
  await sleep(200);
  await press('KeyQ');
  await sleep(300);
  check('the packaging desk opens too', (await bench()) === 'packDesk', await bench());
  await shot('65-bench-mode-packdesk.png');
  await press('Escape');
  check('Esc leaves bench mode', (await bench()) === null);
  await sleep(500); // leaving may take the mouse back, and a click would then place the piece
  if (await locked()) await press('Tab');
  await ev(() => window.CHEMWORKS.fp.pickupInventoryItem('stillHead'));
  await page.mouse.click(spot.x, spot.y);
  await press('KeyQ');
  check('Q does nothing with a piece in hand', (await bench()) === null && (await ev(() => !!window.CHEMWORKS.fp.hold)));
} catch (err) {
  failed++;
  console.error('TEST ERROR:', err.stack);
} finally {
  check('no console errors', !errors.length, errors);
  await browser.close();
  console.log(failed ? `${failed} FAILED` : 'ALL PASSED');
  process.exitCode = failed ? 1 : 0;
}
