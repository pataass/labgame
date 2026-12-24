// The play screen, saved labs and sandbox mode, and that no save is ever lost. Also: the UV-Vis reads concentration, not volume.
// Usage: node scripts/savetest.mjs [url]   (set CHROME_PATH if Chrome is not found by itself)
import puppeteer from 'puppeteer-core';
import { CHROME_ARGS, findChrome, shotsDir } from './lib/chrome.mjs';
import path from 'node:path';

const URL = process.argv[2] || 'http://localhost:4173/';
const CHROME = findChrome();
const KEY = 'chemworks.save.v1';
const SHOTS = shotsDir();
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: true,
  args: CHROME_ARGS,
  defaultViewport: { width: 1440, height: 900 },
});

let failed = 0;
const check = (name, ok, detail = '') => {
  if (!ok) failed += 1;
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? `  (${detail})` : ''}`);
};

const ready = (page) => page.waitForFunction(() => !!window.CHEMWORKS, { timeout: 15000 }).then(() => sleep(300));

/** Open the game in a fresh profile that holds these saves: { key: text }. */
async function boot(saves = {}, query = '') {
  const context = await browser.createBrowserContext();
  const page = await context.newPage();
  page.on('pageerror', (err) => check('no page error', false, err.message));
  await page.evaluateOnNewDocument((entries) => {
    if (sessionStorage.getItem('seeded')) return; // a reload keeps what the game wrote
    sessionStorage.setItem('seeded', '1');
    for (const [k, v] of Object.entries(entries)) localStorage.setItem(k, v);
  }, saves);
  const address = new globalThis.URL(URL);
  for (const key of new URLSearchParams(query).keys()) address.searchParams.set(key, '');
  await page.goto(address.href, { waitUntil: 'load' });
  await ready(page);
  return page;
}

const storage = (page) => page.evaluate(() => ({ ...localStorage }));
const text = (page, sel) => page.evaluate((s) => document.querySelector(s)?.innerText || '', sel);
const shown = (page, sel) => page.evaluate((s) => !!document.querySelector(s)?.checkVisibility({ visibilityProperty: true }), sel);
const click = async (page, sel) => {
  await page.waitForSelector(sel, { visible: true, timeout: 5000 });
  await page.click(sel);
  await sleep(250);
};
const lab = (page) =>
  page.evaluate(() => {
    const { game, apparatus } = window.CHEMWORKS;
    return { playing: game.playing, key: game.key, name: game.state.name, mode: game.state.mode, budget: game.state.budget, clock: game.state.clock, nodes: apparatus.nodes.size };
  });
const submitName = async (page, name) => {
  await page.waitForSelector('#start-form input', { visible: true });
  await page.$eval('#start-form input', (el, v) => { el.value = v; }, name);
  await page.keyboard.press('Enter');
  await sleep(250);
};
const rowButton = (page, name, label) => click(page, `#start [aria-label="${label}: ${name}"]`);

try {
  /* ---- first start ---- */
  {
    const page = await boot();
    check('first start: play screen, nothing to continue', (await shown(page, '#start')) && !(await shown(page, '.start-go')) && !(await shown(page, '#rail')));
    await sleep(600);
    check('first start: time stands still and nothing is saved', (await lab(page)).clock === 0 && Object.keys(await storage(page)).length === 0);
    await page.screenshot({ path: path.join(SHOTS, '40-play-first.png') });
    await click(page, '[data-start="new"][data-mode="contracts"]');
    let s = await lab(page);
    check('new lab: starts at once with $500 under the old save key', s.playing && s.budget === 500 && s.key === KEY && s.name === 'Lab 1' && !(await shown(page, '#start')));
    await page.evaluate(() => { window.CHEMWORKS.game.state.budget = 1234; });
    await click(page, '#btn-menu');
    check('menu: saves the lab', JSON.parse((await storage(page))[KEY]).budget === 1234 && /Lab 1/.test(await text(page, '.start-go')));

    /* ---- sandbox ---- */
    await click(page, '[data-start="new"][data-mode="sandbox"]');
    s = await lab(page);
    check('sandbox: a lab of its own', s.playing && s.mode === 'sandbox' && s.key !== KEY);
    check('sandbox: no contracts, no budget', !(await shown(page, '.tab[data-view="contracts"]')) && (await text(page, '#stat-budget')) === 'No limit' && (await text(page, '#lab-guide')) === '');
    await page.screenshot({ path: path.join(SHOTS, '42-sandbox-bench.png') });
    await click(page, '.tab[data-view="store"]');
    check('sandbox: store has no prices, cart or locks', !/\$|Locked/.test(await text(page, '#view-store')) && !(await shown(page, '.cart-panel')));
    await page.screenshot({ path: path.join(SHOTS, '43-sandbox-store.png') });
    const took = await page.evaluate(() => {
      const { game, ITEMS } = window.CHEMWORKS;
      const locked = Object.values(ITEMS).find((i) => i.unlock);
      const add = document.querySelector(`[data-store-action="add"][data-id="${locked.id}"]`);
      add?.click();
      document.querySelector('[data-store-action="cat"][data-id="reagents"]').click();
      const reagent = document.querySelector('[data-store-action="add"]').dataset.id;
      const before = game.inventoryQty(reagent);
      document.querySelector('[data-store-action="add"]').click();
      return { locked: game.inventoryQty(locked.id), reagent: game.inventoryQty(reagent) - before, pack: ITEMS[reagent].pack, budget: game.state.budget, deliveries: game.state.deliveries.length };
    });
    check('sandbox: items are free and there at once', took.locked === 1 && took.reagent === took.pack && took.budget === 500 && took.deliveries === 0, JSON.stringify(took));
    await click(page, '.tab[data-view="inventory"]');
    check('sandbox: no deliveries section', !/Deliveries/.test(await text(page, '#view-inventory')));

    /* ---- copies ---- */
    await click(page, '#btn-save-copy');
    await submitName(page, 'Before the "big" <test>');
    check('save a copy: play goes on in the original', (await lab(page)).name === 'Sandbox 1' && (await lab(page)).playing);
    await page.evaluate(() => { const g = window.CHEMWORKS.game; g.addInventory('water', 777); g.commit(); });
    await page.reload({ waitUntil: 'load' });
    await ready(page);
    check('restart: opens the play screen, Continue is the lab played last', (await shown(page, '#start')) && /Sandbox 1/.test(await text(page, '.start-go')) && !(await lab(page)).playing);
    check('restart: all three labs are listed', (await page.$$('#start .save')).length === 3);
    await page.screenshot({ path: path.join(SHOTS, '41-play-saves.png') });
    const water = () => page.evaluate(() => window.CHEMWORKS.game.inventoryQty('water'));
    await click(page, '.start-go');
    const later = await water();
    await click(page, '#btn-menu');
    await page.evaluate(() => [...document.querySelectorAll('#start .save')].find((r) => r.innerText.includes('big')).querySelector('[data-start="play"]').click());
    await sleep(250);
    check('copy: holds the lab as it was', later - (await water()) === 777 && (await lab(page)).name === 'Before the "big" <test>');
    await click(page, '#btn-menu');

    /* ---- switching, renaming, deleting ---- */
    await rowButton(page, 'Lab 1', 'Play');
    s = await lab(page);
    check('switching: the contract lab is as it was left', s.budget === 1234 && s.mode === 'contracts' && s.nodes === 5 && (await shown(page, '.tab[data-view="contracts"]')) && (await text(page, '#stat-budget')) === '$1,234');
    await click(page, '#btn-menu');
    await rowButton(page, 'Lab 1', 'Rename');
    await submitName(page, 'Main lab');
    await rowButton(page, 'Main lab', 'Play');
    check('rename: kept by the open lab', (await lab(page)).name === 'Main lab' && (await text(page, '#lab-name')) === 'Main lab');
    await click(page, '#btn-menu');
    check('rename: kept by its save', JSON.parse((await storage(page))[KEY]).name === 'Main lab');
    await rowButton(page, 'Main lab', 'Delete');
    await click(page, '[data-modal-action="close"]');
    check('delete: Cancel keeps the save', KEY in (await storage(page)));
    await rowButton(page, 'Main lab', 'Delete');
    await click(page, '#start-form .danger');
    const left = await storage(page);
    check('delete: only that save is gone', !(KEY in left) && Object.keys(left).length === 2);
    await page.reload({ waitUntil: 'load' });
    await ready(page);
    check('delete: it does not come back after a restart', !(KEY in (await storage(page))) && !/Main lab/.test(await text(page, '#start')));
    await page.browserContext().close();
  }

  /* ---- a save from before the play screen ---- */
  {
    const page = await boot({ [KEY]: '{"version":1,"glasswareRev":3,"budget":4321,"clock":100,"placements":[],"connections":[]}' });
    check('old save: offered as Continue', /My lab/.test(await text(page, '.start-go')) && /\$4,321/.test(await text(page, '.start-go')));
    await click(page, '.start-go');
    const s = await lab(page);
    check('old save: opens as a contract lab under its old key', s.playing && s.budget === 4321 && s.mode === 'contracts' && s.key === KEY && s.nodes === 0);
    await page.browserContext().close();
  }

  /* ---- unreadable saves ---- */
  for (const [name, raw] of [
    ['cut-off save', '{"version":1,"budget":4321,"inventory":[{"uid":"a"'],
    ['save from another version', '{"version":2,"budget":4321}'],
    ['save that fails to migrate', '{"version":1,"budget":4321,"placements":[null]}'],
    ['save that cannot be built', '{"version":1,"glasswareRev":3,"name":"Broken","budget":4321,"placements":[null]}'],
  ]) {
    const page = await boot({ [KEY]: raw });
    if (name === 'save that cannot be built') {
      await rowButton(page, 'Broken', 'Play');
      check(`${name}: player is told and stays on the play screen`, /could not be opened/.test(await text(page, '#toasts')) && !(await lab(page)).playing);
    } else check(`${name}: player is told`, /could not be read/.test(await text(page, '#start')) && !(await shown(page, '.start-go')));
    await click(page, '[data-start="new"][data-mode="contracts"]');
    await page.evaluate(() => window.CHEMWORKS.game.save());
    const s = await lab(page);
    check(`${name}: a new lab saves beside it`, s.key !== KEY && JSON.parse((await storage(page))[s.key]).budget === 500);
    await page.reload({ waitUntil: 'load' });
    await ready(page);
    check(`${name}: untouched after a restart`, (await storage(page))[KEY] === raw);
    await page.browserContext().close();
  }
  {
    const page = await boot({ [`${KEY}.unreadable-1766577600000`]: '{"version":1,"glasswareRev":3,"budget":999}' });
    check('copy kept by an older version: can be opened once it is readable', /\$999/.test(await text(page, '.start-go')));
    await page.browserContext().close();
  }

  /* ---- full storage ---- */
  {
    const page = await boot({}, '?play');
    await page.evaluate(() => {
      Storage.prototype.setItem = () => { throw new DOMException('full', 'QuotaExceededError'); };
      window.CHEMWORKS.game.state.budget = 77;
      window.CHEMWORKS.game.save();
    });
    check('full storage: player is told', /could not be saved/.test(await text(page, '#toasts')));
    await page.browserContext().close();
  }

  {
    const page = await boot({}, '?play');
    // Read the instrument itself: stand a vessel at the sample port and watch its screen.
    const read = (volume, molar) =>
      page.evaluate(
        async (vol, conc) => {
          const { apparatus, stations } = window.CHEMWORKS;
          const uv = stations.uv;
          uv.lidOpen = true;
          const flask = [...apparatus.nodes.values()].find((n) => n.kind === 'vessel');
          flask.group.position.copy(uv.samplePoint);
          Object.assign(flask.contents, { volume: vol, water: vol, cuso4: (conc * vol) / 1000 });
          let text = '';
          const redraw = uv.screen.redraw;
          uv.screen.redraw = (data, force) => {
            text = data.reading;
            redraw(data, force);
          };
          await new Promise((r) => setTimeout(r, 400));
          uv.screen.redraw = redraw;
          return Number(text.replace('ABS ', ''));
        },
        volume,
        molar
      );
    const small = await read(50, 0.5);
    const large = await read(200, 0.5);
    const weak = await read(200, 0.1);
    check('UV-Vis: same concentration, same reading', small === large && small > 0, `50 mL ${small}, 200 mL ${large}`);
    check('UV-Vis: weaker solution reads lower', weak < large, `0.1 M ${weak}, 0.5 M ${large}`);
    const reused = await page.evaluate(async () => {
      const { uv } = window.CHEMWORKS.stations;
      const before = uv.sample;
      await new Promise((r) => setTimeout(r, 300));
      return !!before && uv.sample === before;
    });
    check('UV-Vis: an unchanged sample is not worked out again', reused);
    await page.browserContext().close();
  }
} catch (err) {
  check('test ran to the end', false, err.stack);
} finally {
  await browser.close();
}
console.log(failed ? `\n${failed} FAILED` : '\nall passed');
process.exit(failed ? 1 : 0);
