// Verifies the knobs, switches and keys on the machines with a real mouse, without the side panel,
// and that a save from before the glassware was drawn to scale is refitted.
import puppeteer from 'puppeteer-core';
import { CHROME_ARGS, findChrome, isProblem, shotsDir } from './lib/chrome.mjs';
import path from 'node:path';

const URL = process.argv[2] || 'http://localhost:4173/?play';
const SHOTS = shotsDir();
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const browser = await puppeteer.launch({ executablePath: findChrome(), headless: true, args: CHROME_ARGS, defaultViewport: { width: 1440, height: 900 } });
const page = await browser.newPage();
const errors = [];
page.on('console', (m) => { if (isProblem(m)) errors.push(m.text()); });
page.on('pageerror', (e) => errors.push(e.message));
let failed = 0;
const check = (name, ok, detail = '') => {
  if (!ok) failed++;
  console.log(`${ok ? 'OK  ' : 'FAIL'} ${name}${detail !== '' ? ` (${JSON.stringify(detail)})` : ''}`);
};
const ev = (fn, arg) => page.evaluate(fn, arg);
const ready = async () => {
  await page.waitForFunction(() => !!window.CHEMWORKS, { timeout: 20000 });
  await sleep(700);
};
/** Look straight at a control and return its pixel. `find` is its machine or item id and its label. */
const at = async (owner, label) => {
  const p = await ev(([owner, label]) => {
    const { apparatus, stations, lab } = window.CHEMWORKS;
    const node = [...apparatus.nodes.values()].find((n) => n.itemId === owner);
    const inside = (c) => { let o = c.mesh; while (o && o !== stations[owner]?.group) o = o.parent; return !!o; };
    const control = (node ? node.controls : stations.controls.filter(inside)).find((c) => c.label().startsWith(label));
    if (!control) return null;
    lab.scene.updateMatrixWorld(true);
    const V = lab.camera.position.constructor;
    const target = control.mesh.getWorldPosition(new V());
    const out = new V(0, 0, 1).transformDirection(control.mesh.matrixWorld);
    if (out.y < 0.1) out.y += 0.35;
    lab.camera.position.copy(target).addScaledVector(out.normalize(), 0.55);
    lab.camera.lookAt(target);
    lab.controls.target.copy(target);
    lab.camera.updateMatrixWorld(true);
    const v = target.project(lab.camera);
    const r = lab.renderer.domElement.getBoundingClientRect();
    return { x: r.left + (v.x / 2 + 0.5) * r.width, y: r.top + (0.5 - v.y / 2) * r.height };
  }, [owner, label]);
  if (!p) throw new Error(`No control "${label}" on ${owner}`);
  await page.mouse.move(p.x, p.y);
  await sleep(60);
  return p;
};
const press = async (owner, label) => {
  const p = await at(owner, label);
  await page.mouse.click(p.x, p.y);
  await sleep(150);
};
const node = (id, key) => ev(([id, key]) => {
  const n = [...window.CHEMWORKS.apparatus.nodes.values()].find((n) => n.itemId === id);
  return JSON.parse(JSON.stringify(n[key] ?? null));
}, [id, key]);
const station = (id, keys) => ev(([id, keys]) => keys.map((k) => window.CHEMWORKS.stations[id][k]), [id, keys]);
/** What an instrument shows now. */
const shows = (id) => ev(async (id) => {
  const { screen } = window.CHEMWORKS.stations[id];
  const redraw = screen.redraw;
  let last = null;
  screen.redraw = (d) => { last = d; };
  await new Promise((r) => setTimeout(r, 150));
  screen.redraw = redraw;
  return last;
}, id);

try {
  await page.goto(URL, { waitUntil: 'domcontentloaded' });
  await ev(() => localStorage.clear());
  await page.reload({ waitUntil: 'domcontentloaded' });
  await ready();
  await ev(() => document.querySelectorAll('#lab-guide').forEach((e) => (e.style.display = 'none')));

  /* ---- heating mantle ---- */
  await press('heatingMantle', 'Switch the heater on');
  check('clicking the rocker switches the mantle on', (await node('heatingMantle', 'mantle')).on);
  check('nothing had to be selected', await ev(() => window.CHEMWORKS.apparatus.selectedUid === null));
  let p = await at('heatingMantle', 'Heating power');
  check('the dial says what it is set to', /Heating power 75%/.test(await ev(() => document.querySelector('.control-tip').textContent)));
  await page.mouse.down();
  await page.mouse.move(p.x - 40, p.y, { steps: 8 });
  await page.mouse.up();
  let power = (await node('heatingMantle', 'mantle')).power;
  check('dragging the dial turns it down', power > 0.4 && power < 0.7, power);
  p = await at('heatingMantle', 'Heating power');
  const zoom = () => ev(() => window.CHEMWORKS.lab.camera.position.distanceTo(window.CHEMWORKS.lab.controls.target));
  const z0 = await zoom();
  await page.mouse.wheel({ deltaY: -120 });
  await sleep(100);
  check('the wheel turns it one step up and does not zoom', Math.abs((await node('heatingMantle', 'mantle')).power - power - 0.05) < 1e-6 && Math.abs((await zoom()) - z0) < 1e-6);
  await page.screenshot({ path: path.join(SHOTS, '70-mantle-controls.png') });
  await press('heatingMantle', 'Switch the heater off');
  check('clicking again switches it off', !(await node('heatingMantle', 'mantle')).on);

  /* ---- burette ---- */
  await ev(() => {
    const { game, apparatus: a } = window.CHEMWORKS;
    for (const id of ['burette50', 'beaker250', 'labJack']) game.addInventory(id, 1);
    game.addInventory('naoh1m', 100);
    const b = a.placeFromInventory('burette50');
    const k = a.placeFromInventory('beaker250');
    k.group.position.set(b.group.position.x + 0.2, 0, b.group.position.z);
    a.placeFromInventory('labJack');
    a.select(null);
  });
  await press('burette50', 'Open the stopcock');
  check('an empty burette does not open', !(await node('burette50', 'burette')).open);
  await press('burette50', 'Fill with');
  check('clicking the funnel fills it', (await node('burette50', 'burette')).volume === 50);
  await press('burette50', 'Open the stopcock');
  await sleep(900);
  const run = await ev(() => {
    const a = window.CHEMWORKS.apparatus;
    const [b, k] = ['burette50', 'beaker250'].map((id) => [...a.nodes.values()].find((n) => n.itemId === id));
    return { left: b.burette.volume, got: k.contents.volume, under: a.vesselUnderBurette(b) === k, naoh: k.contents.naoh };
  });
  check('the stopcock runs NaOH into the beaker, slid under the tip', run.under && run.left < 50 && Math.abs(50 - run.left - run.got) < 1e-6 && run.naoh > 0, run);
  await press('burette50', 'Close the stopcock');
  const shut = (await node('burette50', 'burette')).volume;
  await sleep(300);
  check('closing it stops the flow', (await node('burette50', 'burette')).volume === shut);

  /* ---- lab jack ---- */
  await at('labJack', 'Lab jack at');
  const h0 = (await node('labJack', 'jack')).height;
  for (let i = 0; i < 4; i++) { await page.mouse.wheel({ deltaY: -120 }); await sleep(40); }
  check('winding the knob raises the jack', (await node('labJack', 'jack')).height > h0 + 0.03);

  /* ---- balance ---- */
  await ev(() => {
    const { apparatus: a, stations } = window.CHEMWORKS;
    const k = [...a.nodes.values()].find((n) => n.itemId === 'beaker250');
    Object.assign(k.contents, { volume: 100, water: 100, naoh: 0 });
    k.group.position.set(stations.balance.group.position.x, 0.155, stations.balance.group.position.z);
  });
  check('the balance weighs', (await shows('balance')).reading === '99.7000', await shows('balance'));
  await press('balance', 'Change between g');
  check('UNIT changes to mg', (await shows('balance')).reading === '99700.0', await shows('balance'));
  await press('balance', 'Tare');
  check('TARE sets it to zero', Number((await shows('balance')).reading) === 0 && (await shows('balance')).tared);
  await press('balance', 'Switch the balance off');
  check('ON/OFF blanks the display', !(await shows('balance')).on);
  await press('balance', 'Change between g');
  check('keys do nothing while it is off', (await station('balance', ['unit']))[0] === 1);
  await press('balance', 'Switch the balance on');
  await page.screenshot({ path: path.join(SHOTS, '71-balance-keys.png') });

  /* ---- pH meter ---- */
  const move = (spot) => ev((spot) => {
    const { apparatus: a, stations } = window.CHEMWORKS;
    const k = [...a.nodes.values()].find((n) => n.itemId === 'beaker250');
    k.group.position.copy(spot === 'ph' ? stations.ph.probePoint : stations.uv.samplePoint);
  }, spot);
  await press('balance', 'Adjust with');
  await move('ph');
  await press('balance', 'Adjust with');
  check('CAL runs the balance through its weight', Number((await shows('balance')).reading) === 200000, await shows('balance'));
  check('the pH meter reads the sample', (await shows('ph')).reading === '7.00', await shows('ph'));
  await press('ph', 'Hold');
  await press('ph', 'Release');
  await press('ph', 'Change between pH');
  check('MODE shows millivolts', (await shows('ph')).unit === 'mV');
  await press('ph', 'Hold');
  await move('uv');
  check('HOLD keeps the reading', (await shows('ph')).held && (await shows('ph')).unit === 'mV');
  await press('ph', 'Calibrate');
  await sleep(2100);
  check('CAL calibrates it', (await station('ph', ['calibrated']))[0]);

  /* ---- UV-Vis ---- */
  await ev(() => {
    const k = [...window.CHEMWORKS.apparatus.nodes.values()].find((n) => n.itemId === 'beaker250');
    Object.assign(k.contents, { volume: 100, water: 100, cuso4: 0.02 });
  });
  await press('uv', 'Open the sample lid');
  const green = (await shows('uv')).reading;
  check('with the lid open it reads', green === 'ABS 0.300', green);
  await press('uv', 'Change between absorbance');
  check('A/%T changes to transmittance', (await shows('uv')).reading === '%T 50.1', (await shows('uv')).reading);
  await press('uv', 'Change between absorbance');
  await at('uv', 'Wavelength');
  for (let i = 0; i < 10; i++) { await page.mouse.wheel({ deltaY: -120 }); await sleep(30); }
  const red = (await shows('uv'));
  check('the dial moves the wavelength, and copper absorbs more in the red', red.nm === 590 && Number(red.reading.slice(4)) > 0.3, red);
  await press('uv', 'Take this sample');
  check('ZERO takes the sample as the blank', (await shows('uv')).reading === 'ABS 0.000', (await shows('uv')).reading);
  await page.screenshot({ path: path.join(SHOTS, '72-uvvis-keys.png') });

  /* ---- walking ---- */
  await ev(() => window.CHEMWORKS.fp._handleLock());
  const face = (label) => ev((label) => {
    const { apparatus, lab } = window.CHEMWORKS;
    const m = [...apparatus.nodes.values()].find((n) => n.itemId === 'heatingMantle');
    const t = m.controls.find((c) => c.label().startsWith(label)).mesh.getWorldPosition(lab.camera.position.clone());
    lab.camera.position.set(t.x, 0.72, t.z + 0.8); // standing at the bench
    lab.camera.lookAt(t);
  }, label).then(() => sleep(200));
  await face('Switch the heater on');
  const mid = await ev(() => document.getElementById('fp-prompt').textContent);
  check('walking, the switch has its own prompt', /ESwitch the heater on/.test(mid), mid);
  await page.keyboard.press('KeyE');
  await sleep(120);
  check('E works it', (await node('heatingMantle', 'mantle')).on);
  await face('Heating power');
  power = (await node('heatingMantle', 'mantle')).power;
  await page.mouse.wheel({ deltaY: 120 });
  await sleep(100);
  check('the wheel turns the dial', Math.abs(power - (await node('heatingMantle', 'mantle')).power - 0.05) < 1e-6);
  await ev(() => window.CHEMWORKS.fp._handleUnlock());

  /* ---- a save with glassware at the old size ---- */
  const old = { version: 1, glasswareRev: 3, name: 'Old', mode: 'contracts', budget: 321, clock: 5, inventory: [], bottles: [], connections: [
    { id: 'c1', a: { uid: 'f', port: 'socket' }, b: { uid: 'h', port: 'cone-bottom' } }], placements: [
    { uid: 'm', itemId: 'heatingMantle', position: [0.2, 0, 0], quaternion: [0, 0, 0, 1], mantle: { on: false, power: 0.4 } },
    { uid: 'f', itemId: 'rbFlask250', position: [0.2, 0.59, 0], quaternion: [0, 0, 0, 1], contents: { volume: 80, water: 80, ethanol: 0, hcl: 0, naoh: 0, cuso4: 0, salt: 0, temp: 22, pressure: 0 } },
    { uid: 'h', itemId: 'stillHead', position: [0.2, 1.12, 0], quaternion: [0, 0, 0, 1] },
    { uid: 's', itemId: 'retortStand', position: [-0.4, 0, 0], quaternion: [0, 0, 0, 1] },
    { uid: 'c', itemId: 'clamp', position: [0, 0, 0], quaternion: [0, 0, 0, 1], clamp: { stand: 's', height: 1.17, yaw: 0, reach: 0.6, grip: 'f', at: 0.5 } },
    { uid: 'j', itemId: 'labJack', position: [0.9, 0, 0], quaternion: [0, 0, 0, 1], jack: { height: 1 } }] };
  const script = await page.evaluateOnNewDocument((s) => { localStorage.clear(); localStorage.setItem('chemworks.save.v1', s); }, JSON.stringify(old));
  await page.reload({ waitUntil: 'domcontentloaded' });
  await ready();
  await page.removeScriptToEvaluateOnNewDocument(script.identifier);
  const refit = await ev(() => {
    const { apparatus: a, game } = window.CHEMWORKS;
    const n = (u) => a.nodes.get(u);
    return { seated: a.vesselOnMantle(n('m'))?.uid, joints: a.connections.length, grip: n('c').clamp.grip, jack: n('j').jack.height, volume: Math.round(n('f').contents.volume), power: n('m').mantle.power, budget: game.state.budget, rev: game.state.glasswareRev };
  });
  check('an old save is refitted: flask in the nest, joint, clamp and contents kept', JSON.stringify(refit) === JSON.stringify({ seated: 'f', joints: 1, grip: 'f', jack: 0.5, volume: 80, power: 0.4, budget: 321, rev: 4 }), refit);
  await page.reload({ waitUntil: 'domcontentloaded' });
  await ready();
  check('it is only shrunk once', await ev(() => window.CHEMWORKS.apparatus.nodes.get('j').jack.height === 0.5));
} catch (err) {
  failed++;
  console.error('TEST ERROR:', err.stack);
} finally {
  check('no console errors', !errors.length, errors);
  await browser.close();
  console.log(failed ? `${failed} FAILED` : 'ALL PASSED');
  process.exitCode = failed ? 1 : 0;
}
