// Serves the built app and runs the browser tests against it, one after another.
// Usage: npm test            (needs `npm run build` first; draws the 3D view)
//        npm run test:no-gpu (same tests without drawing the 3D view)
// Add names to run only those, e.g. `npm run test:no-gpu -- pointertest`.
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import { preview } from 'vite';

const ALL = ['smoke', 'pointertest', 'playthrough'];
const names = process.argv.slice(2).filter((arg) => !arg.startsWith('--'));
const unknown = names.filter((name) => !ALL.includes(name));
if (unknown.length) {
  console.error(`Unknown test: ${unknown.join(', ')}. Choose from ${ALL.join(', ')}.`);
  process.exit(1);
}
const TESTS = names.length ? names : ALL;
const env = { ...process.env };
if (process.argv.includes('--no-gpu')) env.CHEMWORKS_NO_GPU = '1';

if (!fs.existsSync('dist/index.html')) {
  console.error('dist/ is missing. Run `npm run build` first.');
  process.exit(1);
}

const server = await preview({ preview: { host: '127.0.0.1', port: 4173 } });
const url = server.resolvedUrls.local[0];
const failed = [];
for (const name of TESTS) {
  console.log(`\n######## ${name} ########`);
  const code = await new Promise((resolve, reject) => {
    const child = spawn(process.execPath, [`scripts/${name}.mjs`, url], { stdio: 'inherit', env });
    child.on('error', reject);
    child.on('exit', resolve);
  });
  if (code !== 0) failed.push(name);
}
await server.close();

console.log(failed.length ? `\nFAILED: ${failed.join(', ')}` : `\nPassed: ${TESTS.join(', ')}`);
process.exit(failed.length ? 1 : 0);
