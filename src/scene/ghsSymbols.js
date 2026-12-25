/**
 * The nine GHS pictograms. Each public/ghs/GHSxx.svg is loaded and turned into a
 * bitmap once at startup; printing a label only copies that bitmap.
 */
const CODES = Array.from({ length: 9 }, (_, i) => `GHS0${i + 1}`);
const SIZE = 256; // over twice the size of a pictogram on a label

export const ghsUrl = (code) => `${import.meta.env.BASE_URL}ghs/${code}.svg`;

const bitmaps = new Map();

async function load(code) {
  const img = new Image();
  img.src = ghsUrl(code);
  await img.decode();
  const c = document.createElement('canvas');
  c.width = c.height = SIZE;
  c.getContext('2d').drawImage(img, 0, 0, SIZE, SIZE);
  bitmaps.set(code, c);
}

/** Settles when every pictogram is loaded or has failed. */
export const ghsReady = Promise.all(CODES.map((code) => load(code).catch(() => console.error(`[CHEMWORKS] could not load pictogram ${code}`))));

/** Draw a pictogram centred on (cx, cy), its diamond `size` from corner to corner. */
export function drawGhsSymbol(ctx, code, cx, cy, size) {
  const bitmap = bitmaps.get(code);
  if (bitmap) ctx.drawImage(bitmap, cx - size / 2, cy - size / 2, size, size);
}
