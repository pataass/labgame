/**
 * Retort stand and boss-head clamp rules: where a piece of glass can be gripped,
 * how far an arm reaches, and the pose of a clamp on a rod.
 *
 * A clamp's state is { stand, height, yaw, reach, grip, at }: the uid of its
 * stand (null when it lies on a bench), the height on the rod, the heading and
 * length of the arm, the uid of the glass it holds and where along the grip zone.
 */
import * as THREE from 'three';
import { dimsOf, MM } from '../data/glassDims.js';

/** World units. The rod stands at the back of the base plate. */
export const STAND = { rodZ: -0.05, rodTop: 1.5, low: 0.05, high: 1.46 };
export const REACH = { min: 0.07, max: 0.475, rest: 0.17 };

const UP = new THREE.Vector3(0, 1, 0);
export const OPEN_JAW = 0.0375;

export const looseClamp = () => ({ stand: null, height: 0, yaw: 0, reach: REACH.rest, grip: null, at: 0.5 });
export const clampHeight = (h) => Math.min(STAND.high, Math.max(STAND.low, h));

/** The straight part of a piece a clamp can close around, in local units; null when there is none. */
export function gripZone(node) {
  const d = dimsOf(node.itemId);
  if (!d) return null;
  if (node.kind === 'vessel') {
    if (d.shape === 'cylinder') return null; // a beaker has no neck
    const from = d.shape === 'sphere' ? d.od + d.fillet + 2 : d.height - 34;
    return { from: new THREE.Vector3(0, from * MM, 0), to: new THREE.Vector3(0, (d.height - 12) * MM, 0), radius: (d.neck / 2) * MM };
  }
  if (node.kind !== 'condenser' && node.kind !== 'column') return null;
  const [a, b] = node.ports.map((p) => p.localPos);
  const radius = ((node.kind === 'condenser' ? d.jacketOd : d.tube) / 2) * MM;
  return { from: a.clone().lerp(b, 0.32), to: a.clone().lerp(b, 0.68), radius };
}

const toWorld = (group, v) => v.clone().applyQuaternion(group.quaternion).add(group.position);

/** World position of the gripped spot. */
export function gripPoint(node, at) {
  const z = gripZone(node);
  return z && toWorld(node.group, z.from.clone().lerp(z.to, at));
}

/** How far along the grip zone (0..1) the spot nearest to a world point lies. */
export function gripNearest(node, point) {
  const z = gripZone(node);
  const line = new THREE.Line3(toWorld(node.group, z.from), toWorld(node.group, z.to));
  return line.closestPointToPointParameter(point, true);
}

/** Foot of the rod in world space. */
export const rodFoot = (standGroup) => toWorld(standGroup, new THREE.Vector3(0, 0, STAND.rodZ));

/** Height, heading and arm length that put the jaw on a point; null when it is out of reach. */
export function aimClamp(standGroup, point) {
  const foot = rodFoot(standGroup);
  const dx = point.x - foot.x;
  const dz = point.z - foot.z;
  const reach = Math.hypot(dx, dz);
  const height = point.y - foot.y;
  const slack = 1e-4;
  if (reach < REACH.min || reach > REACH.max + slack || height < STAND.low - slack || height > STAND.high + slack) return null;
  return { height, yaw: Math.atan2(-dz, dx), reach };
}

/** Pose of a fitted clamp: its group on the rod, and the arm and jaw inside it. */
export function clampPose(clamp, standGroup, glass) {
  const position = rodFoot(standGroup);
  position.y += clamp.height;
  const quaternion = new THREE.Quaternion().setFromAxisAngle(UP, clamp.yaw);
  const zone = glass && gripZone(glass);
  const axis = UP.clone();
  if (zone) {
    axis.copy(zone.to).sub(zone.from).normalize().applyQuaternion(glass.group.quaternion);
    if (axis.y < 0) axis.negate();
    axis.applyQuaternion(quaternion.clone().invert());
  }
  return { position, quaternion, arm: { reach: clamp.reach, radius: zone ? zone.radius : OPEN_JAW, axis } };
}
