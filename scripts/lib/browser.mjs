// Shared browser setup for the test scripts: finds Chrome on Windows, macOS and
// Linux, and optionally runs without drawing the 3D view (no graphics card needed).
//
//   CHROME_PATH=/path/to/chrome   use this browser instead of searching for one
//   CHEMWORKS_NO_GPU=1            skip WebGL drawing; everything else still runs
import puppeteer from 'puppeteer-core';
import fs from 'node:fs';
import path from 'node:path';

export const NO_GPU = process.env.CHEMWORKS_NO_GPU === '1';

// Without drawing, the 3D view is blank, so keep those shots away from the real ones.
export const SHOTS = path.resolve(NO_GPU ? 'scripts/shots/no-gpu' : 'scripts/shots');

function chromeCandidates() {
  const { env, platform } = process;
  if (platform === 'win32') {
    const roots = [env.PROGRAMFILES, env['PROGRAMFILES(X86)'], env.LOCALAPPDATA].filter(Boolean);
    return [
      'C:/Program Files/Google/Chrome/Application/chrome.exe',
      ...roots.map((root) => path.join(root, 'Google/Chrome/Application/chrome.exe')),
    ];
  }
  if (platform === 'darwin') {
    const apps = ['Google Chrome.app/Contents/MacOS/Google Chrome', 'Chromium.app/Contents/MacOS/Chromium'];
    return ['/Applications', path.join(env.HOME || '', 'Applications')].flatMap((dir) => apps.map((app) => path.join(dir, app)));
  }
  const names = ['google-chrome', 'google-chrome-stable', 'chromium', 'chromium-browser'];
  const dirs = [...(env.PATH || '').split(path.delimiter).filter(Boolean), '/usr/bin', '/opt/google/chrome', '/snap/bin'];
  return names.flatMap((name) => dirs.map((dir) => path.join(dir, name)));
}

export function findChrome() {
  const override = process.env.CHROME_PATH;
  if (override) {
    if (!fs.existsSync(override)) throw new Error(`CHROME_PATH points to a missing file: ${override}`);
    return override;
  }
  const found = chromeCandidates().find((file) => fs.existsSync(file));
  if (!found) throw new Error('Chrome was not found. Install Google Chrome, or set CHROME_PATH to a Chrome or Chromium executable.');
  return found;
}

export async function launchBrowser({ args = [] } = {}) {
  fs.mkdirSync(SHOTS, { recursive: true });
  return puppeteer.launch({
    executablePath: findChrome(),
    headless: true,
    args: [
      '--ignore-gpu-blocklist',
      '--window-size=1440,900',
      '--no-sandbox',
      ...(NO_GPU ? ['--enable-unsafe-swiftshader'] : []),
      ...args,
    ],
    defaultViewport: { width: 1440, height: 900 },
  });
}

export async function newPage(browser) {
  const page = await browser.newPage();
  if (!NO_GPU) return page;

  // Replace drawing as soon as the app publishes its handle, before the first frame.
  // Matrices must still update: clicking, snapping and dragging read them.
  await page.evaluateOnNewDocument(() => {
    let app;
    Object.defineProperty(window, 'CHEMWORKS', {
      configurable: true,
      get: () => app,
      set(value) {
        app = value;
        app.lab.renderer.render = (scene, camera) => {
          scene.updateMatrixWorld();
          if (!camera.parent) camera.updateMatrixWorld();
        };
      },
    });
  });

  // Web fonts are cosmetic; answer locally so the run does not depend on the network.
  await page.setRequestInterception(true);
  page.on('request', (req) => {
    if (new URL(req.url()).hostname === 'fonts.googleapis.com') req.respond({ status: 200, contentType: 'text/css', body: '' });
    else req.continue();
  });
  return page;
}
