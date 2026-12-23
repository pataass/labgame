// Verifies real mouse interaction on the 3D bench: click-select, click-to-snap ports, drag-move, deselect.
import puppeteer from 'puppeteer-core';
import path from 'node:path';

const URL = process.argv[2] || 'http://localhost:4173/';
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const SHOTS = path.resolve('scripts/shots');
const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: true,
  args: ['--ignore-gpu-blocklist', '--window-size=1440,900', '--no-sandbox'],
  defaultViewport: { width: 1440, height: 900 },
});
const page = await browser.newPage();
const errors = [];
page.on('console', (m) => { if (['error', 'warn', 'warning'].includes(m.type())) errors.push(`[console.${m.type()}] ` + m.text()); });
page.on('pageerror', (e) => errors.push('[pageerror] ' + e.message));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// world point → viewport pixel coords
async function screenOf(world) {
  return page.evaluate((w) => {
    const c = window.CHEMWORKS;
    const cam = c.lab.camera;
    const rect = c.lab.renderer.domElement.getBoundingClientRect();
    const V = c.apparatus.nodes.values().next().value.group.position.constructor;
    const v = new V(w[0], w[1], w[2]);
    v.project(cam);
    return { x: rect.left + (v.x * 0.5 + 0.5) * rect.width, y: rect.top + (-v.y * 0.5 + 0.5) * rect.height };
  }, world);
}
async function portScreen(uid, portId) {
  const world = await page.evaluate(({ uid, portId }) => {
    const a = window.CHEMWORKS.apparatus;
    const n = a.nodes.get(uid);
    const p = n.ports.find((x) => x.id === portId);
    return a.portWorldPos(n, p).toArray();
  }, { uid, portId });
  return screenOf(world);
}
async function nodeBodyScreen(uid, dy = 0.25) {
  const world = await page.evaluate(({ uid, dy }) => {
    const a = window.CHEMWORKS.apparatus;
    const n = a.nodes.get(uid);
    return [n.group.position.x, n.group.position.y + dy, n.group.position.z];
  }, { uid, dy });
  return screenOf(world);
}
async function clickAt(pt) {
  await page.mouse.move(pt.x, pt.y);
  await sleep(60);
  await page.mouse.down();
  await sleep(60);
  await page.mouse.up();
  await sleep(220);
}
const state = () =>
  page.evaluate(() => {
    const a = window.CHEMWORKS.apparatus;
    return {
      selected: a.selectedUid,
      conns: a.connections.map((c) => `${c.a.uid}:${c.a.port}↔${c.b.uid}:${c.b.port}`),
      nodes: [...a.nodes.values()].map((n) => ({ uid: n.uid, item: n.itemId, pos: n.group.position.toArray().map((v) => +v.toFixed(2)) })),
    };
  });

try {
  await page.goto(URL, { waitUntil: 'networkidle0', timeout: 30000 });
  await page.evaluate(() => localStorage.clear());
  await page.reload({ waitUntil: 'networkidle0' });
  await page.waitForFunction(() => !!window.CHEMWORKS, { timeout: 15000 });
  await sleep(1000);

  // give the player the c1 kit and place the parts via API (same as inventory PLACE buttons)
  const ids = await page.evaluate(() => {
    const c = window.CHEMWORKS, g = c.game, a = c.apparatus;
    g.state.clock += 0;
    for (const it of [{ itemId: 'stillHead', qty: 1 }, { itemId: 'liebigCondenser', qty: 1 }, { itemId: 'receivingAdapter', qty: 1 }, { itemId: 'receivingFlask100', qty: 1 }]) {
      g.addInventory(it.itemId, it.qty);
    }
    const head = a.placeFromInventory('stillHead');
    const cond = a.placeFromInventory('liebigCondenser');
    const adapter = a.placeFromInventory('receivingAdapter');
    const recv = a.placeFromInventory('receivingFlask100');
    a.select(null);
    return { flask: 'node-flask-1', head: head.uid, cond: cond.uid, adapter: adapter.uid, recv: recv.uid };
  });
  await sleep(300);
  console.log('IDS', JSON.stringify(ids));

  // 1) click flask body → selects flask
  await clickAt(await nodeBodyScreen(ids.flask, 0.28));
  let s = await state();
  console.log('1) after clicking flask body → selected =', s.selected, s.selected === ids.flask ? 'OK' : 'FAIL');

  // 2) click cyan cone-bottom port on still head → snaps flask↔head
  await clickAt(await portScreen(ids.head, 'cone-bottom'));
  s = await state();
  console.log('2) after clicking head cone-bottom port → conns =', JSON.stringify(s.conns));

  // 3) click still head body → selects head; click condenser socket-in port → snaps
  await clickAt(await nodeBodyScreen(ids.head, 0.2));
  s = await state();
  console.log('3) after clicking head body → selected =', s.selected, s.selected === ids.head ? 'OK' : 'FAIL');
  await clickAt(await portScreen(ids.cond, 'socket-in'));
  s = await state();
  console.log('4) after clicking condenser socket-in → conns =', JSON.stringify(s.conns));

  // 5) select condenser, click adapter socket → snaps; then adapter → receiver
  await clickAt(await nodeBodyScreen(ids.cond, 0));
  s = await state();
  console.log('5) after clicking condenser body → selected =', s.selected, s.selected === ids.cond ? 'OK' : 'FAIL');
  await clickAt(await portScreen(ids.adapter, 'socket-in'));
  s = await state();
  console.log('6a) after clicking adapter socket-in → conns =', JSON.stringify(s.conns));
  await clickAt(await nodeBodyScreen(ids.adapter, 0.3));
  s = await state();
  console.log('6b) after clicking adapter body → selected =', s.selected, s.selected === ids.adapter ? 'OK' : 'FAIL');
  await clickAt(await portScreen(ids.recv, 'socket'));
  s = await state();
  console.log('6c) after clicking receiver socket → conns =', JSON.stringify(s.conns), s.conns.length === 4 ? 'OK' : 'FAIL');
  if (s.conns.length !== 4) errors.push(`[test] expected 4 joints, got ${s.conns.length}`);
  await page.screenshot({ path: path.join(SHOTS, '30-pointer-assembled.png') });

  // 7) click empty bench → deselect
  await clickAt({ x: 720, y: 760 });
  s = await state();
  console.log('7) after clicking empty bench → selected =', s.selected);

  // 8) drag the mantle+flask assembly: press on flask, move, release
  const before = (await state()).nodes.find((n) => n.item === 'heatingMantle').pos;
  const p0 = await nodeBodyScreen(ids.flask, 0.28);
  await page.mouse.move(p0.x, p0.y);
  await sleep(60);
  await page.mouse.down();
  await sleep(60);
  await page.mouse.move(p0.x + 60, p0.y + 10, { steps: 8 });
  await sleep(80);
  await page.mouse.move(p0.x + 130, p0.y + 25, { steps: 8 });
  await sleep(80);
  await page.mouse.up();
  await sleep(300);
  s = await state();
  const after = s.nodes.find((n) => n.item === 'heatingMantle').pos;
  const flaskAfter = s.nodes.find((n) => n.uid === ids.flask).pos;
  console.log('8) drag assembly: mantle', JSON.stringify(before), '→', JSON.stringify(after), '| flask', JSON.stringify(flaskAfter), '| conns kept:', s.conns.length);
  if (after[0] - before[0] < 0.05) errors.push('[test] dragging the flask did not move the mantle');
  await page.screenshot({ path: path.join(SHOTS, '31-pointer-dragged.png') });

  // 9) orbit with drag on empty space should still work (controls enabled after drag)
  const controlsEnabled = await page.evaluate(() => window.CHEMWORKS.lab.controls.enabled);
  console.log('9) orbit controls enabled after interactions:', controlsEnabled);
} catch (err) {
  errors.push('[test] ' + err.message + '\n' + err.stack);
} finally {
  console.log('ERRORS:', errors.length ? '\n' + errors.join('\n') : 'none');
  await browser.close();
  process.exit(errors.length ? 1 : 0);
}
