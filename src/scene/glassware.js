import * as THREE from 'three';
import { JOINT } from '../data/catalog.js';
import { analyzeContents } from '../sim/chemistry.js';
import { getBrandLogo, getBadge } from './brandLogos.js';

/* ------------------------------------------------------------------ */
/*  Materials                                                         */
/* ------------------------------------------------------------------ */

export const MATERIALS = {
  // Base glass material — borosilicate 3.3, thin walls, crisp refraction
  glass: new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    metalness: 0,
    roughness: 0.05,
    transmission: 0.95,
    thickness: 0.03,
    ior: 1.47,
    transparent: true,
    opacity: 1,
    clearcoat: 1,
    clearcoatRoughness: 0.04,
    envMapIntensity: 1.4,
    side: THREE.DoubleSide,
    depthWrite: false,
  }),
  // Frosted ground-glass joint — translucent, matte
  frost: new THREE.MeshStandardMaterial({
    color: 0xdde7f0,
    roughness: 0.92,
    metalness: 0.0,
    transparent: true,
    opacity: 0.9,
  }),
  metal: new THREE.MeshStandardMaterial({ color: 0x4b5563, roughness: 0.32, metalness: 0.9 }),
  darkMetal: new THREE.MeshStandardMaterial({ color: 0x1d232b, roughness: 0.48, metalness: 0.65 }),
  black: new THREE.MeshStandardMaterial({ color: 0x0d1116, roughness: 0.7, metalness: 0.2 }),
  rubber: new THREE.MeshStandardMaterial({ color: 0x14181d, roughness: 0.9, metalness: 0.0 }),
  brass: new THREE.MeshStandardMaterial({ color: 0xb07a2c, roughness: 0.35, metalness: 0.9 }),
  bubble: new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.55, depthWrite: false }),

  // Enamel decal — crisp badge material for logo markings on glass
  enamelDecal: new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.45,
    metalness: 0.05,
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
  }),
  // Machine metal — brushed stainless for lab equipment housings
  machineMetal: new THREE.MeshStandardMaterial({
    color: 0x374151,
    roughness: 0.35,
    metalness: 0.9,
  }),
  machineTrim: new THREE.MeshStandardMaterial({
    color: 0x9ca3af,
    roughness: 0.2,
    metalness: 0.9,
  }),

  /* Branded glass types with manufacturer-specific tints — thin borosilicate walls */
  kimbleGlass: new THREE.MeshPhysicalMaterial({
    color: 0xf0f8ff,
    metalness: 0,
    roughness: 0.045,
    transmission: 0.95,
    thickness: 0.03,
    ior: 1.47,
    transparent: true,
    opacity: 1,
    clearcoat: 1,
    clearcoatRoughness: 0.04,
    envMapIntensity: 1.4,
    side: THREE.DoubleSide,
    depthWrite: false,
  }),
  schottGlass: new THREE.MeshPhysicalMaterial({
    color: 0xe8f0f8,
    metalness: 0,
    roughness: 0.04,
    transmission: 0.95,
    thickness: 0.03,
    ior: 1.473,
    transparent: true,
    opacity: 1,
    clearcoat: 1,
    clearcoatRoughness: 0.03,
    envMapIntensity: 1.4,
    side: THREE.DoubleSide,
    depthWrite: false,
  }),
  corningGlass: new THREE.MeshPhysicalMaterial({
    color: 0xf5f5f0,
    metalness: 0,
    roughness: 0.04,
    transmission: 0.95,
    thickness: 0.03,
    ior: 1.49,
    transparent: true,
    opacity: 1,
    clearcoat: 1,
    clearcoatRoughness: 0.04,
    envMapIntensity: 1.4,
    side: THREE.DoubleSide,
    depthWrite: false,
  }),
  pyrexGlass: new THREE.MeshPhysicalMaterial({
    color: 0xfaebd0,
    metalness: 0,
    roughness: 0.05,
    transmission: 0.95,
    thickness: 0.03,
    ior: 1.49,
    transparent: true,
    opacity: 1,
    clearcoat: 1,
    clearcoatRoughness: 0.05,
    envMapIntensity: 1.4,
    side: THREE.DoubleSide,
    depthWrite: false,
  }),
};

const JOINTS = { 'NS 29/32': JOINT.NS2932, 'NS 14/23': JOINT.NS1423 };

/* ------------------------------------------------------------------ */
/*  Geometry helpers                                                   */
/* ------------------------------------------------------------------ */

function lathe(profile, mat, segments = 44) {
  const pts = profile.map(([x, y]) => new THREE.Vector2(Math.max(0.0006, x), y));
  const mesh = new THREE.Mesh(new THREE.LatheGeometry(pts, segments), mat);
  return mesh;
}

function tubeBetween(p1, p2, radius, mat, radial = 20) {
  const dir = new THREE.Vector3().subVectors(p2, p1);
  const len = dir.length();
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, len, radial, 1, false), mat);
  mesh.position.copy(p1).add(p2).multiplyScalar(0.5);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  return mesh;
}

function box(w, h, d, mat, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  m.position.set(x, y, z);
  return m;
}

function makePort(id, type, size, x, y, z, dx, dy, dz) {
  return {
    id,
    type,
    size,
    localPos: new THREE.Vector3(x, y, z),
    localDir: new THREE.Vector3(dx, dy, dz).normalize(),
  };
}

/** Frosted ground-glass collar + lip ring at the given port. */
function addCollar(group, p) {
  const joint = JOINTS[p.size];
  const h = p.size === 'NS 29/32' ? 0.075 : 0.062;
  const rPort = p.type === 'socket' ? joint.radius * 1.04 : joint.cone;
  const rBack = joint.radius;
  const geo = new THREE.CylinderGeometry(rPort, rBack, h, 28, 1, true);
  const collar = new THREE.Mesh(geo, MATERIALS.frost);
  const dir = p.localDir.clone();
  collar.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
  collar.position.copy(p.localPos).addScaledVector(dir, -h / 2);
  group.add(collar);

  const lip = new THREE.Mesh(new THREE.TorusGeometry(rPort * 1.03, 0.0065, 8, 28), MATERIALS.frost);
  lip.position.copy(p.localPos);
  lip.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), dir);
  group.add(lip);
}

function makeLiquidMesh(group) {
  const mat = new THREE.MeshPhysicalMaterial({
    color: 0x9fd8ff,
    transparent: true,
    opacity: 0.35,
    roughness: 0.12,
    metalness: 0,
    clearcoat: 0.6,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const mesh = new THREE.Mesh(new THREE.BufferGeometry(), mat);
  mesh.renderOrder = 1;
  mesh.visible = false;
  group.add(mesh);
  return mesh;
}

function makeBubbles(group, region, count = 12) {
  const bgroup = new THREE.Group();
  const geo = new THREE.SphereGeometry(1, 8, 6);
  const spheres = [];
  for (let i = 0; i < count; i++) {
    const m = new THREE.Mesh(geo, MATERIALS.bubble);
    m.userData.seed = Math.random();
    m.userData.phase = Math.random();
    m.userData.speed = 0.35 + Math.random() * 0.45;
    m.userData.r = 0.012 + Math.random() * 0.012;
    m.userData.ox = (Math.random() - 0.5) * 2;
    m.userData.oz = (Math.random() - 0.5) * 2;
    m.visible = false;
    m.scale.setScalar(0.01);
    m.raycast = () => {}; // decorative bubbles must never intercept bench clicks
    bgroup.add(m);
    spheres.push(m);
  }
  group.add(bgroup);
  return { group: bgroup, region, spheres };
}

/* ------------------------------------------------------------------ */
/*  Brand logo application                                            */
/* ------------------------------------------------------------------ */

const DECAL_LIFT = 0.002; // clearance above the glass; the body is faceted, so 0 would clip
const LOGO_ASPECT = 200 / 80; // width / height of the SVGs in textures/logos
const BADGE_ASPECT = 200 / 50; // same for the borosilicate and temperature badges
const TEXT_ASPECT = 4;

/** Glass radius at height y, interpolated along a lathe profile of [radius, y] points. */
function radiusAt(profile, y) {
  for (let i = 1; i < profile.length; i++) {
    const [r0, y0] = profile[i - 1];
    const [r1, y1] = profile[i];
    if (y <= y1) return y1 === y0 ? r1 : r0 + (r1 - r0) * Math.max(0, (y - y0) / (y1 - y0));
  }
  return profile[profile.length - 1][0];
}

/** Wrap a texture onto the front (+Z) of a glass body.
 *  The decal is a flat width x height patch bent around the glass, so its
 *  proportions are kept and it follows the slope of cones and spheres.
 *  opts: { width, y, name } plus one of
 *    profile - lathe profile of the body, axis along Y
 *    radius  - constant tube radius, axis along Y, or along X with axis: 'x'
 */
function wrapDecal(group, texture, aspect, opts) {
  const { width, y: centerY, profile, radius, axis, name } = opts;
  const height = width / aspect;
  const geo = new THREE.PlaneGeometry(width, height, 24, 12);
  const pos = geo.attributes.position;
  const midRadius = radius ?? radiusAt(profile, centerY);
  for (let i = 0; i < pos.count; i++) {
    const u = pos.getX(i);
    const v = pos.getY(i);
    if (axis === 'x') {
      const a = (centerY + v) / radius;
      const r = radius + DECAL_LIFT;
      pos.setXYZ(i, u, Math.sin(a) * r, Math.cos(a) * r);
    } else {
      const a = u / midRadius;
      const r = (radius ?? radiusAt(profile, centerY + v)) + DECAL_LIFT;
      pos.setXYZ(i, Math.sin(a) * r, centerY + v, Math.cos(a) * r);
    }
  }
  geo.computeVertexNormals();

  const mat = new THREE.MeshStandardMaterial({
    // Shared, not cloned: a clone made before the image loads is marked for
    // upload with no data behind it.
    map: texture,
    color: 0x8c8c8c, // the bench lights are strong enough to wash out the ink at full white
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    roughness: 1,
    metalness: 0,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1,
  });
  mat.name = `wrap-${name}`;

  const mesh = new THREE.Mesh(geo, mat);
  mesh.renderOrder = 2;
  group.add(mesh);
  return mesh;
}

/** Apply a brand logo as a wrapped decal. */
function applyBrandLogo(group, brand, opts) {
  const logo = getBrandLogo(brand);
  if (logo) wrapDecal(group, logo, LOGO_ASPECT, { ...opts, name: `enamel-${brand}` });
}

/** Apply a badge (borosilicate, temperature) as a wrapped decal. */
function applyBadge(group, badgeName, opts) {
  const badge = getBadge(badgeName);
  if (badge) wrapDecal(group, badge, BADGE_ASPECT, { ...opts, name: `badge-${badgeName}` });
}

const textTextures = new Map();
function textTexture(text) {
  if (textTextures.has(text)) return textTextures.get(text);
  const c = document.createElement('canvas');
  c.height = 128;
  c.width = c.height * TEXT_ASPECT;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#1f2937';
  ctx.font = 'bold 104px Consolas, "Courier New", monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, c.width / 2, c.height / 2, c.width - 16);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  tex.name = `text-${text}`;
  textTextures.set(text, tex);
  return tex;
}

/** Apply a volume marking such as "250 mL" as a wrapped decal. */
function applyTextDecal(group, text, opts) {
  wrapDecal(group, textTexture(text), TEXT_ASPECT, { ...opts, name: `text-${text}` });
}

/* ------------------------------------------------------------------ */
/*  Builders                                                          */
/* ------------------------------------------------------------------ */

function brandMaterial(brand) {
  // brand is a string like 'Kimble', 'Schott', 'Corning', 'Pyrex', 'Simax', 'Sigma', or null/undefined
  switch (brand) {
    case 'Kimble': return MATERIALS.kimbleGlass;
    case 'Schott': return MATERIALS.schottGlass;
    case 'Corning': return MATERIALS.corningGlass;
    case 'Pyrex': return MATERIALS.pyrexGlass;
    case 'Simax': return MATERIALS.schottGlass;  // Simax uses similar glass to Schott
    case 'Sigma': return MATERIALS.kimbleGlass;  // Sigma reagents use Kimble-style glass
    default: return MATERIALS.glass;
  }
}

function buildRbFlask(def) {
  const s = def.scale || 1;
  const group = new THREE.Group();
  const profile = [
    [0.001, 0], [0.07, 0.005], [0.13, 0.03], [0.185, 0.09], [0.21, 0.17],
    [0.21, 0.25], [0.185, 0.33], [0.13, 0.40], [0.075, 0.45], [0.068, 0.54],
  ].map(([x, y]) => [x * s, y * s]);
  group.add(lathe(profile, brandMaterial(def.brand)));
  const top = makePort('socket', 'socket', 'NS 29/32', 0, 0.615 * s, 0, 0, 1, 0);
  addCollar(group, top);
  const liquid = makeLiquidMesh(group);
  const bubbles = makeBubbles(group, { y0: 0.07 * s, y1: 0.35 * s, radius: 0.145 * s, centerY: 0.21 * s });
  // Front markings, top to bottom
  applyBrandLogo(group, def.brand, { profile, y: 0.3 * s, width: 0.2 * s });
  applyTextDecal(group, `${def.capacity} mL`, { profile, y: 0.225 * s, width: 0.17 * s });
  applyBadge(group, 'borosilicate', { profile, y: 0.17 * s, width: 0.18 * s });
  applyBadge(group, 'temperature', { profile, y: 0.12 * s, width: 0.18 * s });
  return {
    group,
    ports: [top],
    liquid,
    liquidSpec: { type: 'sphere', radius: 0.2 * s, centerY: 0.21 * s, y0: 0.012 * s, maxY: 0.41 * s },
    bubbles,
  };
}

function buildErlenmeyer(def) {
  const s = def.scale || 1;
  const group = new THREE.Group();
  const profile = [
    [0.001, 0], [0.155, 0.005], [0.205, 0.025], [0.19, 0.085], [0.14, 0.25],
    [0.09, 0.42], [0.072, 0.48], [0.068, 0.54],
  ].map(([x, y]) => [x * s, y * s]);
  group.add(lathe(profile, brandMaterial(def.brand)));
  const top = makePort('socket', 'socket', 'NS 29/32', 0, 0.615 * s, 0, 0, 1, 0);
  addCollar(group, top);
  const liquid = makeLiquidMesh(group);
  const bubbles = makeBubbles(group, { y0: 0.06 * s, y1: 0.32 * s, radius: 0.1 * s, centerY: 0.16 * s });
  // Front markings, top to bottom
  applyBrandLogo(group, def.brand, { profile, y: 0.24 * s, width: 0.16 * s });
  applyTextDecal(group, `${def.capacity} mL`, { profile, y: 0.18 * s, width: 0.16 * s });
  applyBadge(group, 'borosilicate', { profile, y: 0.13 * s, width: 0.17 * s });
  applyBadge(group, 'temperature', { profile, y: 0.08 * s, width: 0.17 * s });
  return {
    group,
    ports: [top],
    liquid,
    liquidSpec: { type: 'frustum', y0: 0.02 * s, y1: 0.46 * s, r0: 0.185 * s, r1: 0.08 * s },
    bubbles,
  };
}

function buildReceivingFlask(def = {}) {
  const w = def.scale || 1;
  const group = new THREE.Group();
  const profile = [
    [0.001, 0], [0.1, 0.004], [0.15, 0.02], [0.13, 0.08], [0.085, 0.22],
    [0.058, 0.30], [0.055, 0.325],
  ].map(([x, y]) => [x * w, y]);
  group.add(lathe(profile, brandMaterial(def.brand)));
  const top = makePort('socket', 'socket', 'NS 14/23', 0, 0.385, 0, 0, 1, 0);
  addCollar(group, top);
  const liquid = makeLiquidMesh(group);
  const bubbles = makeBubbles(group, { y0: 0.04, y1: 0.24, radius: 0.08 * w, centerY: 0.12 }, 8);
  // Front markings, top to bottom
  applyBrandLogo(group, def.brand, { profile, y: 0.18, width: 0.12 * w });
  applyTextDecal(group, `${def.capacity} mL`, { profile, y: 0.13, width: 0.12 * w });
  applyBadge(group, 'borosilicate', { profile, y: 0.08, width: 0.14 * w });
  return {
    group,
    ports: [top],
    liquid,
    liquidSpec: { type: 'frustum', y0: 0.02, y1: 0.31, r0: 0.135 * w, r1: 0.056 * w },
    bubbles,
  };
}

function buildBeaker(def = {}) {
  const group = new THREE.Group();
  const profile = [[0.001, 0], [0.16, 0], [0.17, 0.012], [0.175, 0.42]];
  group.add(lathe(profile, brandMaterial(def.brand)));
  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.175, 0.008, 8, 40), brandMaterial('Corning'));
  rim.rotation.x = Math.PI / 2;
  rim.position.y = 0.42;
  group.add(rim);
  // Graduation ticks — wrapped rings on the beaker wall, flush with the glass
  for (let i = 0; i < 5; i++) {
    const y = 0.1 + i * 0.06;
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.173, 0.002, 8, 36), MATERIALS.frost);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = y;
    ring.renderOrder = 2;
    ring.polygonOffset = true;
    ring.polygonOffsetFactor = -1;
    ring.polygonOffsetUnits = -1;
    group.add(ring);
  }
  const liquid = makeLiquidMesh(group);
  // Front markings, placed in the gaps between the graduation rings
  applyTextDecal(group, `${def.capacity} mL`, { profile, y: 0.31, width: 0.17 });
  applyBrandLogo(group, def.brand, { profile, y: 0.25, width: 0.13 });
  applyBadge(group, 'borosilicate', { profile, y: 0.13, width: 0.17 });
  applyBadge(group, 'temperature', { profile, y: 0.07, width: 0.17 });
  return {
    group,
    ports: [],
    liquid,
    liquidSpec: { type: 'cylinder', y0: 0.015, y1: 0.385, r: 0.158 },
    bubbles: null,
  };
}

function buildStillHead() {
  const group = new THREE.Group();
  // bottom NS 29/32 cone (port at y = 0.03)
  const bottom = makePort('cone-bottom', 'cone', 'NS 29/32', 0, 0.03, 0, 0, -1, 0);
  addCollar(group, bottom);
  group.add(tubeBetween(new THREE.Vector3(0, 0.085, 0), new THREE.Vector3(0, 0.34, 0), 0.052, brandMaterial('Schott')));
  // top NS 14/23 socket
  const top = makePort('socket-top', 'socket', 'NS 14/23', 0, 0.395, 0, 0, 1, 0);
  addCollar(group, top);
  // side arm
  group.add(tubeBetween(new THREE.Vector3(0.04, 0.2, 0), new THREE.Vector3(0.215, 0.115, 0), 0.042, brandMaterial('Schott')));
  const sideDir = new THREE.Vector3(0.86, -0.51, 0);
  const side = makePort('cone-side', 'cone', 'NS 14/23', 0.275, 0.078, 0, sideDir.x, sideDir.y, sideDir.z);
  addCollar(group, side);
  // Front markings, top to bottom
  applyBrandLogo(group, 'Schott', { radius: 0.052, y: 0.27, width: 0.09 });
  applyBadge(group, 'borosilicate', { radius: 0.052, y: 0.13, width: 0.09 });
  return { group, ports: [bottom, top, side], liquid: null, liquidSpec: null, bubbles: null };
}

function buildCondenser() {
  const group = new THREE.Group();
  // inlet socket NS 14/23 on the left, pointing -X
  const inlet = makePort('socket-in', 'socket', 'NS 14/23', -0.28, 0, 0, -1, 0, 0);
  addCollar(group, inlet);
  // inner tube
  group.add(tubeBetween(new THREE.Vector3(-0.24, 0, 0), new THREE.Vector3(0.24, 0, 0), 0.03, brandMaterial('Schott')));
  // cooling jacket
  group.add(tubeBetween(new THREE.Vector3(-0.19, 0, 0), new THREE.Vector3(0.19, 0, 0), 0.086, brandMaterial('Schott'), 28));
  for (const x of [-0.19, 0.19]) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.086, 0.011, 8, 28), MATERIALS.frost);
    ring.rotation.y = Math.PI / 2;
    ring.position.x = x;
    group.add(ring);
  }
  // hose barbs
  group.add(tubeBetween(new THREE.Vector3(-0.12, 0.075, 0), new THREE.Vector3(-0.12, 0.135, 0), 0.018, MATERIALS.frost, 12));
  group.add(tubeBetween(new THREE.Vector3(0.1, -0.075, 0), new THREE.Vector3(0.1, -0.135, 0), 0.018, MATERIALS.frost, 12));
  // downturned delivery tip
  group.add(tubeBetween(new THREE.Vector3(0.225, 0, 0), new THREE.Vector3(0.28, -0.1, 0), 0.031, brandMaterial('Schott')));
  group.add(tubeBetween(new THREE.Vector3(0.28, -0.1, 0), new THREE.Vector3(0.28, -0.13, 0), 0.031, brandMaterial('Schott')));
  const outlet = makePort('cone-out', 'cone', 'NS 14/23', 0.28, -0.16, 0, 0, -1, 0);
  addCollar(group, outlet);
  // Front markings, running along the horizontal jacket
  applyBrandLogo(group, 'Schott', { radius: 0.086, axis: 'x', y: 0.025, width: 0.16 });
  applyBadge(group, 'borosilicate', { radius: 0.086, axis: 'x', y: -0.035, width: 0.16 });
  return { group, ports: [inlet, outlet], liquid: null, liquidSpec: null, bubbles: null };
}

function buildColumn() {
  const group = new THREE.Group();
  const bottom = makePort('cone-bottom', 'cone', 'NS 29/32', 0, 0.03, 0, 0, -1, 0);
  addCollar(group, bottom);
  group.add(tubeBetween(new THREE.Vector3(0, 0.085, 0), new THREE.Vector3(0, 0.335, 0), 0.064, brandMaterial('Schott')));
  const top = makePort('socket-top', 'socket', 'NS 29/32', 0, 0.37, 0, 0, 1, 0);
  addCollar(group, top);
  // Vigreux spikes
  const spikeGeo = new THREE.ConeGeometry(0.03, 0.075, 10);
  for (let i = 0; i < 5; i++) {
    const y = 0.12 + i * 0.04;
    const left = new THREE.Mesh(spikeGeo, MATERIALS.frost);
    left.position.set(-0.035, y, 0);
    left.rotation.z = -Math.PI / 2;
    group.add(left);
    const right = new THREE.Mesh(spikeGeo, MATERIALS.frost);
    right.position.set(0.035, y + 0.02, 0);
    right.rotation.z = Math.PI / 2;
    group.add(right);
  }
  // Front markings, top to bottom
  applyBrandLogo(group, 'Schott', { radius: 0.064, y: 0.27, width: 0.11 });
  applyBadge(group, 'borosilicate', { radius: 0.064, y: 0.13, width: 0.11 });
  return { group, ports: [bottom, top], liquid: null, liquidSpec: null, bubbles: null };
}

function buildStopper() {
  const group = new THREE.Group();
  const cone = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.078, 0.095, 28), MATERIALS.frost);
  cone.position.y = 0.05;
  group.add(cone);
  const knob = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.065, 0.04, 20), MATERIALS.frost);
  knob.position.y = 0.11;
  group.add(knob);
  const top = new THREE.Mesh(new THREE.SphereGeometry(0.035, 16, 12), MATERIALS.frost);
  top.position.y = 0.14;
  group.add(top);
  const p = makePort('cone', 'cone', 'NS 29/32', 0, 0.0, 0, 0, -1, 0);
  return { group, ports: [p], liquid: null, liquidSpec: null, bubbles: null };
}

function buildMantle() {
  const group = new THREE.Group();
  const base = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.32, 0.125, 36), MATERIALS.darkMetal);
  base.position.y = 0.0625;
  group.add(base);
  const top = new THREE.Mesh(new THREE.TorusGeometry(0.235, 0.03, 12, 36), MATERIALS.metal);
  top.rotation.x = Math.PI / 2;
  top.position.y = 0.135;
  group.add(top);
  const glowMat = new THREE.MeshStandardMaterial({
    color: 0x2a1608,
    emissive: 0xf59e0b,
    emissiveIntensity: 0.05,
    roughness: 0.6,
    metalness: 0.2,
  });
  const glow = new THREE.Mesh(new THREE.CylinderGeometry(0.225, 0.225, 0.02, 36), glowMat);
  glow.position.y = 0.133;
  group.add(glow);
  // control box on the front
  const panel = box(0.2, 0.075, 0.05, MATERIALS.black, 0, 0.06, 0.315);
  group.add(panel);
  const knob = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.03, 0.035, 20), MATERIALS.brass);
  knob.rotation.x = Math.PI / 2;
  knob.position.set(-0.055, 0.06, 0.35);
  group.add(knob);
  const ledMat = new THREE.MeshStandardMaterial({ color: 0x331a00, emissive: 0xf59e0b, emissiveIntensity: 0.0 });
  const led = new THREE.Mesh(new THREE.SphereGeometry(0.014, 12, 10), ledMat);
  led.position.set(0.06, 0.06, 0.345);
  group.add(led);
  // Machine badge on the front panel, between the knob and the LED
  const badgeTex = getBadge('mantle');
  if (badgeTex) {
    const badgeMat = new THREE.MeshStandardMaterial({
      map: badgeTex,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const badgeMesh = new THREE.Mesh(new THREE.PlaneGeometry(0.07, 0.042), badgeMat);
    badgeMesh.position.set(0.01, 0.06, 0.342);
    group.add(badgeMesh);
  }
  // feet
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
    group.add(box(0.05, 0.02, 0.05, MATERIALS.rubber, Math.cos(a) * 0.25, 0.0, Math.sin(a) * 0.25));
  }
  return { group, ports: [], liquid: null, liquidSpec: null, bubbles: null, glowMat, ledMat };
}

function buildBurette() {
  const group = new THREE.Group();
  group.add(box(0.3, 0.028, 0.22, MATERIALS.darkMetal, 0, 0.014, 0));
  group.add(box(0.28, 0.006, 0.2, MATERIALS.rubber, 0, 0.001, 0));
  // rod
  group.add(tubeBetween(new THREE.Vector3(-0.105, 0.028, -0.04), new THREE.Vector3(-0.105, 1.08, -0.04), 0.013, MATERIALS.metal, 14));
  // clamp arm
  group.add(tubeBetween(new THREE.Vector3(-0.105, 0.72, -0.04), new THREE.Vector3(0.0, 0.72, 0.0), 0.011, MATERIALS.metal, 12));
  const clamp = new THREE.Mesh(new THREE.TorusGeometry(0.045, 0.011, 8, 20), MATERIALS.metal);
  clamp.position.set(0, 0.72, 0);
  clamp.rotation.x = Math.PI / 2;
  group.add(clamp);
  // tube
  group.add(tubeBetween(new THREE.Vector3(0, 0.3, 0), new THREE.Vector3(0, 1.02, 0), 0.03, brandMaterial('Kimble'), 20));
  // funnel top
  const funnel = lathe([[0.028, 1.02], [0.035, 1.04], [0.055, 1.09]], brandMaterial('Kimble'));
  group.add(funnel);
  // graduations — wrapped rings flush with the burette tube
  for (let i = 0; i <= 10; i++) {
    const y = 0.34 + i * 0.065;
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.033, 0.0035, 6, 20), MATERIALS.frost);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = y;
    ring.renderOrder = 2;
    ring.polygonOffset = true;
    ring.polygonOffsetFactor = -1;
    ring.polygonOffsetUnits = -1;
    group.add(ring);
  }
  // stopcock
  const valve = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.075, 16), brandMaterial('Kimble'));
  valve.position.y = 0.285;
  group.add(valve);
  const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.17, 12), MATERIALS.frost);
  handle.rotation.x = Math.PI / 2;
  handle.position.set(0, 0.285, 0.0);
  group.add(handle);
  const grip = box(0.03, 0.05, 0.1, MATERIALS.frost, 0, 0.285, 0.085);
  group.add(grip);
  // tip
  group.add(tubeBetween(new THREE.Vector3(0, 0.25, 0), new THREE.Vector3(0, 0.19, 0), 0.014, brandMaterial('Kimble'), 12));
  // liquid column
  const liqMat = new THREE.MeshPhysicalMaterial({
    color: 0x9fd8ff, transparent: true, opacity: 0.45, roughness: 0.1, depthWrite: false,
  });
  const liq = new THREE.Mesh(new THREE.CylinderGeometry(0.021, 0.021, 1, 14), liqMat);
  liq.visible = false;
  liq.position.y = 0.3;
  group.add(liq);
  // Front markings, placed in the gaps between the graduation rings
  applyBrandLogo(group, 'Kimble', { radius: 0.03, y: 0.8925, width: 0.055 });
  applyTextDecal(group, '50 mL', { radius: 0.03, y: 0.8275, width: 0.055 });
  applyBadge(group, 'borosilicate', { radius: 0.03, y: 0.6325, width: 0.055 });
  applyBadge(group, 'temperature', { radius: 0.03, y: 0.5675, width: 0.055 });
  return { group, ports: [], liquid: null, liquidSpec: null, bubbles: null, buretteLiquid: liq };
}

function buildRetortStand() {
  const group = new THREE.Group();
  group.add(box(0.52, 0.04, 0.34, MATERIALS.darkMetal, 0, 0.02, 0));
  group.add(tubeBetween(new THREE.Vector3(-0.18, 0.04, -0.06), new THREE.Vector3(-0.18, 1.32, -0.06), 0.02, MATERIALS.metal, 16));
  for (const [y, len] of [[0.62, 0.34], [0.96, 0.28]]) {
    group.add(tubeBetween(new THREE.Vector3(-0.18, y, -0.06), new THREE.Vector3(-0.18 + len, y, -0.06), 0.012, MATERIALS.metal, 10));
    const boss = box(0.06, 0.07, 0.06, MATERIALS.black, -0.18, y, -0.06);
    group.add(boss);
    const jaw = new THREE.Mesh(new THREE.TorusGeometry(0.055, 0.014, 8, 18, Math.PI * 1.45), MATERIALS.metal);
    jaw.position.set(-0.18 + len + 0.03, y, -0.06);
    jaw.rotation.x = Math.PI / 2;
    jaw.rotation.z = Math.PI * 0.25;
    group.add(jaw);
  }
  // Machine badge lying flat on the base
  const badgeTex = getBadge('station');
  if (badgeTex) {
    const badgeMat = new THREE.MeshStandardMaterial({
      map: badgeTex,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const badgeMesh = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.096), badgeMat);
    badgeMesh.position.set(0.14, 0.042, 0.09);
    badgeMesh.rotation.x = -Math.PI / 2;
    group.add(badgeMesh);
  }
  return { group, ports: [], liquid: null, liquidSpec: null, bubbles: null };
}

function buildLabJack() {
  // Platform top sits at y = 0.46: exactly where a receiving flask hangs when a
  // Vigreux column lifts the still head above a boiling flask seated in the mantle.
  const top = 0.46;
  const mid = top / 2;
  const group = new THREE.Group();
  group.add(box(0.36, 0.025, 0.3, MATERIALS.darkMetal, 0, 0.0125, 0));
  group.add(box(0.36, 0.025, 0.3, MATERIALS.metal, 0, top - 0.0125, 0));
  group.add(box(0.34, 0.006, 0.28, MATERIALS.rubber, 0, top - 0.003, 0));
  // scissor bars
  for (const z of [-0.1, 0.1]) {
    const a = box(0.52, 0.014, 0.018, MATERIALS.metal, 0, mid, z);
    a.rotation.z = 0.9;
    group.add(a);
    const b = box(0.52, 0.014, 0.018, MATERIALS.metal, 0, mid, z);
    b.rotation.z = -0.9;
    group.add(b);
  }
  const screw = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.28, 12), MATERIALS.brass);
  screw.rotation.x = Math.PI / 2;
  screw.position.set(0, mid, 0.02);
  group.add(screw);
  const knob = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.03, 20), MATERIALS.black);
  knob.rotation.x = Math.PI / 2;
  knob.position.set(0, mid, 0.19);
  group.add(knob);
  // Machine badge on the front
  const badgeTex = getBadge('jack');
  if (badgeTex) {
    const badgeMat = new THREE.MeshStandardMaterial({
      map: badgeTex,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const badgeMesh = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 0.12), badgeMat);
    badgeMesh.position.set(0, 0.34, 0.165);
    group.add(badgeMesh);
  }
  return { group, ports: [], liquid: null, liquidSpec: null, bubbles: null };
}

/* ------------------------------------------------------------------ */
/*  Public API                                                         */
/* ------------------------------------------------------------------ */

export function createGlassware(def) {
  switch (def.model) {
    case 'rbFlask': return buildRbFlask(def);
    case 'erlenmeyer': return buildErlenmeyer(def);
    case 'receivingFlask': return buildReceivingFlask(def);
    case 'beaker': return buildBeaker(def);
    case 'stillHead': return buildStillHead(def);
    case 'condenser': return buildCondenser(def);
    case 'column': return buildColumn(def);
    case 'stopper': return buildStopper(def);
    case 'mantle': return buildMantle(def);
    case 'burette': return buildBurette(def);
    case 'retortStand': return buildRetortStand(def);
    case 'labJack': return buildLabJack(def);
    default: return buildBeaker(def);
  }
}

/** Rebuild the liquid mesh when volume or colour changes. */
export function updateLiquidVisual(node) {
  const spec = node.liquidSpec;
  const mesh = node.liquid;
  if (!spec || !mesh || !node.contents) return;
  const c = node.contents;
  const analysis = analyzeContents(c);
  const key = `${Math.round(c.volume * 2)}|${analysis.color}|${c.indicator ? 1 : 0}|${Math.round((c.temp || 0) / 5)}`;
  if (node._liquidKey === key) return;
  node._liquidKey = key;

  const f = Math.min(1, Math.max(0, c.volume / (node.capacity || 250)));
  if (c.volume <= 0.3 || f <= 0.002) {
    mesh.visible = false;
    return;
  }
  mesh.visible = true;

  let geo;
  if (spec.type === 'sphere') {
    const level = spec.y0 + f * (spec.maxY - spec.y0);
    const pts = [new THREE.Vector2(0.0008, spec.y0)];
    const steps = 16;
    for (let i = 0; i <= steps; i++) {
      const y = spec.y0 + ((level - spec.y0) * i) / steps;
      const dy = y - spec.centerY;
      const x = Math.sqrt(Math.max(0.0004, spec.radius * spec.radius - dy * dy)) * 0.95;
      pts.push(new THREE.Vector2(x, y));
    }
    geo = new THREE.LatheGeometry(pts, 36);
  } else if (spec.type === 'frustum') {
    const h = (spec.y1 - spec.y0) * f;
    const rTop = spec.r0 + (spec.r1 - spec.r0) * f;
    geo = new THREE.CylinderGeometry(rTop * 0.97, spec.r0 * 0.97, h, 32, 1, false);
    geo.translate(0, spec.y0 + h / 2, 0);
  } else {
    const h = (spec.y1 - spec.y0) * f;
    geo = new THREE.CylinderGeometry(spec.r * 0.98, spec.r * 0.98, h, 32, 1, false);
    geo.translate(0, spec.y0 + h / 2, 0);
  }
  mesh.geometry.dispose();
  mesh.geometry = geo;

  const mat = mesh.material;
  mat.color.set(analysis.color);
  const isCopper = c.cuso4 > 1e-6;
  const isPink = c.indicator && analysis.pH > 8.2;
  mat.opacity = isCopper ? 0.86 : isPink ? 0.72 : 0.32;
  mat.roughness = isCopper ? 0.18 : 0.08;
}