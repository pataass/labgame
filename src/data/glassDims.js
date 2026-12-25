/**
 * Real-world glassware dimensions, in millimetres.
 * One scale for glassware and instruments: 1 mm = 0.0025 world units, so an 85 mm
 * flask is 0.21 units wide and a 200 mm balance 0.5. The seating rules and the
 * shop details read from here; the builders in glassware.js draw at MODEL_MM and
 * createGlassware() shrinks the finished piece by GLASS_SCALE.
 *
 * Sources: DWK joint size chart (ISO 383, length B), DWK / Kavalier / VWR
 * catalogue dimensions for the flasks, and proportions measured on refs-/.
 */
export const MM = 0.0025;
export const MODEL_MM = 0.005;
export const GLASS_SCALE = MM / MODEL_MM;

/** Ground joints: wide-end diameter, narrow-end diameter, ground length (taper 1:10). */
export const NS = {
  'NS 29/32': { wide: 29.2, narrow: 26.0, length: 32, wall: 2.3, rim: 41, rimH: 6.5 },
  'NS 14/23': { wide: 14.5, narrow: 12.2, length: 23, wall: 1.15, rim: 20, rimH: 4.6 },
};

/** Distance from the top of a socket's rim down to its wide-end reference plane. */
export const RIM_ABOVE_PORT = 2;

/** Slope of the condenser line below horizontal: standard 105 degree adapters. */
export const ARM_SLOPE_DEG = 15;

export const DIMS = {
  rbFlask250: { shape: 'sphere', od: 85, height: 140, neck: 36, fillet: 14, wall: 1.5, joint: 'NS 29/32', scale: { from: 50, to: 250, step: 25, label: 50 } },
  rbFlask500: { shape: 'sphere', od: 105, height: 175, neck: 36, fillet: 16, wall: 1.7, joint: 'NS 29/32', scale: { from: 100, to: 500, step: 50, label: 100 } },
  erlenmeyer250: { shape: 'cone', od: 85, height: 140, neck: 34, wall: 1.5, joint: 'NS 29/32', scale: { from: 25, to: 250, step: 25, label: 50 } },
  receivingFlask100: { shape: 'sphere', od: 64, height: 105, neck: 22, fillet: 9, wall: 1.2, joint: 'NS 14/23', scale: { from: 20, to: 100, step: 10, label: 20 } },
  receivingFlask250: { shape: 'sphere', od: 85, height: 140, neck: 24, fillet: 14, wall: 1.5, joint: 'NS 14/23', scale: { from: 50, to: 250, step: 25, label: 50 } },
  beaker250: { shape: 'cylinder', od: 70, height: 95, wall: 1.5, scale: { from: 20, to: 250, step: 10, label: 50 } },
  stillHead: { height: 115, body: 15.5, arm: 13 },
  liebigCondenser: { jacket: 200, jacketOd: 20, tube: 12.5, inlet: 44.5, outlet: 22.5, tip: 8 },
  receivingAdapter: { height: 100, reach: 36, tube: 4.5 },
  vigreuxColumn: { length: 200, tube: 24 },
};

/** 50 mL burette: heights of the tip, stopcock, 50 mL and 0 mL marks, and the outer radius that makes the bore hold 50 mL. */
export const BURETTE = { tip: 165, cock: 205, full: 230, zero: 580, r: 7.74, wall: 1, rodZ: -72 };

/** Item id without the maker: 'beaker250@duran' is the Duran version of 'beaker250'. */
export const baseId = (itemId) => String(itemId).split('@')[0];

/** Dimensions of an item; every maker builds to the same standard sizes. */
export const dimsOf = (itemId) => DIMS[baseId(itemId)];

/** Heating mantle nest: a shallow spherical cup held on a support stand. */
export const NEST = { bottom: 118, radius: 44, rim: 28 };
NEST.rimRadius = Math.sqrt(NEST.radius ** 2 - (NEST.radius - NEST.rim) ** 2);

/** Lab jack platform travel. */
export const JACK = { min: 45, max: 460, rest: 92 };
