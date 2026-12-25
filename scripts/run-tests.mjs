// Serves the built game and runs the browser tests against it, a few at a time.
//   npm test                          all tests
//   npm run test:no-gpu               the same without drawing the 3D view, for machines with no graphics card
//   npm test -- savetest clamptest    only these
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import { preview } from 'vite';

const ALL = ['chromepathtest', 'playthrough', 'smoke', 'savetest', 'benchmodetest', 'clamptest', 'pointertest', 'controlstest', 'labeltest'];
const AT_ONCE = 3;
const args = process.argv.slice(2);
const noGpu = args.includes('--no-gpu');
const names = args.filter((a) => !a.startsWith('--'));
const unknown = names.filter((n) => !ALL.includes(n));
if (unknown.length) throw new Error(`Unknown test: ${unknown.join(', ')}. Choose from ${ALL.join(', ')}.`);
if (!fs.existsSync('dist/index.html')) throw new Error('dist/ is missing. Run `npm run build` first.');

const server = await preview({ preview: { host: '127.0.0.1', port: 4180 }, logLevel: 'warn' });
const { port } = server.httpServer.address();
const queue = names.length ? names : [...ALL];
const failed = [];

function run(name) {
  // savetest starts on the play screen; the others skip it
  const query = [name === 'savetest' ? '' : 'play', noGpu ? 'nodraw' : ''].filter(Boolean).join('&');
  const started = Date.now();
  let output = '';
  return new Promise((done) => {
    const child = spawn(process.execPath, [`scripts/${name}.mjs`, `http://127.0.0.1:${port}/${query && `?${query}`}`], {
      env: { ...process.env, ...(noGpu ? { CHEMWORKS_NO_GPU: '1' } : {}) },
    });
    for (const stream of [child.stdout, child.stderr]) stream.setEncoding('utf8').on('data', (d) => (output += d));
    child.on('error', (err) => { output += err.stack; });
    child.on('close', (code) => {
      console.log(`${code === 0 ? 'PASS' : 'FAIL'}  ${name}  (${Math.round((Date.now() - started) / 1000)} s)`);
      if (code !== 0) {
        failed.push(name);
        console.log(output.split('\n').slice(-80).map((l) => `      ${l}`).join('\n'));
      }
      done();
    });
  });
}
await Promise.all(Array.from({ length: AT_ONCE }, async () => { while (queue.length) await run(queue.shift()); }));
await server.close();
console.log(failed.length ? `\nFAILED: ${failed.join(', ')}` : '\nAll passed');
process.exit(failed.length ? 1 : 0);
