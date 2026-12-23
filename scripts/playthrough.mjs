// Full contract-chain playthrough (c1..c5) against the built app in headless Chrome.
// Chemistry, distillation and shipping validation all run through the real app code;
// only the waiting for deliveries is fast-forwarded.
import puppeteer from 'puppeteer-core';
import path from 'node:path';
import fs from 'node:fs';

const URL = process.argv[2] || 'http://localhost:4173/';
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
page.on('console', (msg) => {
  if (['error', 'warn', 'warning'].includes(msg.type())) errors.push(`[console.${msg.type()}] ${msg.text()}`);
});
page.on('pageerror', (err) => errors.push(`[pageerror] ${err.message}\n${err.stack || ''}`));
page.on('requestfailed', (req) => errors.push(`[requestfailed] ${req.url()} ${req.failure()?.errorText}`));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const shot = (name) => page.screenshot({ path: path.join(SHOTS, `${name}.png`) });

// --- page-side helpers -----------------------------------------------------
async function installHelpers() {
  await page.evaluate(() => {
    const c = window.CHEMWORKS;
    const g = c.game;
    const a = c.apparatus;
    const T = {
      advance(minutes) {
        g.state.clock += minutes;
        g.tickClock(0);
      },
      buy(items) {
        let total = 0;
        for (const it of items) {
          const def = c.ITEMS[it.itemId];
          if (!def) throw new Error('unknown item ' + it.itemId);
          if (!g.isUnlocked(def)) throw new Error('locked item ' + it.itemId);
          total += def.price * it.qty;
        }
        if (!g.spend(total)) throw new Error('cannot afford ' + total + ' (budget ' + g.state.budget + ')');
        g.queueDelivery(items, 15);
        const d = g.state.deliveries[g.state.deliveries.length - 1];
        g.state.clock = d.eta + 0.01;
        g.tickClock(0);
        if (!g.unpackDelivery(d.id)) throw new Error('unpack failed');
        return total;
      },
      accept(id) {
        const ok = g.acceptContract(c.CONTRACTS[id]);
        if (!ok) throw new Error('could not accept ' + id);
      },
      place(itemId) {
        const n = a.placeFromInventory(itemId);
        if (!n) throw new Error('could not place ' + itemId);
        return n;
      },
      node(itemId) {
        return [...a.nodes.values()].find((n) => n.itemId === itemId) || null;
      },
      connect(uidA, portA, uidB, portB) {
        const r = a.connect(uidA, portA, uidB, portB, { commit: false });
        if (!r) throw new Error(`connect failed ${uidA}:${portA} -> ${uidB}:${portB}`);
        return r;
      },
      add(itemId, amount) {
        const r = c.ctx.addReagentToSelected(itemId, amount);
        if (!r || !r.ok) throw new Error(`add ${itemId} failed: ${r && r.reason}`);
        return r;
      },
      fill(bottleUid) {
        const r = c.ctx.fillBottle(bottleUid);
        if (!r || !r.ok) throw new Error(`fill failed: ${r && r.reason}`);
        return r;
      },
      firstEmptyBottle() {
        const b = g.state.bottles.find((x) => !x.contents);
        if (!b) throw new Error('no empty bottle');
        return b.uid;
      },
      // deterministic sim run; stops when predicate returns true or maxSeconds elapse
      runSim(maxSeconds, stopFn) {
        let t = 0;
        const dt = 0.05;
        while (t < maxSeconds) {
          c.sim.tick(dt);
          g.tickClock(dt);
          t += dt;
          if (stopFn && stopFn()) break;
        }
        g.commit();
        return t;
      },
      snapshot() {
        return {
          budget: g.state.budget,
          clock: +g.state.clock.toFixed(1),
          bottles: g.state.bottles.map((b) => ({
            uid: b.uid,
            vol: b.contents ? +b.contents.volume.toFixed(2) : null,
            label: b.label ? `${b.label.name} | ${b.label.formula} | ${b.label.value} ${b.label.valueUnit} | ${b.label.hazards.join('+') || 'none'}` : null,
          })),
          completed: g.state.contracts.completed.map((x) => x.id),
          active: g.state.contracts.active.map((x) => x.id),
          failed: g.state.contracts.failed.map((x) => x.id),
          inventory: g.state.inventory.map((e) => `${e.itemId}:${+e.qty.toFixed(2)}`),
        };
      },
    };
    window.T = T;
  });
}

async function labelViaUI(bottleUid, { name, formula, value, hazards }) {
  await page.evaluate((uid) => window.CHEMWORKS.ctx.openLabeler(uid), bottleUid);
  await sleep(250);
  // make sure the right bottle is selected
  await page.evaluate((uid) => {
    const sel = document.querySelector('[data-label-select]');
    if (sel && sel.value !== uid) {
      sel.value = uid;
      sel.dispatchEvent(new Event('change', { bubbles: true }));
    }
  }, bottleUid);
  await sleep(200);
  await page.evaluate(
    ({ name, formula, value }) => {
      const root = document.getElementById('view-labeler');
      const set = (field, val) => {
        const el = root.querySelector(`[data-field="${field}"]`);
        el.value = val;
        el.dispatchEvent(new Event('input', { bubbles: true }));
      };
      set('name', name);
      set('formula', formula);
      if (value === 'measured') root.querySelector('[data-label-action="use-measured"]')?.click();
      else set('value', String(value));
    },
    { name, formula, value }
  );
  for (const code of hazards) {
    await page.evaluate((c) => {
      const btn = document.querySelector(`[data-label-action="hazard"][data-code="${c}"]`);
      if (btn && !btn.classList.contains('on')) btn.click();
    }, code);
  }
  await sleep(120);
  await page.evaluate(() => document.querySelector('[data-label-action="apply"]')?.click());
  await sleep(250);
  const label = await page.evaluate((uid) => {
    const b = window.CHEMWORKS.game.getBottle(uid);
    return b && b.label;
  }, bottleUid);
  if (!label) throw new Error('label was not applied');
  return label;
}

async function shipViaUI(contractId, bottleUid) {
  await page.evaluate(() => window.CHEMWORKS.switchTab('contracts'));
  await sleep(250);
  await page.evaluate(
    ({ contractId, bottleUid }) => {
      const sel = document.querySelector(`[data-ship-select="${contractId}"]`);
      if (!sel) throw new Error('no ship select for ' + contractId);
      sel.value = bottleUid;
      sel.dispatchEvent(new Event('change', { bubbles: true }));
      document.querySelector(`[data-contract-action="validate"][data-id="${contractId}"]`)?.click();
    },
    { contractId, bottleUid }
  );
  await sleep(250);
  const inspection = await page.evaluate(() => {
    const modal = document.querySelector('#modal-root .modal');
    if (!modal) return null;
    const passed = [...modal.querySelectorAll('.check')].map((c) => ({ ok: !c.classList.contains('fail'), text: c.textContent.replace(/\s+/g, ' ').trim() }));
    const confirm = modal.querySelector('[data-modal-action="confirm"]');
    if (confirm) confirm.click();
    return { passed, confirm: !!confirm };
  });
  if (!inspection) throw new Error('inspection modal did not open for ' + contractId);
  await sleep(300);
  const result = await page.evaluate(() => {
    const modal = document.querySelector('#modal-root .modal');
    const text = modal ? modal.textContent.replace(/\s+/g, ' ').trim() : '';
    const close = modal?.querySelector('[data-modal-action="close"]');
    if (close) close.click();
    return text;
  });
  return { inspection, result };
}

function printChecks(name, ship) {
  const failed = ship.inspection.passed.filter((c) => !c.ok);
  console.log(`${name}: checks=${ship.inspection.passed.length} failed=${failed.length}${failed.length ? ' -> ' + failed.map((f) => f.text).join(' || ') : ''} | modal="${ship.result.slice(0, 90)}"`);
}

try {
  await page.goto(URL, { waitUntil: 'networkidle0', timeout: 30000 });
  await page.evaluate(() => localStorage.clear());
  await page.reload({ waitUntil: 'networkidle0' });
  await page.waitForFunction(() => !!window.CHEMWORKS, { timeout: 15000 });
  await sleep(800);
  await installHelpers();

  /* ================= c1 ================= */
  await page.evaluate(() => {
    const T = window.T, a = window.CHEMWORKS.apparatus;
    T.accept('c1');
    T.buy([
      { itemId: 'stillHead', qty: 1 }, { itemId: 'liebigCondenser', qty: 1 }, { itemId: 'receivingAdapter', qty: 1 }, { itemId: 'receivingFlask100', qty: 1 },
      { itemId: 'ethanol60', qty: 1 }, { itemId: 'bottlePack', qty: 1 },
    ]);
    const flask = T.node('rbFlask250');
    const head = T.place('stillHead');
    const cond = T.place('liebigCondenser');
    const adapter = T.place('receivingAdapter');
    const recv = T.place('receivingFlask100');
    T.connect(flask.uid, 'socket', head.uid, 'cone-bottom');
    T.connect(head.uid, 'cone-side', cond.uid, 'socket-in');
    T.connect(cond.uid, 'cone-out', adapter.uid, 'socket-in');
    T.connect(adapter.uid, 'cone-out', recv.uid, 'socket');
    a.select(flask.uid);
    T.add('ethanol60', 200);
    const mantle = T.node('heatingMantle');
    mantle.mantle.on = true;
    mantle.mantle.power = 0.75;
    T.runSim(90, () => recv.contents.volume >= 105);
    mantle.mantle.on = false;
    a.select(recv.uid);
    T.fill(T.firstEmptyBottle());
  });
  let snap = await page.evaluate(() => window.T.snapshot());
  console.log('c1 bottled:', JSON.stringify(snap.bottles[0]));
  let bottle = snap.bottles[0];
  await labelViaUI(bottle.uid, { name: 'Ethanol', formula: 'C2H5OH', value: 'measured', hazards: ['GHS02'] });
  printChecks('c1', await shipViaUI('c1', bottle.uid));
  snap = await page.evaluate(() => window.T.snapshot());
  console.log('after c1:', JSON.stringify({ budget: snap.budget, completed: snap.completed, active: snap.active }));

  /* ================= c2 ================= */
  await page.evaluate(() => {
    const T = window.T, a = window.CHEMWORKS.apparatus;
    T.accept('c2');
    T.buy([{ itemId: 'hcl1m', qty: 1 }]);
    const erlen = a.placeFromInventory('erlenmeyer250');
    a.select(erlen.uid);
    T.add('hcl1m', 25);
    T.add('water', 225);
    const an = erlen.analysis;
    console.log('c2 erlenmeyer:', JSON.stringify({ vol: an.volume, hclConc: an.hclConc, pH: an.pH, key: an.productKey }));
    T.fill(T.firstEmptyBottle());
  });
  snap = await page.evaluate(() => window.T.snapshot());
  bottle = snap.bottles[0];
  console.log('c2 bottled:', JSON.stringify(bottle));
  await labelViaUI(bottle.uid, { name: 'Hydrochloric acid', formula: 'HCl', value: 'measured', hazards: ['GHS05'] });
  await shot('20-c2-label');
  printChecks('c2', await shipViaUI('c2', bottle.uid));

  /* ================= c3 ================= */
  await page.evaluate(() => {
    const c = window.CHEMWORKS;
    const erlen = [...c.apparatus.nodes.values()].find((n) => n.itemId === 'erlenmeyer250');
    c.apparatus.select(erlen.uid);
    c.switchTab('bench');
  });
  await sleep(250);
  await page.evaluate(() => document.querySelector('[data-action="empty"]')?.click());
  await sleep(250);
  await page.evaluate(() => {
    const T = window.T, a = window.CHEMWORKS.apparatus;
    T.accept('c3');
    T.buy([{ itemId: 'cuso4', qty: 1 }]);
    const erlen = [...a.nodes.values()].find((n) => n.itemId === 'erlenmeyer250');
    a.select(erlen.uid);
    T.add('water', 150);
    T.add('cuso4', 18.7);
    const an = erlen.analysis;
    console.log('c3 erlenmeyer:', JSON.stringify({ vol: an.volume, cuso4Conc: an.cuso4Conc, pH: an.pH, key: an.productKey, color: an.color }));
    T.fill(T.firstEmptyBottle());
  });
  snap = await page.evaluate(() => window.T.snapshot());
  bottle = snap.bottles[0];
  console.log('c3 bottled:', JSON.stringify(bottle));
  await labelViaUI(bottle.uid, { name: 'Copper(II) sulfate', formula: 'CuSO4', value: 'measured', hazards: ['GHS07', 'GHS09'] });
  await shot('21-c3-label');
  printChecks('c3', await shipViaUI('c3', bottle.uid));

  /* ================= c4 ================= */
  await page.evaluate(() => {
    const T = window.T, a = window.CHEMWORKS.apparatus;
    T.accept('c4');
    T.buy([{ itemId: 'beaker250', qty: 1 }, { itemId: 'naoh1m', qty: 1 }, { itemId: 'phenolphthalein', qty: 1 }, { itemId: 'bottlePack', qty: 1 }]);
    const beaker = a.placeFromInventory('beaker250');
    a.select(beaker.uid);
    T.add('water', 100);
    T.add('hcl1m', 10);
    T.add('phenolphthalein', 2);
    const mid = { ...beaker.analysis };
    T.add('naoh1m', 10);
    const an = beaker.analysis;
    console.log('c4 beaker:', JSON.stringify({ midPH: mid.pH, midColor: mid.color, vol: an.volume, pH: an.pH, salt: an.salt, key: an.productKey, color: an.color }));
    T.fill(T.firstEmptyBottle());
  });
  snap = await page.evaluate(() => window.T.snapshot());
  bottle = snap.bottles[0];
  console.log('c4 bottled:', JSON.stringify(bottle));
  await labelViaUI(bottle.uid, { name: 'Sodium chloride solution', formula: 'NaCl', value: 'measured', hazards: [] });
  await shot('22-c4-label');
  printChecks('c4', await shipViaUI('c4', bottle.uid));
  snap = await page.evaluate(() => window.T.snapshot());
  console.log('after c4:', JSON.stringify({ budget: snap.budget, completed: snap.completed, active: snap.active, failed: snap.failed }));

  /* ================= c5 ================= */
  const c5setup = await page.evaluate(() => {
    const T = window.T, a = window.CHEMWORKS.apparatus, g = window.CHEMWORKS.game;
    T.accept('c5');
    T.buy([
      { itemId: 'rbFlask500', qty: 1 }, { itemId: 'vigreuxColumn', qty: 1 }, { itemId: 'receivingFlask250', qty: 1 },
      { itemId: 'labJack', qty: 1 }, { itemId: 'ethanol60', qty: 1 }, { itemId: 'bottlePack', qty: 1 },
    ]);
    // park the starter 250 mL flask out of the nest, then seat the 500 mL flask in the mantle
    const small = T.node('rbFlask250');
    small.group.position.set(0.9, 0, 0.45);
    a.disconnectNode(small.uid, { commit: false });
    const mantle = T.node('heatingMantle');
    const flask = T.place('rbFlask500');
    const jack = T.place('labJack');
    const col = T.place('vigreuxColumn');
    const recv = T.place('receivingFlask250');
    // reuse the still head, condenser and adapter from the c1 apparatus
    const head = T.node('stillHead');
    const cond = T.node('liebigCondenser');
    const adapter = T.node('receivingAdapter');
    a.disconnectNode(adapter.uid, { commit: false });
    a.disconnectNode(head.uid, { commit: false });
    a.disconnectNode(cond.uid, { commit: false });
    a._seatOn(flask, mantle);
    T.connect(flask.uid, 'socket', col.uid, 'cone-bottom');
    T.connect(col.uid, 'socket-top', head.uid, 'cone-bottom');
    T.connect(head.uid, 'cone-side', cond.uid, 'socket-in');
    T.connect(cond.uid, 'cone-out', adapter.uid, 'socket-in');
    T.connect(adapter.uid, 'cone-out', recv.uid, 'socket');
    // slide the lab jack under the receiver and let go, as a drag on the bench does
    jack.group.position.set(recv.group.position.x + 0.05, 0, recv.group.position.z);
    a._settleAssembly(jack.uid);
    a.select(flask.uid);
    T.add('ethanol60', 400);
    const pos = (n) => n.group.position.toArray().map((v) => +v.toFixed(3));
    return {
      flask: pos(flask), col: pos(col), head: pos(head), cond: pos(cond), recv: pos(recv), jack: pos(jack),
      jackUnder: !!a.jackUnder(recv),
      onMantle: a.vesselOnMantle(mantle) === flask,
      mantleUnder: !!window.CHEMWORKS.sim.mantleUnder(flask),
      flaskVol: flask.contents.volume,
    };
  });
  console.log('c5 setup:', JSON.stringify(c5setup));
  await page.evaluate(() => window.CHEMWORKS.refresh());
  await sleep(300);
  await shot('23-c5-assembled');

  const c5run = await page.evaluate(() => {
    const T = window.T, a = window.CHEMWORKS.apparatus;
    const flask = T.node('rbFlask500');
    const recv = T.node('receivingFlask250');
    const mantle = T.node('heatingMantle');
    mantle.mantle.on = true;
    mantle.mantle.power = 0.75;
    const marks = {};
    const t = T.runSim(240, () => {
      const v = recv.contents.volume;
      for (const m of [100, 150, 200, 220, 230, 240, 248]) {
        if (!marks[m] && v >= m) {
          const tot = recv.contents.ethanol + recv.contents.water;
          marks[m] = `${((recv.contents.ethanol / tot) * 100).toFixed(1)}% @${(performance.now() % 1).toFixed(0)}`;
        }
      }
      return v >= 225;
    });
    mantle.mantle.on = false;
    const tot = recv.contents.ethanol + recv.contents.water;
    const out = {
      simSeconds: +t.toFixed(1),
      recvVol: +recv.contents.volume.toFixed(1),
      purity: +((recv.contents.ethanol / tot) * 100).toFixed(1),
      flaskVol: +flask.contents.volume.toFixed(1),
      marks,
    };
    a.select(recv.uid);
    T.fill(T.firstEmptyBottle());
    return out;
  });
  console.log('c5 run:', JSON.stringify(c5run));
  snap = await page.evaluate(() => window.T.snapshot());
  bottle = snap.bottles[0];
  console.log('c5 bottled:', JSON.stringify(bottle));
  await page.evaluate(() => window.CHEMWORKS.switchTab('bench'));
  await sleep(300);
  await shot('24-c5-distilled');
  await labelViaUI(bottle.uid, { name: 'Ethanol', formula: 'C2H5OH', value: 'measured', hazards: ['GHS02'] });
  await shot('25-c5-label');
  printChecks('c5', await shipViaUI('c5', bottle.uid));
  snap = await page.evaluate(() => window.T.snapshot());
  console.log('FINAL:', JSON.stringify({ budget: snap.budget, completed: snap.completed, active: snap.active, failed: snap.failed, bottles: snap.bottles.length }));

  // persistence check: reload and confirm state survives
  await page.reload({ waitUntil: 'networkidle0' });
  await page.waitForFunction(() => !!window.CHEMWORKS, { timeout: 15000 });
  await sleep(800);
  const after = await page.evaluate(() => {
    const g = window.CHEMWORKS.game;
    return { budget: g.state.budget, completed: g.state.contracts.completed.map((x) => x.id), nodes: [...window.CHEMWORKS.apparatus.nodes.values()].length, conns: window.CHEMWORKS.apparatus.connections.length };
  });
  console.log('AFTER RELOAD:', JSON.stringify(after));
  await shot('26-after-reload');
} catch (err) {
  errors.push(`[test] ${err.message}\n${err.stack || ''}`);
  try { await shot('99-playthrough-failure'); } catch {}
} finally {
  console.log('\n=== ERRORS ===');
  console.log(errors.length ? errors.join('\n') : 'none');
  await browser.close();
  process.exit(errors.length ? 1 : 0);
}
