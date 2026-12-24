// Checks that the browser tests find Chrome on Windows, macOS and Linux. Needs no browser.
import assert from 'node:assert/strict';
import { findChrome } from './lib/chrome.mjs';

const on = (platform, installed, env = {}) => findChrome({ platform, env, exists: (f) => f.replaceAll('\\', '/') === installed }).replaceAll('\\', '/');
const same = (platform, file, env) => assert.equal(on(platform, file, env), file);

same('win32', 'C:/Program Files/Google/Chrome/Application/chrome.exe');
same('win32', 'C:/Users/me/AppData/Local/Google/Chrome/Application/chrome.exe', { LOCALAPPDATA: 'C:\\Users\\me\\AppData\\Local' });
same('darwin', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome');
same('darwin', '/Users/me/Applications/Chromium.app/Contents/MacOS/Chromium', { HOME: '/Users/me' });
same('linux', '/usr/bin/google-chrome');
same('linux', '/home/me/bin/chromium', { PATH: '/usr/local/bin:/home/me/bin' });
same('linux', '/opt/my-chrome', { CHROME_PATH: '/opt/my-chrome' });
assert.throws(() => on('linux', '/usr/bin/chromium', { CHROME_PATH: '/nope' }), /CHROME_PATH points to a missing file/);
assert.throws(() => on('darwin', '/usr/bin/chromium'), /Chrome was not found/);
console.log('chrome path: all passed');
