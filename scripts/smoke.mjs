// Dev smoke test: drives the built app in headless Chrome via puppeteer-core.
// Usage: node scripts/smoke.mjs [url]
import puppeteer from 'puppeteer-core';
import path from 'node:path';
import fs from 'node:fs';

const URL = process.argv[2] || 'http://localhost:4173/?play';
const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const SHOTS = path.resolve('scripts/shots');
fs.mkdirSync(SHOTS, { recursive: true });

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: true,
  args: ['--ignore-gpu-blocklist', '--window-size=1440,900', '--no-sandbox'],
  defaultViewport: { width: 1440, height: 900 },
});

const page = await browser.newPage();
const errors = [];
const logs = [];
page.on('console', (msg) => {
  const type = msg.type();
  const text = msg.text();
  logs.push(`[${type}] ${text}`);
  if (type === 'error' || type === 'warn' || type === 'warning') errors.push(`[console.${type}] ${text}`);
});
page.on('pageerror', (err) => errors.push(`[pageerror] ${err.message}\n${err.stack || ''}`));
page.on('requestfailed', (req) => errors.push(`[requestfailed] ${req.url()} ${req.failure()?.errorText}`));

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const shot = async (name) => page.screenshot({ path: path.join(SHOTS, `${name}.png`) });
const summary = () =>
  page.evaluate(() => {
    const c = window.CHEMWORKS;
    if (!c) return null;
    const s = c.game.state;
    return {
      budget: s.budget,
      clock: s.clock,
      inventory: s.inventory.map((e) => `${e.itemId}×${Math.round(e.qty * 10) / 10}`),
      nodes: [...c.apparatus.nodes.values()].map((n) => ({
        uid: n.uid,
        itemId: n.itemId,
        pos: n.group.position.toArray().map((v) => Math.round(v * 100) / 100),
        vol: n.contents ? Math.round(n.contents.volume * 10) / 10 : null,
        eth: n.contents ? Math.round((n.contents.ethanol / Math.max(n.contents.volume, 0.001)) * 1000) / 10 : null,
        temp: n.contents ? Math.round(n.contents.temp * 10) / 10 : null,
        boiling: !!n.boiling,
      })),
      connections: c.apparatus.connections.map((x) => `${x.a.uid}:${x.a.port}↔${x.b.uid}:${x.b.port}`),
      deliveries: s.deliveries.map((d) => ({ eta: d.eta, arrived: s.clock >= d.eta, items: d.items.map((i) => `${i.itemId}×${i.qty}`) })),
      bottles: s.bottles.map((b) => ({
        uid: b.uid,
        vol: b.contents ? Math.round(b.contents.volume * 10) / 10 : null,
        label: b.label ? `${b.label.name} ${b.label.value}${b.label.valueUnit} [${b.label.hazards.join(',')}]` : null,
      })),
      contracts: { active: s.contracts.active.map((a) => a.id), completed: s.contracts.completed.map((a) => a.id), failed: s.contracts.failed.map((a) => a.id) },
    };
  });

const click = async (selector) => {
  await page.waitForSelector(selector, { visible: true, timeout: 5000 });
  await page.click(selector);
  await sleep(120);
};

try {
  await page.goto(URL, { waitUntil: 'load', timeout: 30000 });
  await page.evaluate(() => localStorage.clear());
  await page.reload({ waitUntil: 'load' });
  await page.waitForFunction(() => !!window.CHEMWORKS, { timeout: 15000 });
  await sleep(1800);
  await shot('01-bench-initial');
  console.log('INITIAL', JSON.stringify(await summary(), null, 1));

  // --- accept contract #1 via UI ---
  await click('.tab[data-view="contracts"]');
  await sleep(300);
  await shot('02-contracts');
  await click('[data-contract-action="accept"][data-id="c1"]');
  await sleep(200);

  // --- buy kit via store UI ---
  await click('.tab[data-view="store"]');
  await sleep(200);
  for (const id of ['stillHead', 'liebigCondenser', 'receivingAdapter', 'receivingFlask100', 'ethanol60', 'bottlePack']) {
    // switch category if button not visible
    const found = await page.evaluate((itemId) => {
      const b = document.querySelector(`[data-store-action="add"][data-id="${itemId}"]`);
      if (b) { b.click(); return true; }
      return false;
    }, id);
    if (!found) {
      const cats = await page.evaluate((itemId) => {
        const item = window.CHEMWORKS.game && window.__CATS;
        return null;
      }, id);
      // click through category buttons until found
      const catIds = ['glassware', 'hardware', 'reagents', 'consumables'];
      for (const c of catIds) {
        const has = await page.$(`[data-store-action="cat"][data-id="${c}"]`);
        if (!has) continue;
        await page.evaluate((cid) => document.querySelector(`[data-store-action="cat"][data-id="${cid}"]`)?.click(), c);
        await sleep(80);
        const ok = await page.evaluate((itemId) => {
          const b = document.querySelector(`[data-store-action="add"][data-id="${itemId}"]`);
          if (b) { b.click(); return true; }
          return false;
        }, id);
        if (ok) break;
      }
    }
    await sleep(120);
  }
  await shot('03-store-cart');
  await click('[data-store-action="checkout"]');
  await sleep(200);
  console.log('AFTER ORDER', JSON.stringify(await summary(), null, 1));

  // --- wait for delivery (15 lab min) ---
  await page.waitForFunction(
    () => window.CHEMWORKS.game.state.deliveries.length > 0 && window.CHEMWORKS.game.state.deliveries.every((d) => window.CHEMWORKS.game.state.clock >= d.eta),
    { timeout: 40000, polling: 250 }
  );
  await sleep(300);
  await click('.tab[data-view="inventory"]');
  await sleep(300);
  await shot('04-inventory-arrived');
  const unpackIds = await page.evaluate(() => [...document.querySelectorAll('[data-inv-action="unpack"]:not([disabled])')].map((b) => b.dataset.id));
  for (const id of unpackIds) {
    await page.evaluate((did) => document.querySelector(`[data-inv-action="unpack"][data-id="${did}"]`)?.click(), id);
    await sleep(150);
  }
  console.log('AFTER UNPACK', JSON.stringify(await summary(), null, 1));

  // --- place equipment on bench via inventory UI ---
  for (const id of ['stillHead', 'liebigCondenser', 'receivingAdapter', 'receivingFlask100']) {
    await click('.tab[data-view="inventory"]');
    await sleep(150);
    await click(`[data-inv-action="place"][data-id="${id}"]`);
    await sleep(250);
  }
  await shot('05-bench-parts-placed');
  const placed = await summary();
  console.log('PLACED', JSON.stringify(placed.nodes, null, 1));

  // --- connect flask -> still head -> condenser -> receiver via apparatus API (port logic) ---
  const connectRes = await page.evaluate(() => {
    const a = window.CHEMWORKS.apparatus;
    const byItem = (id) => [...a.nodes.values()].find((n) => n.itemId === id);
    const flask = byItem('rbFlask250');
    const head = byItem('stillHead');
    const cond = byItem('liebigCondenser');
    const adapter = byItem('receivingAdapter');
    const recv = byItem('receivingFlask100');
    const out = [];
    const r1 = a.connect(flask.uid, 'socket', head.uid, 'cone-bottom');
    out.push(['flask-head', r1]);
    const r2 = a.connect(head.uid, 'cone-side', cond.uid, 'socket-in');
    out.push(['head-cond', r2]);
    out.push(['cond-recv without adapter (must be null)', a.connect(cond.uid, 'cone-out', recv.uid, 'socket')]);
    const r3 = a.connect(cond.uid, 'cone-out', adapter.uid, 'socket-in');
    out.push(['cond-adapter', r3]);
    const r4 = a.connect(adapter.uid, 'cone-out', recv.uid, 'socket');
    out.push(['adapter-recv', r4]);
    return { out, conns: a.connections.length };
  });
  console.log('CONNECT', JSON.stringify(connectRes));
  if (connectRes.conns !== 4) errors.push(`[test] expected 4 joints, got ${connectRes.conns}`);
  await sleep(400);
  await shot('06-bench-assembled');

  // --- charge flask with 200 mL ethanol60 via inventory UI ---
  await click('.tab[data-view="inventory"]');
  await sleep(200);
  // flask should be selected (connect selects?) -> select flask on bench if not
  await page.evaluate(() => {
    const a = window.CHEMWORKS.apparatus;
    const flask = [...a.nodes.values()].find((n) => n.itemId === 'rbFlask250');
    a.select(flask.uid);
  });
  await sleep(150);
  await click('.tab[data-view="inventory"]');
  await sleep(200);
  await page.evaluate(() => document.querySelector('[data-inv-action="add"][data-id="ethanol60"]')?.click());
  await sleep(250);
  console.log('AFTER CHARGE', JSON.stringify(await summary(), null, 1));

  // --- turn on heater via bench UI ---
  await click('.tab[data-view="bench"]');
  await sleep(250);
  await page.evaluate(() => {
    const a = window.CHEMWORKS.apparatus;
    const mantle = [...a.nodes.values()].find((n) => n.kind === 'mantle');
    a.select(mantle.uid);
  });
  await sleep(150);
  await page.evaluate(() => document.querySelector('[data-action="heater-toggle"]')?.click());
  await sleep(300);
  await shot('07-bench-heating');

  // wait for distillation; poll receiver volume
  let last = '';
  for (let i = 0; i < 40; i++) {
    await sleep(1000);
    const st = await page.evaluate(() => {
      const a = window.CHEMWORKS.apparatus;
      const recv = [...a.nodes.values()].find((n) => n.itemId === 'receivingFlask100');
      const flask = [...a.nodes.values()].find((n) => n.itemId === 'rbFlask250');
      return {
        recvVol: recv.contents.volume,
        recvEth: recv.contents.ethanol,
        flaskVol: flask.contents.volume,
        flaskTemp: flask.contents.temp,
        boiling: !!flask.boiling,
        condensing: !!recv.condensing,
        clock: window.CHEMWORKS.game.state.clock,
      };
    });
    const line = `t+${i + 1}s recv=${st.recvVol.toFixed(1)}mL eth=${(st.recvVol > 0 ? (st.recvEth / st.recvVol) * 100 : 0).toFixed(1)}% flask=${st.flaskVol.toFixed(1)}mL ${st.flaskTemp.toFixed(1)}°C boil=${st.boiling} cond=${st.condensing}`;
    if (i % 3 === 0) console.log('DISTILL', line);
    last = line;
    if (st.recvVol >= 100) break;
  }
  console.log('DISTILL END', last);
  await shot('08-bench-distilled');

  // turn heater off
  await page.evaluate(() => {
    const m = [...window.CHEMWORKS.apparatus.nodes.values()].find((n) => n.kind === 'mantle');
    if (m.mantle.on) document.querySelector('[data-action="heater-toggle"]')?.click();
  });
  await sleep(200);
  // reselect the RECEIVING flask so the bottle fills from the distillate
  await page.evaluate(() => {
    const a = window.CHEMWORKS.apparatus;
    const recv = [...a.nodes.values()].find((n) => n.def.role === 'receiver');
    a.select(recv.uid);
  });
  await sleep(200);
  const heaterState = await page.evaluate(() => [...window.CHEMWORKS.apparatus.nodes.values()].find((n) => n.kind === 'mantle').mantle);
  console.log('HEATER AFTER OFF', JSON.stringify(heaterState));

  // --- fill bottle via inventory UI ---
  await click('.tab[data-view="inventory"]');
  await sleep(300);
  await page.evaluate(() => {
    const b = document.querySelector('[data-inv-action="fill"]:not([disabled])');
    if (b) b.click();
  });
  await sleep(300);
  await shot('09-inventory-filled');
  console.log('AFTER FILL', JSON.stringify(await summary(), null, 1));

  // --- label via labeler UI ---
  await page.evaluate(() => {
    const b = document.querySelector('[data-inv-action="label"]');
    if (b) b.click();
  });
  await sleep(400);
  await shot('10-labeler-empty-form');
  // fill fields
  await page.evaluate(() => {
    const root = document.getElementById('view-labeler');
    const set = (field, val) => {
      const el = root.querySelector(`[data-field="${field}"]`);
      if (!el) return;
      el.value = val;
      el.dispatchEvent(new Event('input', { bubbles: true }));
    };
    set('name', 'Ethanol');
    set('formula', 'C2H5OH');
  });
  await page.evaluate(() => document.querySelector('[data-label-action="use-measured"]')?.click());
  await sleep(100);
  await page.evaluate(() => document.querySelector('[data-label-action="hazard"][data-code="GHS02"]')?.click());
  await sleep(150);
  await shot('11-labeler-filled');
  await page.evaluate(() => document.querySelector('[data-label-action="apply"]')?.click());
  await sleep(300);
  await shot('12-labeler-applied');
  console.log('AFTER LABEL', JSON.stringify(await summary(), null, 1));

  // --- ship contract #1 via contracts UI ---
  await click('.tab[data-view="contracts"]');
  await sleep(300);
  await shot('13-contracts-active');
  const validateClicked = await page.evaluate(() => {
    const b = document.querySelector('[data-contract-action="validate"][data-id="c1"]');
    if (b && !b.disabled) { b.click(); return true; }
    return false;
  });
  await sleep(300);
  await shot('14-ship-inspection');
  const confirmClicked = await page.evaluate(() => {
    const b = document.querySelector('[data-modal-action="confirm"]');
    if (b) { b.click(); return true; }
    return false;
  });
  await sleep(400);
  await shot('15-ship-success');
  console.log('VALIDATE CLICKED', validateClicked, 'CONFIRM CLICKED', confirmClicked);
  console.log('FINAL', JSON.stringify(await summary(), null, 1));

  // unlock check: store should now show 500 mL flask & Vigreux column
  await page.evaluate(() => document.querySelector('[data-modal-action="close"]')?.click());
  await click('.tab[data-view="store"]');
  await sleep(300);
  await shot('16-store-after-c1');
} catch (err) {
  errors.push(`[test] ${err.message}\n${err.stack || ''}`);
  try { await shot('99-failure'); } catch {}
} finally {
  console.log('\n=== CONSOLE LOGS (last 40) ===');
  console.log(logs.slice(-40).join('\n'));
  console.log('\n=== ERRORS/WARNINGS ===');
  console.log(errors.length ? errors.join('\n') : 'none');
  await browser.close();
  process.exit(errors.length ? 1 : 0);
}
