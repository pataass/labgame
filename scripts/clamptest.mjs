// Verifies the retort stand and its clamps: dragging, holding glassware, first-person pickup and old saves.
import puppeteer from 'puppeteer-core';
import path from 'node:path';

const URL = process.argv[2] || 'http://localhost:4173/?play';
const CHROME = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const SHOTS = path.resolve('scripts/shots');
const KEY = 'chemworks.save.v1';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const browser = await puppeteer.launch({
  executablePath: CHROME, headless: true,
  args: ['--ignore-gpu-blocklist', '--window-size=1440,900', '--no-sandbox'],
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
const ready = async () => {
  await page.waitForFunction(() => !!window.CHEMWORKS, { timeout: 20000 });
  await sleep(900);
};
/** Load the page with this save, or a new lab. The page saves on unload, so the save is written after that. */
async function load(save) {
  await page.goto('about:blank');
  const id = await page.evaluateOnNewDocument(({ KEY, save }) => {
    if (location.protocol.startsWith('http')) save ? localStorage.setItem(KEY, save) : localStorage.removeItem(KEY);
  }, { KEY, save });
  await page.goto(URL, { waitUntil: 'domcontentloaded' });
  await ready();
  await page.removeScriptToEvaluateOnNewDocument(id.identifier);
}
const nodes = () => ev(() => [...window.CHEMWORKS.apparatus.nodes.values()].map((n) => ({
  uid: n.uid, id: n.itemId, y: +n.group.position.y.toFixed(3), x: +n.group.position.x.toFixed(3), clamp: n.clamp && { ...n.clamp },
})));
const qty = (id) => ev((id) => window.CHEMWORKS.game.inventoryQty(id), id);
const screen = (w) => ev((w) => {
  const c = window.CHEMWORKS;
  const r = c.lab.renderer.domElement.getBoundingClientRect();
  c.lab.camera.updateMatrixWorld();
  const v = c.lab.camera.position.clone().set(...w).project(c.lab.camera);
  return { x: r.left + (v.x / 2 + 0.5) * r.width, y: r.top + (0.5 - v.y / 2) * r.height };
}, w);
const spot = (uid, dy) => ev(({ uid, dy }) => {
  const p = window.CHEMWORKS.apparatus.nodes.get(uid).group.position;
  return [p.x, p.y + dy, p.z];
}, { uid, dy });
const rodAt = async (stand, h) => { const p = await spot(stand, h); return [p[0], p[1], p[2] - 0.1]; };
async function drag(from, to) {
  await page.mouse.move(from.x, from.y);
  await page.mouse.down();
  for (let i = 1; i <= 8; i++) {
    await page.mouse.move(from.x + ((to.x - from.x) * i) / 8, from.y + ((to.y - from.y) * i) / 8);
    await sleep(25);
  }
  await page.mouse.up();
  await sleep(250);
}
const aim = async (pos, look) => {
  await ev(({ pos, look }) => {
    const cam = window.CHEMWORKS.lab.camera;
    cam.position.set(...pos);
    cam.up.set(0, 1, 0);
    cam.lookAt(...look);
  }, { pos, look });
  await sleep(200);
};
const prompt = () => ev(() => document.getElementById('fp-prompt').textContent);
const lock = async () => { await ev(() => window.CHEMWORKS.fp._handleLock()); await sleep(150); };
const click = () => ev(() => window.CHEMWORKS.fp._mouseDownHandler({ button: 0, preventDefault() {} }));

try {
  /* ---- new lab ---- */
  await load(null);
  let all = await nodes();
  const stand = all.find((n) => n.id === 'retortStand')?.uid;
  check('a new lab has a stand with two clamps', !!stand && all.filter((n) => n.clamp?.stand === stand).length === 2);
  await shot('50-ui-bench.png');

  /* ---- drag out of the list ---- */
  await ev(() => { const g = window.CHEMWORKS.game; g.addInventory('clamp', 2); g.commit(); });
  await sleep(200);
  const button = async () => {
    const b = await (await page.$('[data-action="place"][data-item="clamp"]')).boundingBox();
    return { x: b.x + 40, y: b.y + b.height / 2 };
  };
  await drag(await button(), await screen(await rodAt(stand, 1.45)));
  let fresh = (await nodes()).find((n) => n.clamp && !all.some((o) => o.uid === n.uid));
  check('a clamp dragged from the list fits the rod', fresh?.clamp.stand === stand && Math.abs(fresh.clamp.height - 1.45) < 0.08, fresh?.clamp);
  const b = await button();
  await page.mouse.move(b.x, b.y);
  await page.mouse.down();
  await page.mouse.move(600, 500, { steps: 5 });
  await page.mouse.move(b.x, b.y, { steps: 5 });
  await page.mouse.up();
  await sleep(200);
  check('dropping it back on the list returns it', (await qty('clamp')) === 1);

  /* ---- hold a flask ---- */
  const flask = all.find((n) => n.id.startsWith('rbFlask')).uid;
  let c = fresh.uid;
  await ev((u) => {
    const a = window.CHEMWORKS.apparatus;
    [...a.nodes.values()].find((n) => n.kind === 'mantle').group.position.x = 0.7;
    a.nodes.get(u).group.position.set(-0.75, 0, 0);
    a._settleAssembly(u);
  }, flask);
  const zone = await ev((u) => {
    const a = window.CHEMWORKS.apparatus;
    const n = a.nodes.get(u);
    return n.bounds.max.y;
  }, flask);
  const neckAt = async () => screen(await spot(flask, zone - 0.12));
  const clampSpot = async () => { const p = await spot(c, 0); return screen([p[0], p[1], p[2]]); };
  await drag(await clampSpot(), await neckAt());
  let cl = (await nodes()).find((n) => n.uid === c);
  check('a clamp dragged onto the flask holds it', cl.clamp.grip === flask, cl.clamp);
  await shot('51-clamp-holds-flask.png');
  const y0 = (await nodes()).find((n) => n.uid === flask).y;
  await ev((u) => { const a = window.CHEMWORKS.apparatus; a.slideClamp(u, a.nodes.get(u).clamp.height + 0.4); a.select(u); }, c);
  await sleep(200);
  const y1 = (await nodes()).find((n) => n.uid === flask).y;
  check('the flask rises with the clamp', Math.abs(y1 - y0 - 0.4) < 0.01, [y0, y1]);
  await shot('52-clamp-raised.png');
  await page.reload({ waitUntil: 'domcontentloaded' });
  await ready();
  all = await nodes();
  check('the raised flask survives a reload', all.find((n) => n.uid === flask).y === y1 && all.find((n) => n.uid === c).clamp.grip === flask);
  await ev((u) => window.CHEMWORKS.apparatus.select(u), c);
  await sleep(150);
  await page.click('[data-action="release"]');
  await sleep(200);
  const y2 = (await nodes()).find((n) => n.uid === flask).y;
  check('letting go sets the flask down', y2 < 0.05, y2);

  /* ---- first person ---- */
  await lock();
  const rod = await rodAt(stand, 1.8);
  await aim([rod[0] + 0.5, 0.9, 1.3], rod);
  let text = await prompt();
  check('first person offers to pick up the stand', /Pick up Retort stand with 3 clamps/.test(text), text);
  await shot('53-fp-aim-stand.png');
  await page.keyboard.press('KeyE');
  await sleep(500);
  all = await nodes();
  check('E takes the stand and its clamps', !all.some((n) => n.id === 'retortStand' || n.id === 'clamp'));
  await shot('54-fp-hold-stand.png');
  await page.reload({ waitUntil: 'domcontentloaded' });
  await ready();
  await lock();
  await aim([0.6, 0.7, 2.2], [0.8, 0, -0.2]);
  check('the stand is still in hand after a reload', /Place Retort stand/.test(await prompt()), await prompt());
  await shot('55-fp-place-stand.png');
  await click();
  await sleep(250);
  all = await nodes();
  const placed = all.find((n) => n.id === 'retortStand');
  check('it is placed with its three clamps', !!placed && all.filter((n) => n.clamp?.stand === placed.uid).length === 3);
  await ev(() => window.CHEMWORKS.fp.pickupInventoryItem('clamp'));
  await sleep(200);
  const target = await rodAt(placed.uid, 0.3);
  await aim([target[0], 0.7, 1.4], target);
  check('a clamp in hand snaps to the rod', /Fit the clamp/.test(await prompt()), await prompt());
  await shot('56-fp-fit-clamp.png');
  await click();
  await sleep(200);
  check('the clamp is fitted', (await nodes()).filter((n) => n.clamp?.stand === placed.uid).length === 4);
  await ev((u) => { const c = window.CHEMWORKS; c.fp._handleUnlock(); c.apparatus.removeNode(u); }, placed.uid);
  check('putting the stand away returns every piece', (await qty('retortStand')) === 1 && (await qty('clamp')) === 4, [await qty('retortStand'), await qty('clamp')]);

  /* ---- a save from before clamps ---- */
  const old = await ev(() => {
    const s = JSON.parse(JSON.stringify(window.CHEMWORKS.game.state));
    s.glasswareRev = 2;
    s.budget = 777;
    s.inventory = [{ uid: 'a', itemId: 'water', qty: 500 }];
    s.placements = [{ uid: 'old-stand', itemId: 'retortStand', position: [0.7, 0, -0.2], quaternion: [0, 0, 0, 1], contents: null, mantle: null }];
    s.connections = [];
    s.heldItem = null;
    return JSON.stringify(s);
  });
  await load(old);
  all = await nodes();
  check('an old save keeps its stand and gains the bench stand', all.filter((n) => n.id === 'retortStand').length === 2 && all.some((n) => n.uid === 'old-stand'));
  check('its clamps are in stock', (await qty('clamp')) === 2);
  check('the rest of the save is unchanged', await ev(() => window.CHEMWORKS.game.state.budget === 777));
  await page.reload({ waitUntil: 'domcontentloaded' });
  await ready();
  check('the stand is only added once', (await nodes()).filter((n) => n.id === 'retortStand').length === 2 && (await qty('clamp')) === 2);
} catch (err) {
  failed++;
  console.error('TEST ERROR:', err.stack);
} finally {
  check('no console errors', !errors.length, errors);
  await browser.close();
  console.log(failed ? `${failed} FAILED` : 'ALL PASSED');
  process.exitCode = failed ? 1 : 0;
}
