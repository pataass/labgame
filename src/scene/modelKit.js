/**
 * Builds furniture and instruments out of many small bevelled parts and merges
 * them into one mesh per material, so a detailed model costs a few draw calls.
 * Units are world units (1 = 400 mm; glassware.js models are built at 1 = 200 mm and shrunk). x, y, z give the centre of a part.
 */
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const matrixOf = ({ x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = 1, sz = 1 } = {}) =>
  new THREE.Matrix4().compose(
    new THREE.Vector3(x, y, z),
    new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz)),
    new THREE.Vector3(sx, sy, sz)
  );

const AXIS = { x: { rz: -Math.PI / 2 }, y: {}, z: { rx: Math.PI / 2 } };

export class Kit {
  constructor() {
    this.parts = new Map();
    this.frame = new THREE.Matrix4();
  }

  /** Any geometry, placed by position, rotation and scale. */
  add(mat, geometry, place) {
    const g = geometry.index ? geometry.toNonIndexed() : geometry.clone();
    for (const name of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(name)) g.deleteAttribute(name);
    g.clearGroups();
    g.applyMatrix4(this.frame.clone().multiply(matrixOf(place)));
    if (!this.parts.has(mat)) this.parts.set(mat, []);
    this.parts.get(mat).push(g);
    return this;
  }

  /** Parts added inside `fn` are placed relative to `place`. */
  at(place, fn) {
    const outer = this.frame;
    this.frame = outer.clone().multiply(matrixOf(place));
    fn(this);
    this.frame = outer;
    return this;
  }

  /** Box with rounded edges; r: 0 gives sharp ones. */
  box(mat, w, h, d, x, y, z, { r = 0.006, ...turn } = {}) {
    const radius = Math.min(r, Math.min(w, h, d) * 0.49);
    return this.add(mat, radius > 0.0008 ? new RoundedBoxGeometry(w, h, d, 2, radius) : new THREE.BoxGeometry(w, h, d), { x, y, z, ...turn });
  }

  /** Cylinder or cone frustum with chamfered ends, along an axis. */
  cyl(mat, rTop, rBottom, h, x, y, z, { axis = 'y', seg = 28 } = {}) {
    const c = Math.min(h * 0.2, Math.min(rTop, rBottom) * 0.2, 0.005);
    const profile = [[0, -h / 2], [rBottom - c, -h / 2], [rBottom, -h / 2 + c], [rTop, h / 2 - c], [rTop - c, h / 2], [0, h / 2]];
    return this.lathe(mat, profile, { x, y, z, seg, ...AXIS[axis] });
  }

  /** Turned part from a [radius, height] profile, bottom to top. Edges stay crisp. */
  lathe(mat, profile, { seg = 40, ...place } = {}) {
    return this.add(mat, latheGeometry(profile, seg), place);
  }

  /** Side profile of [z, y] points extruded to a width along x. */
  prism(mat, profile, width, { bevel = 0.008, ...place } = {}) {
    const shape = new THREE.Shape(profile.map(([z, y]) => new THREE.Vector2(-z, y)));
    const g = new THREE.ExtrudeGeometry(shape, { depth: width - bevel * 2, bevelThickness: bevel, bevelSize: bevel, bevelOffset: -bevel, bevelSegments: 3 });
    g.translate(0, 0, bevel - width / 2);
    g.rotateY(Math.PI / 2);
    return this.add(mat, g, place);
  }

  /** Round bar or cable through points. */
  tube(mat, points, radius, { seg = 10, steps = points.length * 8, tension = 0.5 } = {}) {
    const curve = new THREE.CatmullRomCurve3(points.map((p) => new THREE.Vector3(...p)), false, 'catmullrom', tension);
    return this.add(mat, new THREE.TubeGeometry(curve, steps, radius, seg));
  }

  bake() {
    return [...this.parts].map(([material, list]) => ({ material, geometry: mergeGeometries(list) }));
  }
}

/** Lathe with a hard edge at every profile corner sharper than about 30 degrees. */
export function latheGeometry(profile, seg = 40, phiStart = 0, phiLength = Math.PI * 2) {
  const runs = [[profile[0]]];
  for (let i = 1; i < profile.length; i++) {
    const [p, q, n] = [profile[i - 1], profile[i], profile[i + 1]];
    runs[runs.length - 1].push(q);
    if (!n) break;
    const a = Math.atan2(q[1] - p[1], q[0] - p[0]);
    const b = Math.atan2(n[1] - q[1], n[0] - q[0]);
    if (Math.abs(Math.atan2(Math.sin(b - a), Math.cos(b - a))) > 0.52) runs.push([q]);
  }
  return mergeGeometries(runs.map((run) => new THREE.LatheGeometry(run.map(([r, y]) => new THREE.Vector2(Math.max(0.00001, r), y)), seg, phiStart, phiLength)));
}

const addMeshes = (group, baked, cast) => {
  for (const { geometry, material } of baked) {
    const m = new THREE.Mesh(geometry, material);
    m.castShadow = cast && !material.transparent;
    m.receiveShadow = true;
    group.add(m);
  }
  return group;
};

/** Build a one-off model into a group. */
export function buildInto(group, make, { cast = true } = {}) {
  const kit = new Kit();
  make(kit);
  return addMeshes(group, kit.bake(), cast);
}

const models = new Map();
/** Add a model that is built once and shared by every copy with the same key. */
export function addModel(group, key, make, { cast = true } = {}) {
  if (!models.has(key)) {
    const kit = new Kit();
    make(kit);
    models.set(key, kit.bake());
  }
  return addMeshes(group, models.get(key), cast);
}
