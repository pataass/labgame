/**
 * Where a vessel comes to rest on a heating mantle or lab jack.
 * Shared by the apparatus, the first-person placement ghost, save migration
 * and the simulation, so all of them agree on the same height.
 */
import { dimsOf, JACK, MM, NEST } from '../data/glassDims.js';

export const JACK_REST = JACK.rest * MM;

export const isSupport = (kind) => kind === 'mantle' || kind === 'jack';

/** Height of a vessel's lowest point above the base of the support carrying it. */
export function seatHeight(supportKind, vesselItemId, jackHeight = JACK_REST) {
  if (supportKind === 'jack') return jackHeight;
  const d = dimsOf(vesselItemId);
  const r = d ? d.od / 2 : 35;
  let mm = NEST.bottom;
  if (d?.shape === 'sphere') {
    // Bulbs up to the nest radius sit in the cup; bigger ones ride on its rim.
    if (r > NEST.radius) mm += NEST.rim + Math.sqrt(r * r - NEST.rimRadius ** 2) - r;
  } else {
    // A flat base stops where the cup is as wide as the base.
    mm += r < NEST.rimRadius ? NEST.radius - Math.sqrt(NEST.radius ** 2 - r * r) : NEST.rim;
  }
  return mm * MM;
}

export function clampJack(height) {
  return Math.min(JACK.max * MM, Math.max(JACK.min * MM, height));
}
