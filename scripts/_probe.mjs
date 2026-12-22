import { launchBrowser, newPage, SHOTS } from './lib/browser.mjs';
import path from 'node:path';
const URL = 'http://localhost:4173/';
const browser = await launchBrowser({ args: ['--use-gl=angle'] });
const page = await newPage(browser);
const logs = [];
page.on('console', (m) => logs.push(`[${m.type()}] ${m.text()}`));
page.on('pageerror', (e) => logs.push('[pageerror] ' + e.message + '\n' + (e.stack || '')));
page.on('requestfailed', (r) => logs.push('[reqfail] ' + r.url() + ' ' + r.failure()?.errorText));
await page.goto(URL, { waitUntil: 'domcontentloaded', timeout: 30000 });
await page.evaluate(() => localStorage.clear());
await page.reload({ waitUntil: 'domcontentloaded', timeout: 30000 });
try {
  await page.waitForFunction(() => !!window.CHEMWORKS, { timeout: 15000 });
} catch (e) {
  logs.push('[wait] CHEMWORKS missing: ' + e.message);
}
await new Promise((r) => setTimeout(r, 2500));
const info = await page.evaluate(() => {
  const c = window.CHEMWORKS;
  if (!c) return { ok: false };
  const a = c.apparatus;
  return {
    ok: true,
    nodes: [...a.nodes.values()].map((n) => ({ uid: n.uid, item: n.itemId, pos: n.group.position.toArray().map((v) => +v.toFixed(2)) })),
    cam: c.lab.camera.position.toArray().map((v) => +v.toFixed(2)),
    controls: !!c.lab.controls,
    fpLocked: c.fp?.isLocked,
    stations: !!c.stations,
    surfaces: c.lab.surfaces.map((s) => s.id),
    colliders: c.lab.colliders.map((s) => s.tag),
  };
});
console.log(JSON.stringify(info, null, 1));
console.log(logs.join('\n'));
await page.screenshot({ path: path.join(SHOTS, 'probe.png') });
await browser.close();
