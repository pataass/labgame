// Unreadable saves must survive, and the UV-Vis must read concentration, not volume.
// Usage: node scripts/savetest.mjs [url]   (set CHROME_PATH if Chrome is not in the Windows default folder)
import puppeteer from 'puppeteer-core';
import path from 'node:path';

const URL = process.argv[2] || 'http://localhost:4173/';
const CHROME = process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const KEY = 'chemworks.save.v1';
const SHOTS = path.resolve('scripts/shots');

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: true,
  args: ['--ignore-gpu-blocklist', '--window-size=1440,900', '--no-sandbox'],
  defaultViewport: { width: 1440, height: 900 },
});

// loadState() returns the state itself, readable save or not.
const loadWith = async (raw) => {
  const store = new Map(raw === null ? [] : [[KEY, raw]]);
  globalThis.localStorage = { getItem: (k) => store.get(k) ?? null, setItem: (k, v) => store.set(k, v), removeItem: (k) => store.delete(k) };
  const { loadState } = await import('../src/state.js');
  return loadState();
};

let failed = 0;
const check = (name, ok, detail = '') => {
  if (!ok) failed += 1;
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? `  (${detail})` : ''}`);
};

/** Boot the game with `raw` as the save; `lockCopies` makes writing any other key fail. */
async function boot(raw, lockCopies = false) {
  const context = await browser.createBrowserContext();
  const page = await context.newPage();
  page.on('pageerror', (err) => check('no page error', false, err.message));
  await page.evaluateOnNewDocument(
    (key, value, lock) => {
      if (sessionStorage.getItem('seeded')) return; // a reload keeps what the game wrote
      sessionStorage.setItem('seeded', '1');
      if (value !== null) localStorage.setItem(key, value);
      if (!lock) return;
      const set = Storage.prototype.setItem;
      Storage.prototype.setItem = function (k, v) {
        if (this === localStorage && k !== key) throw new DOMException('full', 'QuotaExceededError');
        return set.call(this, k, v);
      };
    },
    KEY,
    raw,
    lockCopies
  );
  await page.goto(URL, { waitUntil: 'load' });
  await page.waitForFunction(() => !!window.CHEMWORKS, { timeout: 15000 });
  return page;
}

const stored = (page) =>
  page.evaluate((key) => {
    const copies = Object.keys(localStorage).filter((k) => k.startsWith(`${key}.unreadable-`));
    return { save: localStorage.getItem(key), copies: copies.map((k) => localStorage.getItem(k)) };
  }, KEY);
const modalOpen = (page) => page.evaluate(() => document.getElementById('modal-root').innerText.includes('could not be read'));

try {
  const warn = console.warn;
  console.warn = () => {}; // the unreadable save is meant to warn
  for (const [name, raw, budget, flag] of [
    ['no save', null, 500, undefined],
    ['good save', '{"version":1,"glasswareRev":99,"budget":4321}', 4321, undefined],
    ['unreadable save', '{"version":1,', 500, 'kept'],
  ]) {
    const state = await loadWith(raw);
    check(`loadState, ${name}: returns the bare state`, state.budget === budget && Array.isArray(state.inventory));
    check(`loadState, ${name}: flag stays out of the save`, state.unreadableSave === flag && !JSON.stringify(state).includes('unreadableSave'));
  }
  console.warn = warn;

  for (const [name, raw] of [
    ['cut-off save', '{"version":1,"budget":4321,"inventory":[{"uid":"a"'],
    ['save from another version', '{"version":2,"budget":4321}'],
    ['save that fails to migrate', '{"version":1,"budget":4321,"placements":[null]}'],
  ]) {
    const page = await boot(raw);
    check(`${name}: player is told`, await modalOpen(page));
    if (name === 'cut-off save') await page.screenshot({ path: path.join(SHOTS, '40-save-unreadable.png') });
    await page.evaluate(() => window.CHEMWORKS.game.save());
    const s = await stored(page);
    check(`${name}: old save kept`, s.copies.length === 1 && s.copies[0] === raw);
    check(`${name}: new lab saves`, JSON.parse(s.save).budget === 500);
    await page.reload({ waitUntil: 'load' });
    await page.waitForFunction(() => !!window.CHEMWORKS);
    check(`${name}: copy survives a restart, no second notice`, (await stored(page)).copies[0] === raw && !(await modalOpen(page)));
    await page.browserContext().close();
  }

  {
    const raw = '{"version":1,"budget":4321,';
    const page = await boot(raw, true);
    check('copy impossible: player is told', await modalOpen(page));
    await page.evaluate(() => window.CHEMWORKS.game.commit());
    check('copy impossible: old save untouched', (await stored(page)).save === raw);
    await page.evaluate(() => window.CHEMWORKS.game.reset());
    check('copy impossible: NEW LAB saves again', JSON.parse((await stored(page)).save).budget === 500);
    await page.browserContext().close();
  }

  {
    const page = await boot(null);
    check('no save: no notice', !(await modalOpen(page)));
    await page.evaluate(() => {
      window.CHEMWORKS.game.state.budget = 1234;
      window.CHEMWORKS.game.save();
    });
    await page.reload({ waitUntil: 'load' });
    await page.waitForFunction(() => !!window.CHEMWORKS);
    const budget = await page.evaluate(() => window.CHEMWORKS.game.state.budget);
    check('good save: loads with no copy made', budget === 1234 && (await stored(page)).copies.length === 0 && !(await modalOpen(page)));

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
