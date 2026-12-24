/**
 * The room: shell, furniture, door and floor markings. Bench tops, colliders and
 * placement bounds are what saves and first-person mode rely on, so those keep
 * their coordinates (tops at y = 0).
 */
import * as THREE from 'three';
import { boxMesh, buildReagentShape, makeCanvasTexture, MAT, sharedBoxGeo } from './labVisuals.js';
import { buildInto } from './modelKit.js';
import { buildSign } from './sign.js';

export const FLOOR_Y = -0.92;
export const CEIL_Y = 3.5; // clears a full-size fractionating setup on the bench
const WALL_H = CEIL_Y - FLOOR_Y;
const WALL_Y = FLOOR_Y + WALL_H / 2;
const FONT = 'Inter, sans-serif';

/* ------------------------------------------------------------------ */
/*  Textures                                                           */
/* ------------------------------------------------------------------ */

function speckle(ctx, w, h, n, light, dark, size = 2) {
  for (let i = 0; i < n; i++) {
    ctx.fillStyle = `rgba(${Math.random() > 0.5 ? light : dark},${Math.random() * 0.16})`;
    ctx.fillRect(Math.random() * w, Math.random() * h, 0.6 + Math.random() * size, 0.6 + Math.random() * size);
  }
}

/** Black epoxy resin, the usual chemical-proof worktop. */
const epoxyTexture = () => makeCanvasTexture('epoxy', 1024, 512, (ctx, w, h) => {
  ctx.fillStyle = '#20262d';
  ctx.fillRect(0, 0, w, h);
  speckle(ctx, w, h, 9000, '190,210,230', '0,0,0', 1.6);
}, { anisotropy: 8 });

/** Oiled beech strips for the packaging desk. */
const beechTexture = () => makeCanvasTexture('beech', 1024, 1024, (ctx, w, h) => {
  const rows = 16;
  for (let i = 0; i < rows; i++) {
    let x = -Math.random() * 300;
    while (x < w) {
      const len = 260 + Math.random() * 320;
      const l = 47 + Math.random() * 11;
      ctx.fillStyle = `hsl(${27 + Math.random() * 6} 42% ${l}%)`;
      ctx.fillRect(x, (i * h) / rows, len, h / rows);
      for (let k = 0; k < 14; k++) {
        ctx.fillStyle = `rgba(70,38,14,${0.03 + Math.random() * 0.07})`;
        ctx.fillRect(x, (i * h) / rows + Math.random() * (h / rows), len, 0.6 + Math.random() * 1.6);
      }
      ctx.fillStyle = 'rgba(50,26,8,0.4)';
      ctx.fillRect(x + len - 1.5, (i * h) / rows, 1.5, h / rows);
      x += len;
    }
    ctx.fillStyle = 'rgba(50,26,8,0.32)';
    ctx.fillRect(0, (i * h) / rows, w, 1.5);
  }
}, { anisotropy: 8 });

/** One 0.6 m vinyl tile with its joint, repeated over the floor. */
const floorTexture = () => makeCanvasTexture('vinyl-floor', 512, 512, (ctx, w, h) => {
  ctx.fillStyle = '#59656f';
  ctx.fillRect(0, 0, w, h);
  speckle(ctx, w, h, 5200, '225,235,245', '20,28,36', 3.4);
  ctx.strokeStyle = 'rgba(16,24,32,0.6)';
  ctx.lineWidth = 3;
  ctx.strokeRect(0, 0, w, h);
}, { anisotropy: 8, wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping });

const ceilingTexture = () => makeCanvasTexture('ceiling-tile', 256, 256, (ctx, w, h) => {
  ctx.fillStyle = '#5d6972';
  ctx.fillRect(0, 0, w, h);
  speckle(ctx, w, h, 1800, '210,220,230', '10,16,22', 2.4);
  ctx.strokeStyle = '#8b98a2';
  ctx.lineWidth = 9;
  ctx.strokeRect(0, 0, w, h);
}, { wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping });

/** Painted floor marking: corner brackets, a name and what happens there. */
function floorMarking(text, sub, colour, w, d) {
  const pxW = 768;
  const pxH = Math.round((pxW * d) / w);
  const tex = makeCanvasTexture(`floor:${text}`, pxW, pxH, (ctx) => {
    ctx.strokeStyle = ctx.fillStyle = colour;
    ctx.lineWidth = 14;
    const [m, a] = [14, Math.min(pxW, pxH) * 0.26];
    for (const [x, y, sx, sy] of [[m, m, 1, 1], [pxW - m, m, -1, 1], [m, pxH - m, 1, -1], [pxW - m, pxH - m, -1, -1]]) {
      ctx.beginPath();
      ctx.moveTo(x + sx * a, y);
      ctx.lineTo(x, y);
      ctx.lineTo(x, y + sy * a);
      ctx.stroke();
    }
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = `800 92px ${FONT}`;
    ctx.letterSpacing = '3px';
    ctx.fillText(text, pxW / 2, pxH / 2 - 24, pxW * 0.8);
    ctx.font = `600 38px ${FONT}`;
    ctx.letterSpacing = '0px';
    ctx.fillText(sub, pxW / 2, pxH / 2 + 50, pxW * 0.8);
    // worn paint
    ctx.globalCompositeOperation = 'destination-out';
    for (let i = 0; i < 700; i++) {
      ctx.fillStyle = `rgba(0,0,0,${Math.random() * 0.4})`;
      ctx.fillRect(Math.random() * pxW, Math.random() * pxH, Math.random() * 7, Math.random() * 3);
    }
  }, { anisotropy: 8 });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshStandardMaterial({ map: tex, transparent: true, depthWrite: false, opacity: 0.8, roughness: 0.7 }));
  mesh.rotation.x = -Math.PI / 2;
  return mesh;
}

/* ------------------------------------------------------------------ */
/*  Furniture parts                                                    */
/* ------------------------------------------------------------------ */

const TOP = -0.095; // underside of the worktops
const TOE = FLOOR_Y + 0.1;

/** Bar handle, centred, in front of a cabinet face at z. */
function pull(k, x, y, z, length, upright = false) {
  const axis = upright ? 'y' : 'x';
  k.cyl(MAT.steel, 0.0075, 0.0075, length, x, y, z + 0.03, { axis, seg: 12 });
  for (const s of [-1, 1]) {
    const o = s * (length / 2 - 0.025);
    k.cyl(MAT.steel, 0.006, 0.006, 0.03, upright ? x : x + o, upright ? y + o : y, z + 0.015, { axis: 'z', seg: 10 });
  }
}

/** Base cabinet under a worktop, facing +z. `rows`: heights of the drawers from the top; the rest is doors. */
function cabinet(k, x0, x1, zBack, zFront, rows, doors = 0) {
  const w = x1 - x0;
  const cx = (x0 + x1) / 2;
  const h = TOP - TOE;
  const depth = zFront - zBack;
  k.box(MAT.enamelShade, w, h, depth, cx, TOE + h / 2, zBack + depth / 2, { r: 0.004 });
  k.box(MAT.graphite, w - 0.02, 0.1, depth - 0.09, cx, FLOOR_Y + 0.05, zBack + (depth - 0.09) / 2, { r: 0 });
  const gap = 0.009;
  let y = TOP - 0.006;
  rows.forEach((rh) => {
    k.box(MAT.enamel, w - gap * 2, rh - gap, 0.022, cx, y - rh / 2, zFront + 0.009, { r: 0.006 });
    pull(k, cx, y - Math.min(0.05, rh / 2), zFront + 0.018, Math.min(0.3, w * 0.45));
    k.box(MAT.paper, 0.09, 0.032, 0.003, x0 + 0.09, y - Math.min(0.05, rh / 2), zFront + 0.0215, { r: 0 });
    y -= rh;
  });
  if (!doors) return;
  const dw = w / doors;
  const dh = y - TOE;
  for (let i = 0; i < doors; i++) {
    const dx = x0 + dw * (i + 0.5);
    k.box(MAT.enamel, dw - gap * (doors > 1 ? 1.5 : 2), dh - gap, 0.022, dx, TOE + dh / 2, zFront + 0.009, { r: 0.006 });
    pull(k, dx + (i % 2 ? -1 : 1) * (dw / 2 - 0.045), y - 0.14, zFront + 0.018, 0.17, true);
  }
}

/** Square steel leg with a levelling foot. */
function leg(k, x, z, s = 0.05) {
  k.box(MAT.steelPainted, s, TOP - FLOOR_Y - 0.03, s, x, (TOP + FLOOR_Y + 0.03) / 2, z, { r: 0.006 });
  k.cyl(MAT.rubber, s * 0.42, s * 0.5, 0.03, x, FLOOR_Y + 0.015, z, { seg: 16 });
}

function stool(k) {
  const seat = -0.3;
  k.lathe(MAT.cobalt, [[0, seat - 0.055], [0.15, seat - 0.055], [0.172, seat - 0.04], [0.178, seat - 0.018], [0.168, seat - 0.002], [0.13, seat + 0.004], [0, seat - 0.004]]);
  k.cyl(MAT.graphite, 0.05, 0.09, 0.03, 0, seat - 0.07, 0);
  k.cyl(MAT.steel, 0.018, 0.018, 0.2, 0, seat - 0.18, 0);
  k.cyl(MAT.graphite, 0.03, 0.03, 0.26, 0, seat - 0.37, 0);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    k.at({ ry: a }, () => {
      k.box(MAT.steel, 0.19, 0.022, 0.035, 0.105, FLOOR_Y + 0.075, 0, { r: 0.008, rz: -0.12 });
      k.cyl(MAT.rubber, 0.027, 0.027, 0.02, 0.2, FLOOR_Y + 0.028, 0, { axis: 'z', seg: 18 });
    });
  }
}

/** Worktop: a flat raycast surface with a rolled front edge added by the caller. */
function worktop(lab, room, w, d, x, z, mat, surface) {
  const top = new THREE.Mesh(new THREE.BoxGeometry(w, 0.09, d), mat);
  top.position.set(x, -0.045, z);
  top.receiveShadow = top.castShadow = true;
  top.userData.benchTop = true;
  room.add(top);
  if (surface) lab.addSurface({ kind: 'table', mesh: top, y: 0, ...surface });
  return top;
}

/* ------------------------------------------------------------------ */
/*  The room                                                           */
/* ------------------------------------------------------------------ */

export function buildRoom(lab) {
  const room = new THREE.Group();
  room.name = 'lab-room';

  /* ---- shell ---- */
  const floorTex = floorTexture();
  floorTex.repeat.set(20, 20);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(24, 24), new THREE.MeshStandardMaterial({ map: floorTex, roughness: 0.55, metalness: 0 }));
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = FLOOR_Y;
  floor.receiveShadow = true;
  room.add(floor);

  const ceilTex = ceilingTexture();
  ceilTex.repeat.set(7, 4.7);
  const ceil = new THREE.Mesh(new THREE.PlaneGeometry(8.5, 5.72), new THREE.MeshStandardMaterial({ map: ceilTex, roughness: 0.95 }));
  ceil.rotation.x = Math.PI / 2;
  ceil.position.set(0, CEIL_Y, 1.74);
  room.add(ceil);

  const wall = (w, h, d, x, y, z) => {
    const m = new THREE.Mesh(sharedBoxGeo(w, h, d), MAT.wall);
    m.position.set(x, y, z);
    m.receiveShadow = true;
    room.add(m);
  };
  const door = { w: 1.4, x: -1.4, top: FLOOR_Y + 2.12 };
  wall(8.5, WALL_H, 0.1, 0, WALL_Y, -1.12);
  wall(0.1, WALL_H, 5.72, -4.2, WALL_Y, 1.74);
  wall(0.1, WALL_H, 5.72, 4.2, WALL_Y, 1.74);
  wall(2.1, WALL_H, 0.1, -3.15, WALL_Y, 4.5);
  wall(4.9, WALL_H, 0.1, 1.75, WALL_Y, 4.5);
  wall(door.w, CEIL_Y - door.top, 0.1, door.x, (door.top + CEIL_Y) / 2, 4.5);

  buildInto(room, (k) => {
    // wall panels with shadow gaps, a skirting board and a rail on the side walls
    const panels = (cells, place) => k.at(place, () => {
      for (const [x0, x1] of cells) {
        const w = x1 - x0 - 0.014;
        const x = (x0 + x1) / 2;
        k.box(MAT.wallPanel, w, 1.98, 0.016, x, 1.12, 0.008, { r: 0.005 });
        k.box(MAT.wallPanel, w, CEIL_Y - 2.14, 0.016, x, (CEIL_Y + 2.12) / 2, 0.008, { r: 0.005 });
        k.box(MAT.wallPanel, w, 0.86, 0.016, x, -0.318, 0.008, { r: 0.005 });
      }
      const a = cells[0][0];
      const b = cells[cells.length - 1][1];
      k.box(MAT.graphite, b - a, 0.13, 0.024, (a + b) / 2, FLOOR_Y + 0.065, 0.012, { r: 0.006 });
    });
    const split = (a, b, n) => Array.from({ length: n }, (_, i) => [a + ((b - a) * i) / n, a + ((b - a) * (i + 1)) / n]);
    panels(split(-4.15, 4.15, 6), { z: -1.07 });
    panels(split(-2.75, 2.75, 4), { x: -4.15, z: 1.69, ry: Math.PI / 2 });
    panels(split(-2.75, 2.75, 4), { x: 4.15, z: 1.69, ry: -Math.PI / 2 });
    panels(split(-4.15, 0.62, 3), { z: 4.45, ry: Math.PI });
    panels([[2.18, 4.15]], { z: 4.45, ry: Math.PI });

    // power trunking behind the benches
    const trunk = (x0, x1, y) => {
      k.box(MAT.enamel, x1 - x0, 0.11, 0.045, (x0 + x1) / 2, y, -1.032, { r: 0.008 });
      for (let x = x0 + 0.22; x < x1 - 0.15; x += 0.42) {
        for (const o of [0, 0.095]) {
          k.box(MAT.enamelShade, 0.084, 0.084, 0.008, x + o, y, -1.006, { r: 0.006 });
          k.cyl(MAT.graphite, 0.027, 0.027, 0.004, x + o, y, -1.0015, { axis: 'z', seg: 24 });
        }
      }
    };
    trunk(-1.3, 1.75, 0.2);
    trunk(2.0, 4.12, 0.62);

    // ceiling panels and an air grille
    for (const x of [-2.4, 0, 2.4]) {
      k.box(MAT.enamel, 1.24, 0.05, 0.64, x, CEIL_Y - 0.02, 1.7, { r: 0.008 });
      k.box(MAT.lamp, 1.14, 0.012, 0.54, x, CEIL_Y - 0.046, 1.7, { r: 0 });
    }
    k.box(MAT.enamelShade, 0.6, 0.03, 0.6, 0, CEIL_Y - 0.012, 3.2);
    for (let i = 0; i < 9; i++) k.box(MAT.graphite, 0.52, 0.01, 0.03, 0, CEIL_Y - 0.03, 2.98 + i * 0.055, { r: 0, rx: 0.5 });
  }, { cast: false });

  /* ---- sign ---- */
  const sign = buildSign();
  sign.group.position.set(0.42, 1.66, -1.053);
  room.add(sign.group);

  /* ---- worktops ---- */
  const epoxy = new THREE.MeshStandardMaterial({ map: epoxyTexture(), roughness: 0.42, metalness: 0, envMapIntensity: 0.8 });
  const beech = new THREE.MeshStandardMaterial({ map: beechTexture(), roughness: 0.55, metalness: 0, envMapIntensity: 0.6 });
  worktop(lab, room, 2.95, 1.4, 0, 0, epoxy, { id: 'bench', label: 'synthesis bench', bounds: { minX: -1.34, maxX: 1.34, minZ: -0.56, maxZ: 0.56 } });
  worktop(lab, room, 1.7, 1.4, 3.2, 0, epoxy, { id: 'analyticalBench', label: 'analytical bench', bounds: { minX: 2.44, maxX: 3.98, minZ: -0.58, maxZ: 0.58 } });
  worktop(lab, room, 1.55, 1.5, -3.32, 1.45, beech, { id: 'packDesk', label: 'packaging desk', bounds: { minX: -4.0, maxX: -2.66, minZ: 0.78, maxZ: 2.12 } });
  worktop(lab, room, 0.64, 0.48, -1.85, -0.82, epoxy);
  lab.addCollider(-1.5, 1.5, -0.72, 0.72, 'synthesis bench');
  lab.addCollider(2.33, 4.07, -0.72, 0.72, 'analytical bench');
  lab.addCollider(-4.1, -2.53, 0.68, 2.23, 'packaging desk');
  lab.addCollider(-2.17, -1.53, -1.08, -0.56, 'terminal desk');

  /* ---- furniture ---- */
  buildInto(room, (k) => {
    // worktop edges: a cobalt strip under a rounded lip
    const lip = (w, x, z, mat = MAT.epoxyEdge) => {
      k.box(mat, w + 0.012, 0.092, 0.02, x, -0.045, z, { r: 0.009 });
      k.box(MAT.cobalt, w - 0.03, 0.014, 0.008, x, -0.098, z - 0.008, { r: 0.002 });
    };

    // synthesis bench: drawers left, cupboard right, space for the stool between
    lip(2.95, 0, 0.704);
    cabinet(k, -1.43, -0.5, -0.62, 0.62, [0.17, 0.25, 0.305]);
    cabinet(k, 0.5, 1.43, -0.62, 0.62, [0.17], 2);
    k.box(MAT.enamelShade, 1.0, 0.7, 0.02, 0, -0.46, -0.56);
    k.box(MAT.steelPainted, 1.0, 0.05, 0.03, 0, -0.125, 0.58);
    k.at({ x: 0.02, z: 0.3, ry: 0.4 }, stool);

    // analytical bench
    lip(1.7, 3.2, 0.704);
    cabinet(k, 2.4, 3.19, -0.62, 0.62, [0.17, 0.17, 0.17, 0.215]);
    cabinet(k, 3.21, 4.0, -0.62, 0.62, [0.17], 2);

    // packaging desk: open steel frame, flat-packed boxes and a roll of wrap below
    k.at({ x: -2.545, z: 1.45, ry: Math.PI / 2 }, () => {
      lip(1.5, 0, 0.004, MAT.beechEdge);
      for (const x of [-0.68, 0.68]) for (const z of [-0.09, -1.44]) leg(k, x, z, 0.055);
      for (const z of [-0.09, -1.44]) k.box(MAT.steelPainted, 1.34, 0.05, 0.03, 0, -0.125, z);
      for (const x of [-0.68, 0.68]) k.box(MAT.steelPainted, 0.03, 0.05, 1.32, x, -0.125, -0.765);
      k.box(MAT.steelPainted, 1.33, 0.03, 1.33, 0, -0.66, -0.765);
      for (let i = 0; i < 11; i++) k.box(i % 2 ? MAT.cardboard : MAT.cardboardDark, 0.62 - (i % 3) * 0.01, 0.014, 0.74, -0.3 + (i % 2) * 0.008, -0.637 + i * 0.0145, -0.5 + ((i * 7) % 5) * 0.006, { r: 0.002, ry: (((i * 5) % 7) - 3) * 0.006 });
      k.cyl(MAT.paper, 0.13, 0.13, 0.62, 0.37, -0.512, -0.48, { axis: 'z', seg: 36 });
      k.cyl(MAT.cardboardDark, 0.035, 0.035, 0.626, 0.37, -0.512, -0.48, { axis: 'z', seg: 20 });
    });

    // terminal desk
    k.box(MAT.epoxyEdge, 0.65, 0.09, 0.016, -1.85, -0.045, -0.577, { r: 0.007 });
    for (const x of [-2.13, -1.57]) {
      k.box(MAT.steelPainted, 0.03, 0.045, 0.42, x, FLOOR_Y + 0.03, -0.82);
      k.box(MAT.steelPainted, 0.03, 0.75, 0.05, x, -0.49, -0.93);
      k.box(MAT.steelPainted, 0.03, 0.035, 0.42, x, -0.112, -0.82);
    }
    k.box(MAT.enamelShade, 0.55, 0.32, 0.014, -1.85, -0.28, -0.96);

    // reagent shelf above the analytical bench
    k.box(MAT.enamel, 1.66, 0.028, 0.25, 3.15, 1.42, -0.935);
    k.box(MAT.steel, 1.62, 0.012, 0.012, 3.15, 1.475, -0.82, { r: 0.004 });
    for (const x of [2.36, 3.15, 3.94]) {
      k.prism(MAT.enamelShade, [[-1.056, 1.41], [-0.84, 1.41], [-0.84, 1.39], [-1.02, 1.24], [-1.056, 1.24]], 0.018, { x, bevel: 0.003 });
      k.cyl(MAT.steel, 0.005, 0.005, 0.045, x, 1.452, -0.82, { seg: 10 });
    }

    // door
    const z = 4.42;
    const { x } = door;
    const h = 2.08;
    const y = FLOOR_Y + h / 2 + 0.008;
    const [winY, winH, winW] = [FLOOR_Y + 1.58, 0.62, 0.3];
    const lower = winY - winH / 2 - FLOOR_Y - 0.008;
    k.box(MAT.cobalt, door.w - 0.1, lower, 0.055, x, FLOOR_Y + 0.008 + lower / 2, z, { r: 0.004 });
    const upper = FLOOR_Y + 0.008 + h - (winY + winH / 2);
    k.box(MAT.cobalt, door.w - 0.1, upper, 0.055, x, winY + winH / 2 + upper / 2, z, { r: 0.004 });
    const winX = x + 0.36;
    const left = winX - winW / 2 - (x - (door.w - 0.1) / 2);
    const right = x + (door.w - 0.1) / 2 - (winX + winW / 2);
    k.box(MAT.cobalt, left, winH, 0.055, winX - winW / 2 - left / 2, winY, z, { r: 0 });
    k.box(MAT.cobalt, right, winH, 0.055, winX + winW / 2 + right / 2, winY, z, { r: 0 });
    k.box(MAT.nightGlass, winW, winH, 0.012, winX, winY, z, { r: 0 });
    for (const s of [-1, 1]) {
      k.box(MAT.steel, 0.018, winH + 0.036, 0.066, winX + s * (winW / 2 + 0.004), winY, z, { r: 0.004 });
      k.box(MAT.steel, winW + 0.036, 0.018, 0.066, winX, winY + s * (winH / 2 + 0.004), z, { r: 0.004 });
      k.box(MAT.enamel, 0.075, 2.16, 0.15, x + s * (door.w / 2 - 0.005), FLOOR_Y + 1.08, 4.43);
    }
    k.box(MAT.enamel, door.w + 0.065, 0.075, 0.15, x, door.top + 0.0, 4.43);
    k.box(MAT.steel, door.w - 0.18, 0.24, 0.006, x, FLOOR_Y + 0.15, z - 0.03, { r: 0.002 });
    k.box(MAT.steel, 0.045, 0.24, 0.01, x + 0.56, FLOOR_Y + 1.05, z - 0.032, { r: 0.004 });
    k.cyl(MAT.steel, 0.011, 0.011, 0.06, x + 0.56, FLOOR_Y + 1.09, z - 0.06, { axis: 'z', seg: 14 });
    k.cyl(MAT.steel, 0.011, 0.011, 0.15, x + 0.495, FLOOR_Y + 1.09, z - 0.09, { axis: 'x', seg: 14 });
    k.box(MAT.graphite, 0.42, 0.05, 0.06, x - 0.3, door.top - 0.09, z - 0.055); // closer
    for (const hy of [0.25, 1.05, 1.85]) k.cyl(MAT.steel, 0.012, 0.012, 0.1, x - door.w / 2 + 0.045, FLOOR_Y + hy, z - 0.034, { seg: 12 });
  });

  /* ---- bottles on the reagent shelf ---- */
  const stock = [0x7c5cff, 0x2d9cdb, 0xf2b134, 0x2fae7a, 0xd9483b, 0x5bb8e8, 0xf0c94a, 0x8fa3b5];
  buildInto(room, (k) => {
    stock.forEach((colour, i) => {
      const s = 0.82 + (i % 3) * 0.14;
      const amber = i % 3 === 1;
      k.at({ x: 2.46 + i * 0.198, y: 1.434, z: -0.93, ry: (i % 2 ? 1 : -1) * 0.12, sx: s, sy: s, sz: s }, () =>
        buildReagentShape(k, { glass: amber ? MAT.amberOpaque : MAT.whitePlastic, cap: i % 2 ? MAT.capBlue : MAT.capBlack }));
      k.at({ x: 2.46 + i * 0.198, y: 1.434 + 0.09 * s, z: -0.93, ry: (i % 2 ? 1 : -1) * 0.12 }, () => {
        const band = (mat, h, y, r) => k.add(mat, new THREE.CylinderGeometry(r, r, h, 24, 1, true, -1.15, 2.3), { y });
        band(MAT.paper, 0.095 * s, 0, 0.0592 * s);
        band(new THREE.MeshStandardMaterial({ color: colour, roughness: 0.6 }), 0.03 * s, 0.026 * s, 0.0597 * s);
      });
    });
  });

  /* ---- exit sign ---- */
  const exit = new THREE.Mesh(
    new THREE.PlaneGeometry(0.8, 0.2),
    new THREE.MeshBasicMaterial({
      map: makeCanvasTexture('exit-sign', 768, 192, (ctx, w, h) => {
        ctx.fillStyle = '#0b7a45';
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = '#fff';
        ctx.textBaseline = 'middle';
        ctx.font = `800 88px ${FONT}`;
        ctx.fillText('EXIT', 56, h / 2 + 4);
        ctx.font = `600 44px ${FONT}`;
        ctx.fillText('Deliveries', 318, h / 2 + 4);
        ctx.lineWidth = 15;
        ctx.strokeStyle = '#fff';
        ctx.lineCap = ctx.lineJoin = 'round';
        ctx.beginPath();
        ctx.moveTo(w - 96, 50);
        ctx.lineTo(w - 96, h - 54);
        ctx.moveTo(w - 130, h - 86);
        ctx.lineTo(w - 96, h - 50);
        ctx.lineTo(w - 62, h - 86);
        ctx.stroke();
      }),
    })
  );
  exit.position.set(door.x, door.top + 0.21, 4.398);
  exit.rotation.y = Math.PI;
  room.add(exit, boxMesh(0.84, 0.235, 0.045, MAT.enamel, door.x, door.top + 0.21, 4.423));

  /* ---- floor markings ---- */
  const mark = (text, sub, colour, x, z, w, d, rot = Math.PI, y = 0.004) => {
    const m = floorMarking(text, sub, colour, w, d);
    m.position.set(x, FLOOR_Y + y, z);
    m.rotation.z = rot;
    room.add(m);
  };
  mark('DELIVERIES', 'Unpack here', '#e8eef1', -1.45, 3.62, 1.9, 1.1);
  mark('OUTGOING', 'Drop off parcels', '#ffc247', 0.65, 3.95, 1.0, 0.5, Math.PI, 0.0225);
  mark('PACKAGING', 'Label, box, seal', '#e8eef1', -1.95, 1.45, 1.4, 0.8, Math.PI / 2);
  mark('ANALYSIS', 'Balance, pH, UV-Vis', '#e8eef1', 3.2, 1.2, 1.5, 0.7, 0);
  mark('STOCKROOM', 'Glassware, reagents', '#e8eef1', -3.05, -0.14, 1.4, 0.7, Math.PI / 2);

  lab.room = room;
  lab.sign = sign;
  lab.scene.add(room);
}
