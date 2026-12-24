// Checks that the browser tests find Chrome on Windows, macOS and Linux, and which console messages count. Needs no browser.
import assert from 'node:assert/strict';
import { findChrome, isProblem } from './lib/chrome.mjs';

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

const says = (type, text, noGpu) => isProblem({ type: () => type, text: () => text }, noGpu);
const stall = '[.WebGL-0x24c00394400]GL Driver Message (OpenGL, Performance, GL_CLOSE_PATH_NV, High): GPU stall due to ReadPixels';
assert.equal(says('warn', stall, true), false);
assert.equal(says('warn', stall, false), true); // with a graphics card it would be the game's fault
assert.equal(says('warn', '[.WebGL-0x1]GL_INVALID_OPERATION: texture', true), true);
assert.equal(says('error', 'anything', true), true);
assert.equal(says('log', 'anything', true), false);
console.log('chrome path: all passed');
