// Verifies the label printer: real pictograms loaded once, one material per printed label, and labels freed after shipping.
import puppeteer from 'puppeteer-core';
import { CHROME_ARGS, findChrome, isProblem } from './lib/chrome.mjs';

const URL = process.argv[2] || 'http://localhost:4173/?play';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const browser = await puppeteer.launch({ executablePath: findChrome(), headless: true, args: CHROME_ARGS, defaultViewport: { width: 1440, height: 900 } });
const page = await browser.newPage();
const errors = [];
const requests = [];
page.on('console', (m) => { if (isProblem(m)) errors.push(m.text()); });
page.on('pageerror', (e) => errors.push(e.message));
page.on('request', (r) => requests.push(r.url()));
let failed = 0;
const check = (name, ok, detail = '') => {
  if (!ok) failed++;
  console.log(`${ok ? 'OK  ' : 'FAIL'} ${name}${detail !== '' ? ` (${JSON.stringify(detail)})` : ''}`);
};
const ev = (fn, arg) => page.evaluate(fn, arg);
const stats = () => ev(() => window.CHEMWORKS.stations.labelStats());
/** Put bottles of ethanol on the packaging tray, each with this batch ID. */
const tray = async (batches) => {
  await ev((batches) => {
    const { game } = window.CHEMWORKS;
    game.state.bottles = batches.map((batchId, i) => ({
      uid: `bottle-${i}`,
      contents: { volume: 200, water: 20, ethanol: 180, hcl: 0, naoh: 0, cuso4: 0, salt: 0, temp: 22, pressure: 0 },
      label: { name: 'Ethanol', formula: 'C2H5OH', value: 90, valueUnit: '%', valueLabel: 'Purity', batchId, date: '1 JAN 2026', hazards: ['GHS02', 'GHS07'] },
    }));
    game.emit('change');
  }, batches);
  await sleep(300);
};
/** The label meshes on shipping bottles in the scene. */
const worn = () => ev(() => {
  const found = [];
  window.CHEMWORKS.lab.scene.traverse((o) => { if (o.userData.label?.name === 'Ethanol' && o.userData.label.batchId !== 'STOCK') found.push(o); });
  return { meshes: found.length, materials: new Set(found.map((o) => o.material.uuid)).size, geometries: new Set(found.map((o) => o.geometry.uuid)).size };
});

try {
  await page.goto(URL, { waitUntil: 'domcontentloaded' });
  await ev(() => localStorage.clear());
  await page.reload({ waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => !!window.CHEMWORKS, { timeout: 20000 });
  requests.length = 0;
  await sleep(500);
  const start = await stats();

  await tray(['CW-1', 'CW-1', 'CW-1', 'CW-2']);
  const w = await worn();
  check('bottles with the same label share its material and shape', w.meshes === 4 && w.materials === 2 && w.geometries === 1, w);

  // the pixels of a label: red frame and black flame of the pictogram, not an emoji on a square
  const ink = await ev(() => {
    let label;
    window.CHEMWORKS.lab.scene.traverse((o) => { if (o.userData.label?.batchId === 'CW-1') label = o; });
    const c = label.material.map.image;
    const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data;
    let red = 0;
    for (let i = 0; i < d.length; i += 4) if (d[i] === 239 && d[i + 1] === 47 && d[i + 2] === 50) red++;
    return red;
  });
  check('the pictograms are the official ones', ink > 1500, ink);

  for (let i = 0; i < 12; i++) await tray([`CW-A${i}`, `CW-B${i}`]);
  await sleep(1800);
  const after = await stats();
  check('reprinting does not pile up labels', after.labels === start.labels + 2, { start, after });
  check('printing loads no files', !requests.some((u) => /\.svg/.test(u)), requests);

  // disposal of the texture itself, on the way out in a parcel
  await ev(() => {
    window.freed = 0;
    window.CHEMWORKS.lab.scene.traverse((o) => {
      if (o.userData.label?.batchId !== 'CW-A11') return;
      o.material.addEventListener('dispose', () => window.freed++);
      o.material.map.addEventListener('dispose', () => window.freed++);
    });
  });
  const inBox = await ev(() => {
    const { stations, game } = window.CHEMWORKS;
    game.state.bottles = game.state.bottles.slice(0, 1);
    return stations.placeBottleInBox('bottle-0');
  });
  await sleep(1900);
  check('a bottle moved into the box keeps its label', inBox && (await ev(() => window.freed)) === 0 && (await worn()).meshes === 1);
  const paid = await ev(() => {
    const { game, stations, CONTRACTS } = window.CHEMWORKS;
    const bottle = game.getBottle('bottle-0');
    game.acceptContract(CONTRACTS.c1);
    Object.assign(bottle.contents, { volume: 100, water: 10, ethanol: 90 });
    bottle.label.hazards = ['GHS02'];
    stations.boxState.sealed = true;
    return stations.shipParcel();
  });
  await sleep(2000);
  check('the parcel ships and its label texture and material are freed', paid && (await ev(() => window.freed)) === 2, { paid, freed: await ev(() => window.freed) });
  const end = await stats();
  check('nothing is left behind', end.labels === start.labels && end.users === start.users, { start, end });

  await ev(() => { document.querySelector('[data-tab="labeler"], [data-view="labeler"]')?.click(); });
  await tray(['CW-9']);
  await sleep(300);
  const buttons = await page.$$eval('.hazard-btn img', (imgs) => imgs.filter((i) => i.complete && i.naturalWidth > 0).length);
  check('the label printer shows all nine pictograms', buttons === 9, buttons);
} catch (err) {
  failed++;
  console.error('TEST ERROR:', err.stack);
} finally {
  check('no console errors', !errors.length, errors);
  await browser.close();
  console.log(failed ? `${failed} FAILED` : 'ALL PASSED');
  process.exitCode = failed ? 1 : 0;
}
