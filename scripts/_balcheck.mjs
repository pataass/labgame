import puppeteer from 'puppeteer-core';
import { findChrome } from './lib/chrome.mjs';
import path from 'node:path';
const URL = 'http://localhost:4173/?play';
const CHROME = findChrome();
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const browser = await puppeteer.launch({
  executablePath: CHROME, headless: true,
  args: ['--ignore-gpu-blocklist', '--window-size=1440,900', '--no-sandbox'],
  defaultViewport: { width: 1440, height: 900 },
});
const page = await browser.newPage();
const logs = [];
page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') logs.push(`[${m.type()}] ${m.text()}`); });
page.on('pageerror', (e) => logs.push('[pageerror] ' + e.message));
await page.goto(URL, { waitUntil: 'domcontentloaded', timeout: 30000 });
await page.evaluate(() => localStorage.clear());
await page.reload({ waitUntil: 'domcontentloaded', timeout: 30000 });
await page.waitForFunction(() => !!window.CHEMWORKS, { timeout: 15000 });
await sleep(1000);
await page.screenshot({ path: path.resolve('scripts/shots/probe2-orbit.png') });
await page.evaluate(() => {
  const c = window.CHEMWORKS;
  const n = c.apparatus.createNode('erlenmeyer250', { position: [2.78, 0.155, -0.16] });
  n.contents.volume = 100;
  n.contents.water = 100;
  n.analysis = null;
  c.apparatus.syncToState(true);
  c.game.emit('change');
});
await sleep(400);
const views = [
  ['bal-side', [2.35, 0.58, 0.95], [2.78, 0.12, -0.18]],
  ['bal-front', [2.78, 0.70, 0.95], [2.78, 0.12, -0.16]],
];
for (const [name, pos, look] of views) {
  await page.evaluate(({ pos, look }) => {
    const c = window.CHEMWORKS;
    c.lab.controls.enabled = false;
    c.lab.camera.position.set(...pos);
    c.lab.camera.lookAt(...look);
  }, { pos, look });
  await sleep(350);
  await page.screenshot({ path: path.resolve(`scripts/shots/probe2-${name}.png`) });
}
const info = await page.evaluate(() => {
  const s = window.CHEMWORKS.stations;
  return { balVessel: s._balVessel?.itemId, balRaw: s._balRawMass };
});
console.log(JSON.stringify(info), logs.join('\n') || 'no errors');
await browser.close();
