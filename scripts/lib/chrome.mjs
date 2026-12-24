// Shared by the browser test scripts: where Chrome is on this computer, and where screenshots go.
//   CHROME_PATH=/path/to/chrome   use this browser instead of searching for one
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

function candidates({ platform, env }) {
  if (platform === 'win32') {
    const roots = ['C:/Program Files', env.PROGRAMFILES, env['PROGRAMFILES(X86)'], env.LOCALAPPDATA].filter(Boolean);
    return roots.map((root) => path.win32.join(root, 'Google/Chrome/Application/chrome.exe'));
  }
  if (platform === 'darwin') {
    const apps = ['Google Chrome.app/Contents/MacOS/Google Chrome', 'Chromium.app/Contents/MacOS/Chromium'];
    return ['/Applications', `${env.HOME || ''}/Applications`].flatMap((dir) => apps.map((app) => `${dir}/${app}`));
  }
  const names = ['google-chrome', 'google-chrome-stable', 'chromium', 'chromium-browser'];
  const dirs = [...(env.PATH || '').split(':').filter(Boolean), '/usr/bin', '/opt/google/chrome', '/snap/bin'];
  return names.flatMap((name) => dirs.map((dir) => `${dir}/${name}`));
}

/** Path of the Chrome or Chromium to test with. Throws with what to do when there is none. */
export function findChrome({ platform = process.platform, env = process.env, exists = fs.existsSync } = {}) {
  if (env.CHROME_PATH) {
    if (!exists(env.CHROME_PATH)) throw new Error(`CHROME_PATH points to a missing file: ${env.CHROME_PATH}`);
    return env.CHROME_PATH;
  }
  const found = candidates({ platform, env }).find((file) => exists(file));
  if (!found) throw new Error('Chrome was not found. Install Google Chrome, or set CHROME_PATH to a Chrome or Chromium executable.');
  return found;
}

/** Start options for Chrome. CHEMWORKS_NO_GPU=1 allows WebGL in software, for machines without a graphics card. */
export const CHROME_ARGS = [
  '--ignore-gpu-blocklist',
  '--window-size=1440,900',
  '--no-sandbox',
  ...(process.env.CHEMWORKS_NO_GPU === '1' ? ['--enable-unsafe-swiftshader'] : []),
];

/**
 * Is this console message a problem of the game? Without a graphics card Chrome
 * warns about its own slow software drawing whenever a screenshot is taken.
 */
export function isProblem(message, noGpu = process.env.CHEMWORKS_NO_GPU === '1') {
  if (!['error', 'warn', 'warning'].includes(message.type())) return false;
  return !(noGpu && /^\[\.WebGL-\w+\]GL Driver Message .*GPU stall due to ReadPixels/.test(message.text()));
}

/** scripts/shots, whatever folder the script is run from. */
export function shotsDir() {
  const dir = fileURLToPath(new URL('../shots', import.meta.url));
  fs.mkdirSync(dir, { recursive: true });
  return dir;
}
