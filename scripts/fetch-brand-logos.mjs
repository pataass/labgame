// Downloads the real glassware logos into public/brands/ and turns them into white enamel prints.
// They are trademarks and the repo is public, so that folder is git-ignored; without it the game
// prints the stand-in marks of src/assets/textures/logos/. Only needed once per computer.
//
//   node scripts/fetch-brand-logos.mjs
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const COMMONS = 'https://upload.wikimedia.org/wikipedia/commons';
const OUT = fileURLToPath(new URL('../public/brands', import.meta.url));
const LOGOS = {
  duran: { url: `${COMMONS}/f/f7/Schott_duran_logo.svg` },
  schott: { url: `${COMMONS}/4/43/Schott_AG_Logo_2022.svg`, panel: '#2e59b8' }, // white letters on a blue panel
  corning: { url: `${COMMONS}/6/63/Corning_Incorporated_Logo.svg` },
  pyrex: { url: `${COMMONS}/7/7a/Pyrex_-_Logo.svg` },
  borosil: { url: `${COMMONS}/e/e4/Borosil_Logo.svg` },
};

/** Every visible fill and stroke in white. A coloured panel behind the lettering is left out, or it would swallow it. */
export function toWhite(svg, panel) {
  let out = svg;
  if (panel) {
    const before = out;
    out = out.replace(new RegExp(`(fill\\s*[=:]\\s*"?)${panel}`, 'gi'), '$1none');
    if (out === before) throw new Error(`panel ${panel} not found, the logo has changed`);
  }
  out = out.replace(/\b(fill|stroke)(\s*:\s*)(?!none\b)[^;"'}]+/gi, '$1$2#FFFFFF');
  out = out.replace(/\s(fill|stroke)(\s*=\s*)(["'])(?!none\b)[^"']*\3/gi, ' $1$2$3#FFFFFF$3');
  // shapes without a colour of their own are black, so the drawing starts out white
  return out.replace(/<svg\b(?![^>]*\sfill=)/i, '<svg fill="#FFFFFF"');
}

export function checkSvg(text) {
  if (!/^\uFEFF?\s*(<\?xml[^>]*>\s*)?(<!--[\s\S]*?-->\s*|<!DOCTYPE[\s\S]*?>\s*)*<svg\b/i.test(text) || !/<\/svg>\s*$/i.test(text)) throw new Error('not an SVG file');
  if (/<script\b|\son\w+\s*=/i.test(text)) throw new Error('contains a script');
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  fs.mkdirSync(OUT, { recursive: true });
  let failed = 0;
  for (const [i, [brand, { url, panel }]] of Object.entries(LOGOS).entries()) {
    if (i) await new Promise((r) => setTimeout(r, 2000)); // Wikimedia blocks clients that hurry
    try {
      const svg = execFileSync('curl', ['-fsSL', '-m', '20', '-A', 'generic-client/1.0', url], { encoding: 'utf8' });
      checkSvg(svg);
      fs.writeFileSync(path.join(OUT, `${brand}.svg`), toWhite(svg, panel));
      console.log(`OK   ${brand}`);
    } catch (err) {
      failed++;
      console.error(`FAIL ${brand}: ${err.message}`);
    }
  }
  process.exitCode = failed ? 1 : 0;
}
