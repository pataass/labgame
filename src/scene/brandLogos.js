// Brand logos for the glass markings and nameplates for the lab machines.
//
// Real logos are optional: scripts/fetch-brand-logos.mjs puts them in public/brands/,
// and any <brand>.svg dropped in there or in src/assets/brands/ is picked up by the
// build. Both folders are git-ignored, the repo is public. Any other brand uses the
// stand-in from src/assets/textures/logos/.

import * as THREE from 'three';

const urls = (modules) =>
  Object.fromEntries(Object.entries(modules).map(([path, url]) => [path.split('/').pop().replace(/\.svg$/i, '').toLowerCase(), url]));

const REAL_LOGOS = urls(import.meta.glob('../assets/brands/*.svg', { query: '?url', import: 'default', eager: true }));
const PUBLIC_LOGOS = urls(import.meta.glob('../../public/brands/*.svg', { query: '?url', import: 'default', eager: true }));
const FALLBACK_LOGOS = urls(import.meta.glob('../assets/textures/logos/*.svg', { query: '?url', import: 'default', eager: true }));

/** File names tried for a brand, e.g. 'Sigma Aldrich' -> sigma-aldrich, sigma. */
function brandKeys(brand) {
  const slug = String(brand || '').toLowerCase().trim().replace(/[^a-z0-9]+/g, '-');
  return [...new Set([slug, slug.split('-')[0]])].filter(Boolean);
}

export function brandLogoUrl(brand) {
  for (const set of [PUBLIC_LOGOS, REAL_LOGOS, FALLBACK_LOGOS]) {
    for (const key of brandKeys(brand)) if (set[key]) return set[key];
  }
  return null;
}

/** True when a real logo file (not the stand-in) is present for the brand. */
export function hasRealLogo(brand) {
  return brandKeys(brand).some((key) => !!(PUBLIC_LOGOS[key] || REAL_LOGOS[key]));
}

const images = new Map();
function loadImage(url) {
  if (!images.has(url)) {
    images.set(url, new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error(`Could not load ${url.slice(0, 80)}`));
      img.src = url;
    }));
  }
  return images.get(url);
}

/** Crop box of the visible pixels, so a logo fills the space it is given. */
function inkBox(ctx, w, h) {
  const d = ctx.getImageData(0, 0, w, h).data;
  let x0 = w, y0 = h, x1 = -1, y1 = -1;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      if (d[(y * w + x) * 4 + 3] < 12) continue;
      if (x < x0) x0 = x;
      if (x > x1) x1 = x;
      if (y < y0) y0 = y;
      if (y > y1) y1 = y;
    }
  }
  return x1 < 0 ? null : { x: x0, y: y0, w: x1 - x0 + 1, h: y1 - y0 + 1 };
}

const inks = new Map();
/** One-colour print of a brand logo as a tightly cropped canvas. */
export function loadLogoInk(brand, color) {
  const url = brandLogoUrl(brand);
  if (!url) return Promise.resolve(null);
  const key = `${url}|${color}`;
  if (!inks.has(key)) {
    inks.set(key, loadImage(url).then((img) => {
      const aspect = (img.naturalWidth || 1) / (img.naturalHeight || 1);
      const w = aspect >= 1 ? 1024 : Math.round(1024 * aspect);
      const h = Math.max(1, Math.round(w / aspect));
      const c = document.createElement('canvas');
      c.width = w;
      c.height = h;
      const ctx = c.getContext('2d', { willReadFrequently: true });
      ctx.drawImage(img, 0, 0, w, h);
      const ink = inkBox(ctx, w, h);
      if (!ink) return null;
      ctx.globalCompositeOperation = 'source-in';
      ctx.fillStyle = color;
      ctx.fillRect(0, 0, w, h);
      const out = document.createElement('canvas');
      out.width = ink.w;
      out.height = ink.h;
      out.getContext('2d').drawImage(c, ink.x, ink.y, ink.w, ink.h, 0, 0, ink.w, ink.h);
      return out;
    }).catch((err) => {
      console.error('[CHEMWORKS] logo', err.message);
      return null;
    }));
  }
  return inks.get(key);
}

const plates = new Map();
/** Maker, model and rating as printed on a machine, in one ink on a clear background. */
export function brandPlate(brand, title, sub, ink = '#eef3ff') {
  const key = `${brand}|${title}|${sub}|${ink}`;
  if (!plates.has(key)) {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 308;
    const ctx = c.getContext('2d');
    ctx.fillStyle = ink;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const line = (str, y, size, weight, alpha) => {
      ctx.globalAlpha = alpha;
      ctx.font = `${weight} ${size}px Inter, sans-serif`;
      ctx.fillText(str, 256, y, 480);
    };
    line(brand, 92, 78, 750, 1);
    line(title, 178, 50, 600, 0.95);
    line(sub, 240, 40, 500, 0.75);
    const tex = new THREE.CanvasTexture(c);
    tex.name = `plate-${key}`;
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    plates.set(key, tex);
  }
  return plates.get(key);
}
