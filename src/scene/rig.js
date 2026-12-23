/**
 * Pose solver for snapped glassware.
 *
 * Every jointed piece is planar (see glassware.js), so an assembly is a tree of
 * pieces turned about one shared axis. The root stands upright and the ports fix
 * the rest. The result depends only on which parts are joined, never on the
 * order they were snapped in.
 */
import * as THREE from 'three';

const Y = new THREE.Vector3(0, 1, 0);
const Z = new THREE.Vector3(0, 0, 1);

const angleOf = (v) => Math.atan2(v.y, v.x);

/** Heading of a piece: where its printed front points, seen from above. */
export function yawOf(quaternion) {
  const f = Z.clone().applyQuaternion(quaternion);
  return Math.hypot(f.x, f.z) < 1e-3 ? 0 : Math.atan2(f.x, f.z);
}

const turn = (yaw, tilt) =>
  new THREE.Quaternion().setFromAxisAngle(Y, yaw).multiply(new THREE.Quaternion().setFromAxisAngle(Z, tilt));

export const portWorld = (pose, port) => port.localPos.clone().applyQuaternion(pose.quaternion).add(pose.position);

function tiltOf(pose, yaw) {
  const x = new THREE.Vector3(1, 0, 0).applyQuaternion(pose.quaternion).applyAxisAngle(Y, -yaw);
  return Math.atan2(x.y, x.x);
}

/** Pose of a piece whose port is seated in a port of an already posed piece. */
export function matePose(hostPose, hostPort, port, yaw = yawOf(hostPose.quaternion)) {
  const tilt = tiltOf(hostPose, yaw) + angleOf(hostPort.localDir) + Math.PI - angleOf(port.localDir);
  const quaternion = turn(yaw, tilt);
  const position = portWorld(hostPose, hostPort).sub(port.localPos.clone().applyQuaternion(quaternion));
  return { position, quaternion };
}

const ROOT_ORDER = { vessel: 0, stillHead: 1, adapter: 2, column: 3 };

/** The piece that decides how the assembly stands: a supported vessel first. */
export function pickRoot(members, supportRank = () => 0) {
  const score = (m) => [-supportRank(m), ROOT_ORDER[m.kind] ?? 4, m.def?.role === 'receiver' ? 1 : 0];
  return [...members].sort((a, b) => {
    const p = score(a);
    const q = score(b);
    for (let i = 0; i < p.length; i++) if (p[i] !== q[i]) return p[i] - q[i];
    return a.uid < b.uid ? -1 : 1;
  })[0];
}

/**
 * Poses for all members, keyed by uid.
 * members: [{ uid, ports }], links: [{ a: { uid, port }, b: { uid, port } }]
 */
export function solveAssembly(members, links, root, rootPose) {
  const byUid = new Map(members.map((m) => [m.uid, m]));
  const yaw = yawOf(rootPose.quaternion);
  const poses = new Map([[root.uid, { position: rootPose.position.clone(), quaternion: turn(yaw, 0) }]]);
  const queue = [root.uid];
  while (queue.length) {
    const uid = queue.shift();
    for (const link of links) {
      const [here, there] = link.a.uid === uid ? [link.a, link.b] : link.b.uid === uid ? [link.b, link.a] : [];
      if (!here || poses.has(there.uid) || !byUid.has(there.uid)) continue;
      const hostPort = byUid.get(uid).ports.find((p) => p.id === here.port);
      const port = byUid.get(there.uid).ports.find((p) => p.id === there.port);
      poses.set(there.uid, matePose(poses.get(uid), hostPort, port, yaw));
      queue.push(there.uid);
    }
  }
  return poses;
}

/** Does every vessel stand upright in these poses? Liquid would run out of a tilted one. */
export function vesselsUpright(members, poses) {
  return members.every((m) => m.kind !== 'vessel' || !poses.has(m.uid) || Y.clone().applyQuaternion(poses.get(m.uid).quaternion).y > 0.9998);
}

/** Lowest world height of a piece with local bounds in a given pose. */
export function lowestPoint(pose, bounds) {
  let low = Infinity;
  for (const x of [bounds.min.x, bounds.max.x]) {
    for (const y of [bounds.min.y, bounds.max.y]) {
      for (const z of [bounds.min.z, bounds.max.z]) {
        low = Math.min(low, new THREE.Vector3(x, y, z).applyQuaternion(pose.quaternion).y);
      }
    }
  }
  return low + pose.position.y;
}
