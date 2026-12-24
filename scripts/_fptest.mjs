import puppeteer from 'puppeteer-core';
import path from 'node:path';
const URL = 'http://localhost:4173/?play';
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const SHOTS = path.resolve('scripts/shots');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const browser = await puppeteer.launch({
  executablePath: CHROME, headless: true,
  args: ['--ignore-gpu-blocklist', '--window-size=1440,900', '--no-sandbox'],
  defaultViewport: { width: 1440, height: 900 },
});
const page = await browser.newPage();
const logs = [];
page.on('console', (m) => { if (['error', 'warn', 'warning'].includes(m.type())) logs.push(`[${m.type()}] ${m.text()}`); });
page.on('pageerror', (e) => logs.push('[pageerror] ' + e.message + '\n' + (e.stack || '')));

const ev = (fn, arg) => page.evaluate(fn, arg);
async function aim(pos, look) {
  await ev(({ pos, look }) => {
    const c = window.CHEMWORKS;
    c.lab.camera.position.set(...pos);
    c.lab.camera.up.set(0, 1, 0);
    c.lab.camera.lookAt(...look);
  }, { pos, look });
  await sleep(180);
}
async function state() {
  return ev(() => {
    const c = window.CHEMWORKS;
    const fp = c.fp;
    return {
      locked: fp.isLocked,
      lockEl: document.pointerLockElement === fp.dom,
      hold: fp.hold ? { kind: fp.hold.kind, itemId: fp.hold.itemId, amount: fp.hold.amount && +fp.hold.amount.toFixed(1) } : null,
      prompt: document.getElementById('fp-prompt')?.textContent || '',
      promptShow: document.getElementById('fp-prompt')?.classList.contains('show'),
      hand: document.getElementById('fp-hand')?.textContent || '',
      ghost: fp.ghost.visible,
      place: fp.placeTarget ? { type: fp.placeTarget.type, surface: fp.placeTarget.surface?.id, port: fp.placeTarget.port?.id, onSupport: fp.placeTarget.onSupport?.def?.name } : null,
      pour: fp.pourTarget ? fp.pourTarget.itemId : null,
      nodes: [...c.apparatus.nodes.values()].map((n) => ({ uid: n.uid, item: n.itemId, pos: n.group.position.toArray().map((v) => +v.toFixed(2)) })),
      conns: c.apparatus.connections.length,
      inv: c.game.state.inventory.map((e) => `${e.itemId}×${+e.qty.toFixed(1)}`),
      bottles: c.game.state.bottles.map((b) => ({ uid: b.uid, vol: b.contents?.volume ?? null, label: b.label?.name || null })),
      deliveries: c.game.state.deliveries.length,
      budget: c.game.state.budget,
      view: document.querySelector('#views .view.active')?.id,
      balVessel: c.stations._balVessel?.itemId || null,
      balRaw: +(c.stations._balRawMass || 0).toFixed(2),
      box: (() => { const b = c.stations.boxState; return { held: b.held, sealed: b.sealed, sealing: +b.sealing.toFixed(2), bottleUid: b.bottleUid, onPad: b.onPad, shipping: b.shipping, flap: b.flapProgress }; })(),
      uvLid: c.stations.uv.lidOpen,
      calT: +c.stations.ph.calT.toFixed(2),
    };
  });
}
async function ensureLocked() {
  let s = await state();
  if (!s.locked) {
    await ev(() => window.CHEMWORKS.fp._handleLock());
    await sleep(80);
  }
}
async function ensureUnlockedReal() {
  const s = await state();
  if (!s.locked) return;
  if (s.lockEl) {
    await ev(() => document.exitPointerLock());
    await sleep(200);
  } else {
    await ev(() => window.CHEMWORKS.fp._handleUnlock());
    await sleep(80);
  }
}

try {
  await page.goto(URL, { waitUntil: 'domcontentloaded', timeout: 30000 });
  await ev(() => localStorage.clear());
  await page.reload({ waitUntil: 'domcontentloaded', timeout: 30000 });
  await page.waitForFunction(() => !!window.CHEMWORKS, { timeout: 15000 });
  await sleep(1200);
  await page.screenshot({ path: path.join(SHOTS, 'fp-00-start.png') });

  // 1) click ENTER FIRST-PERSON
  await page.click('#fp-enter');
  await sleep(600);
  let s = await state();
  console.log('1) click enter → locked:', s.locked, '| lockEl:', s.lockEl);
  const realLock = s.locked && s.lockEl;
  await ensureLocked();
  await aim([0.25, 0.70, 2.75], [-0.62, 0.78, 0.08]);
  s = await state();
  console.log('2) aim flask → prompt:', JSON.stringify(s.prompt), '| show:', s.promptShow);
  await page.screenshot({ path: path.join(SHOTS, 'fp-01-aim-flask.png') });

  // 2) E pick up flask
  await page.keyboard.press('KeyE');
  await sleep(250);
  s = await state();
  console.log('3) E pickup flask → hold:', JSON.stringify(s.hold), '| nodes:', s.nodes.length, '| hand:', s.hand);
  await sleep(350);
  await page.screenshot({ path: path.join(SHOTS, 'fp-02-hold-flask.png') });

  // 3) aim bench and LMB place
  await aim([0.25, 0.70, 2.75], [0.42, 0.0, 0.12]);
  s = await state();
  console.log('4) aim bench → ghost:', s.ghost, '| place:', JSON.stringify(s.place), '| prompt:', JSON.stringify(s.prompt));
  if (realLock) await page.mouse.click(720, 450);
  else await ev(() => window.CHEMWORKS.fp._mouseDownHandler({ button: 0, preventDefault() {} }));
  await sleep(300);
  s = await state();
  console.log('5) LMB place flask → hold:', JSON.stringify(s.hold), '| nodes:', JSON.stringify(s.nodes));
  await page.screenshot({ path: path.join(SHOTS, 'fp-03-placed.png') });

  // 4) snap still head onto flask: add inventory, pick from stockroom shelf via API, aim at flask
  const snapSetup = await ev(() => {
    const c = window.CHEMWORKS;
    c.game.addInventory('stillHead', 1);
    c.game.commit();
    return true;
  });
  await sleep(500);
  await ev(() => window.CHEMWORKS.fp.pickupInventoryItem('stillHead'));
  await sleep(200);
  const flaskPos = (await state()).nodes.find((n) => n.item === 'rbFlask250').pos;
  await aim([0.25, 0.70, 2.75], [flaskPos[0], flaskPos[1] + 0.3, flaskPos[2]]);
  s = await state();
  console.log('6) aim flask holding still head → place:', JSON.stringify(s.place), '| prompt:', JSON.stringify(s.prompt), '| ghost:', s.ghost);
  await page.screenshot({ path: path.join(SHOTS, 'fp-04-snap-ghost.png') });
  if (realLock) await page.mouse.click(720, 450);
  else await ev(() => window.CHEMWORKS.fp._mouseDownHandler({ button: 0, preventDefault() {} }));
  await sleep(300);
  s = await state();
  console.log('7) snap → conns:', s.conns, '| nodes:', s.nodes.map((n) => `${n.item}@${n.pos}`).join(' '));

  // 5) reagent pour: place erlenmeyer on bench via API, pick water from shelves, aim at erlenmeyer, hold F
  await ev(() => {
    const c = window.CHEMWORKS;
    const n = c.apparatus.createNode('erlenmeyer250', { position: [0.62, 0, 0.34] });
    c.apparatus.syncToState(true);
    c.game.emit('change');
    c.fp.pickupShelfReagent('water');
    return n.uid;
  });
  await sleep(250);
  // use direct camera position in front of erlenmeyer so it hits
  await aim([0.62, 0.56, 0.95], [0.62, 0.28, 0.34]);
  s = await state();
  console.log('8) aim water bottle at erlenmeyer → pour target:', s.pour, '| prompt:', JSON.stringify(s.prompt), '| hand:', s.hand);
  await page.keyboard.down('KeyF');
  await sleep(700);
  await page.screenshot({ path: path.join(SHOTS, 'fp-05-pouring.png') });
  const mid = await state();
  await sleep(600);
  await page.keyboard.up('KeyF');
  await sleep(150);
  const poured = await ev(() => {
    const c = window.CHEMWORKS;
    const n = [...c.apparatus.nodes.values()].find((x) => x.itemId === 'erlenmeyer250');
    return { erlenVol: +n.contents.volume.toFixed(1), waterStock: +c.game.inventoryQty('water').toFixed(1) };
  });
  console.log('9) pour result:', JSON.stringify(poured), '| mid-hold amount:', JSON.stringify(mid.hold), '| prompt:', JSON.stringify(mid.prompt));
  await page.keyboard.press('KeyG');
  await sleep(200);
  s = await state();
  console.log('10) G put away → hold:', JSON.stringify(s.hold));

  // 6) analytical balance: put erlenmeyer on pan
  const erlPos = (await state()).nodes.find((n) => n.item === 'erlenmeyer250').pos;
  await ev((uid) => {
    const c = window.CHEMWORKS;
    c.fp.pickupNode(uid);
  }, (await state()).nodes.find((n) => n.item === 'erlenmeyer250').uid);
  await sleep(150);
  await aim([2.78, 0.70, 1.15], [2.78, 0.155, -0.16]);
  s = await state();
  console.log('11) aim balance with erlenmeyer → place:', JSON.stringify(s.place), '| prompt:', JSON.stringify(s.prompt), '| ghost:', s.ghost);
  await page.screenshot({ path: path.join(SHOTS, 'fp-06-balance-ghost.png') });
  await ev(() => window.CHEMWORKS.fp.tryPlaceHeld());
  await sleep(350);
  s = await state();
  console.log('12) placed on pan → balVessel:', s.balVessel, '| balRaw:', s.balRaw, '| nodes:', s.nodes.map((n) => `${n.item}@${n.pos}`).join(' '));
  await page.screenshot({ path: path.join(SHOTS, 'fp-07-balance-reading.png') });

  // 7) analytical stations hover + E
  await aim([3.3, 0.66, 0.55], [3.3, 0.12, -0.3]);
  s = await state();
  console.log('13) aim pH meter → prompt:', JSON.stringify(s.prompt));
  await page.keyboard.press('KeyE');
  await sleep(150);
  s = await state();
  console.log('    E calibrate → calT:', s.calT);
  await aim([3.72, 0.64, 0.55], [3.72, 0.12, -0.22]);
  s = await state();
  console.log('14) aim UV-Vis → prompt:', JSON.stringify(s.prompt));
  await page.keyboard.press('KeyE');
  await sleep(200);
  s = await state();
  console.log('    E lid → uvLid:', s.uvLid);
  await sleep(400);
  await page.screenshot({ path: path.join(SHOTS, 'fp-08-analytical.png') });

  // 8) terminal: aim + E → unlocks + opens store
  await aim([-1.78, 0.72, 0.35], [-1.85, 0.09, -0.94]);
  s = await state();
  console.log('15) aim terminal → prompt:', JSON.stringify(s.prompt));
  await page.keyboard.press('KeyE');
  await sleep(500);
  s = await state();
  console.log('16) E terminal → view:', s.view, '| locked:', s.locked);
  await page.screenshot({ path: path.join(SHOTS, 'fp-09-store-from-terminal.png') });
  await ev(() => window.CHEMWORKS.switchTab('bench'));
  await sleep(300);
  await ensureLocked();

  // 9) delivery crate: queue, advance clock, aim crate, E unpack
  await ev(() => {
    const c = window.CHEMWORKS;
    c.game.queueDelivery([{ itemId: 'beaker250', qty: 1 }], 5);
    c.game.state.clock += 10;
    c.game.commit();
  });
  await sleep(900);
  await aim([-1.92, 0.55, 2.5], [-1.92, -0.78, 3.6]);
  s = await state();
  console.log('17) aim delivery crate → prompt:', JSON.stringify(s.prompt), '| deliveries:', s.deliveries);
  await page.screenshot({ path: path.join(SHOTS, 'fp-10-crate.png') });
  await page.keyboard.press('KeyE');
  await sleep(900);
  s = await state();
  console.log('18) E unpack crate → deliveries:', s.deliveries, '| inv:', s.inv.join(', '));

  // 9b) stockroom shelf placement (returns glassware to inventory)
  await ev(() => window.CHEMWORKS.fp.pickupInventoryItem('beaker250'));
  await sleep(200);
  await aim([-2.35, 0.70, 0.0], [-3.67, 0.57, -0.14]);
  s = await state();
  console.log('18b) aim stockroom shelf holding beaker → place:', JSON.stringify(s.place), '| prompt:', JSON.stringify(s.prompt), '| ghost:', s.ghost);
  await page.screenshot({ path: path.join(SHOTS, 'fp-10b-shelf-ghost.png') });
  if (realLock) await page.mouse.click(720, 450);
  else await ev(() => window.CHEMWORKS.fp._mouseDownHandler({ button: 0, preventDefault() {} }));
  await sleep(300);
  s = await state();
  console.log('18c) LMB shelf → hold:', JSON.stringify(s.hold), '| inv:', s.inv.join(', '));

  // 10) packaging flow: craft a valid labelled bottle in state, accept c1
  await ev(() => {
    const c = window.CHEMWORKS;
    const { ITEMS, CONTRACTS } = c;
    const b = c.game.addBottle();
    b.contents = { volume: 120, water: 30, ethanol: 90, hcl: 0, naoh: 0, cuso4: 0, salt: 0, indicator: false, temp: 22, pressure: 0 };
    b.label = {
      name: 'Ethanol',
      formula: 'C2H5OH',
      value: '75.0',
      unit: '% v/v',
      volume: '120',
      batchId: 'B-2601',
      hazards: ['GHS02'],
    };
    c.game.acceptContract(CONTRACTS.c1);
    c.game.commit();
    return b.uid;
  });
  await sleep(500);
  // aim at tray bottle on packaging desk (slot z=1.16, x=-3.04) from front
  await aim([-2.4, 0.6, 1.16], [-3.04, 0.12, 1.16]);
  s = await state();
  console.log('19) aim tray bottle → prompt:', JSON.stringify(s.prompt));
  await page.screenshot({ path: path.join(SHOTS, 'fp-11-bottle-tray.png') });
  await page.keyboard.press('KeyE');
  await sleep(250);
  s = await state();
  console.log('20) E pickup bottle → hold:', JSON.stringify(s.hold), '| hand:', s.hand);
  // aim at shipping box on pack desk: box at (-3.55,0,1.42)
  await aim([-2.6, 0.62, 1.42], [-3.55, 0.12, 1.42]);
  s = await state();
  console.log('21) aim shipping box holding bottle → place:', JSON.stringify(s.place), '| prompt:', JSON.stringify(s.prompt), '| ghost:', s.ghost);
  await sleep(300);
  await page.screenshot({ path: path.join(SHOTS, 'fp-12-bottle-in-box-ghost.png') });
  if (realLock) await page.mouse.click(720, 450);
  else await ev(() => window.CHEMWORKS.fp._mouseDownHandler({ button: 0, preventDefault() {} }));
  await sleep(300);
  s = await state();
  console.log('22) LMB place bottle → hold:', JSON.stringify(s.hold), '| box:', JSON.stringify(s.box));
  // aim box again and E seal
  await aim([-2.6, 0.62, 1.42], [-3.55, 0.12, 1.42]);
  s = await state();
  console.log('23) aim box with bottle → prompt:', JSON.stringify(s.prompt));
  await page.keyboard.press('KeyE');
  await sleep(250);
  await page.screenshot({ path: path.join(SHOTS, 'fp-13-sealing.png') });
  await sleep(900);
  s = await state();
  console.log('24) E seal → box:', JSON.stringify(s.box));
  await page.screenshot({ path: path.join(SHOTS, 'fp-14-sealed.png') });
  // E lift box
  await aim([-2.6, 0.62, 1.42], [-3.55, 0.12, 1.42]);
  s = await state();
  console.log('25) aim sealed box → prompt:', JSON.stringify(s.prompt));
  await page.keyboard.press('KeyE');
  await sleep(300);
  s = await state();
  console.log('26) E lift box → hold:', JSON.stringify(s.hold), '| box:', JSON.stringify(s.box));
  await page.screenshot({ path: path.join(SHOTS, 'fp-15-hold-box.png') });
  // carry to pad: aim pad surface and LMB place, then E on sealed box to ship
  await aim([0.65, 0.72, 2.75], [0.65, -0.9, 3.95]);
  s = await state();
  console.log('27) aim outgoing pad holding box → place:', JSON.stringify(s.place), '| prompt:', JSON.stringify(s.prompt));
  await sleep(250);
  await page.screenshot({ path: path.join(SHOTS, 'fp-16-pad-ghost.png') });
  if (realLock) await page.mouse.click(720, 450);
  else await ev(() => window.CHEMWORKS.fp._mouseDownHandler({ button: 0, preventDefault() {} }));
  await sleep(350);
  s = await state();
  console.log('28) LMB place box on pad → hold:', JSON.stringify(s.hold), '| box:', JSON.stringify(s.box));
  await page.screenshot({ path: path.join(SHOTS, 'fp-17-box-on-pad.png') });
  await aim([0.65, 0.55, 2.85], [0.65, -0.86, 3.95]);
  s = await state();
  console.log('29) aim sealed box on pad → prompt:', JSON.stringify(s.prompt));
  await page.keyboard.press('KeyE');
  await sleep(900);
  s = await state();
  console.log('30) E ship → budget:', s.budget, '| bottles:', JSON.stringify(s.bottles), '| box:', JSON.stringify(s.box));
  await page.screenshot({ path: path.join(SHOTS, 'fp-18-shipped.png') });

  await ensureUnlockedReal();
  console.log('FINAL STATE:', JSON.stringify(await state()));
  console.log('REAL POINTER LOCK:', realLock);
} catch (err) {
  console.error('TEST ERROR:', err.message, '\n', err.stack);
} finally {
  console.log('CONSOLE LOGS:', logs.length ? '\n' + logs.join('\n') : 'none');
  await browser.close();
}
