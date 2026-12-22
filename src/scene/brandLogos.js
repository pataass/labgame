// Brand logo & badge assets — clean SVG decals for glassware and lab machines.
// SVG files live under src/assets/textures/{logos,badges}/ and are imported as URLs
// via Vite (?url suffix) so THREE.TextureLoader can fetch them at runtime.

import * as THREE from 'three';

import kimbleLogo from '../assets/textures/logos/kimble.svg?url';
import schottLogo from '../assets/textures/logos/schott.svg?url';
import corningLogo from '../assets/textures/logos/corning.svg?url';
import pyrexLogo from '../assets/textures/logos/pyrex.svg?url';
import simaxLogo from '../assets/textures/logos/simax.svg?url';
import sigmaLogo from '../assets/textures/logos/sigma.svg?url';

import borosilicateBadge from '../assets/textures/badges/borosilicate.svg?url';
import graduationBadge from '../assets/textures/badges/graduation.svg?url';
import temperatureBadge from '../assets/textures/badges/temperature.svg?url';

import mantleBadge from '../assets/textures/badges/mantle-badge.svg?url';
import jackBadge from '../assets/textures/badges/jack-badge.svg?url';
import stationBadge from '../assets/textures/badges/station-badge.svg?url';
import buretteBadge from '../assets/textures/badges/burette-badge.svg?url';

/* ------------------------------------------------------------------ */
/*  Asset URL maps                                                    */
/* ------------------------------------------------------------------ */

export const BRAND_LOGO_URL = {
  Kimble: kimbleLogo,
  Schott: schottLogo,
  Corning: corningLogo,
  Pyrex: pyrexLogo,
  Simax: simaxLogo,
  Sigma: sigmaLogo,
};

export const BADGE_URL = {
  borosilicate: borosilicateBadge,
  graduation: graduationBadge,
  temperature: temperatureBadge,
  mantle: mantleBadge,
  jack: jackBadge,
  station: stationBadge,
  burette: buretteBadge,
};

/* ------------------------------------------------------------------ */
/*  Texture caches                                                    */
/* ------------------------------------------------------------------ */

const brandLogos = new Map();
const badges = new Map();

function loadTexture(url, name) {
  const tex = new THREE.TextureLoader().load(url);
  tex.name = name;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  return tex;
}

function initBrandLogos() {
  for (const [brand, url] of Object.entries(BRAND_LOGO_URL)) {
    brandLogos.set(brand, loadTexture(url, brand));
  }
  for (const [name, url] of Object.entries(BADGE_URL)) {
    badges.set(name, loadTexture(url, name));
  }
}
initBrandLogos();

/* ------------------------------------------------------------------ */
/*  Public API                                                        */
/* ------------------------------------------------------------------ */

/** Register (or override) a brand logo texture. */
export function addBrandLogo(brandName, texture) {
  if (texture) {
    brandLogos.set(brandName, texture);
  } else if (BRAND_LOGO_URL[brandName] && !brandLogos.has(brandName)) {
    brandLogos.set(brandName, loadTexture(BRAND_LOGO_URL[brandName], brandName));
  }
}

/** Get a brand logo texture by brand name. */
export function getBrandLogo(brandName) {
  return brandLogos.get(brandName) || null;
}

/** Register (or override) a badge texture. */
export function addBadge(name, texture) {
  if (texture) {
    badges.set(name, texture);
  } else if (BADGE_URL[name] && !badges.has(name)) {
    badges.set(name, loadTexture(BADGE_URL[name], name));
  }
}

/** Get a badge texture by name. */
export function getBadge(name) {
  return badges.get(name) || null;
}

/** List all registered brand names. */
export function listBrands() {
  return Array.from(brandLogos.keys());
}

/** List all registered badge names. */
export function listBadges() {
  return Array.from(badges.keys());
}
