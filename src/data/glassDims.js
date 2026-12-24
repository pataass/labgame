/**
 * Real-world glassware dimensions, in millimetres.
 * One scale for every jointed piece: 1 mm = 0.005 world units, so an 85 mm flask
 * is 0.425 units wide. The 3D builders, the seating rules and the shop details
 * all read from here.
 *
 * Sources: DWK joint size chart (ISO 383, length B), DWK / Kavalier / VWR
 * catalogue dimensions for the flasks, and proportions measured on refs-/.
 */
export const MM = 0.005;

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
  rbFlask250: { shape: 'sphere', od: 85, height: 140, neck: 36, fillet: 14, wall: 1.5, joint: 'NS 29/32' },
  rbFlask500: { shape: 'sphere', od: 105, height: 175, neck: 36, fillet: 16, wall: 1.7, joint: 'NS 29/32' },
  erlenmeyer250: { shape: 'cone', od: 85, height: 140, neck: 34, wall: 1.5, joint: 'NS 29/32', marks: [100, 150, 200, 250] },
  receivingFlask100: { shape: 'sphere', od: 64, height: 105, neck: 22, fillet: 9, wall: 1.2, joint: 'NS 14/23' },
  receivingFlask250: { shape: 'sphere', od: 85, height: 140, neck: 24, fillet: 14, wall: 1.5, joint: 'NS 14/23' },
  beaker250: { shape: 'cylinder', od: 70, height: 95, wall: 1.5, marks: [50, 100, 150, 200] },
  stillHead: { height: 115, body: 15.5, arm: 13 },
  liebigCondenser: { jacket: 200, jacketOd: 20, tube: 12.5, inlet: 44.5, outlet: 22.5, tip: 8 },
  receivingAdapter: { height: 100, reach: 36, tube: 4.5 },
  vigreuxColumn: { length: 200, tube: 24 },
};

/** Item id without the maker: 'beaker250@duran' is the Duran version of 'beaker250'. */
export const baseId = (itemId) => String(itemId).split('@')[0];

/** Dimensions of an item; every maker builds to the same standard sizes. */
export const dimsOf = (itemId) => DIMS[baseId(itemId)];

/** Heating mantle nest: a shallow spherical cup held on a support stand. */
export const NEST = { bottom: 118, radius: 44, rim: 28 };
NEST.rimRadius = Math.sqrt(NEST.radius ** 2 - (NEST.radius - NEST.rim) ** 2);

/** Lab jack platform travel. */
export const JACK = { min: 45, max: 460, rest: 92 };
