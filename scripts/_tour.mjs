import puppeteer from 'puppeteer-core';
import { findChrome } from './lib/chrome.mjs';
import path from 'node:path';
const URL = 'http://localhost:4173/?play';
const CHROME = findChrome();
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
await page.waitForFunction(() => !!window.CHEMWORKS, { timeout: 15000 });
await new Promise((r) => setTimeout(r, 1500));
const views = [
  ['sign', [0.2, 1.0, 1.6], [0, 1.65, -1.0]],
  ['analytical', [3.2, 0.65, 1.9], [3.2, 0.15, 0]],
  ['packaging', [-2.8, 0.7, 2.6], [-3.4, 0.05, 1.4]],
  ['shelves', [-2.6, 0.65, 0.6], [-3.9, 0.5, -0.2]],
  ['terminal', [-1.6, 0.65, 0.3], [-1.85, 0.15, -0.9]],
  ['crates', [-1.3, 0.65, 2.45], [-1.4, -0.3, 3.7]],
  ['pad', [0.65, 0.65, 2.7], [0.65, -0.6, 3.95]],
];
for (const [name, pos, look] of views) {
  await page.evaluate(({ pos, look }) => {
    const c = window.CHEMWORKS;
    c.lab.controls.enabled = false;
    c.lab.camera.position.set(...pos);
    c.lab.camera.lookAt(...look);
  }, { pos, look });
  await new Promise((r) => setTimeout(r, 400));
  await page.screenshot({ path: path.resolve(`scripts/shots/tour-${name}.png`) });
}
console.log(logs.join('\n') || 'no errors');
await browser.close();
