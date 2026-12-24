/* ============================================================
   CHEMWORKS — physical lab stations
   Analytical bench (balance / pH meter / UV-Vis), stockroom
   shelves, supplier terminal, delivery crates, packaging desk
   and the outgoing drop-off pad.
   ============================================================ */
import * as THREE from 'three';
import { ITEMS } from '../data/catalog.js';
import { CONTRACTS } from '../data/contracts.js';
import { validateShipment, analyzeContents, absorbance540 } from '../sim/chemistry.js';
import { formatMoney } from '../state.js';
import { createGlassware } from './glassware.js';
import { brandPlate } from './brandLogos.js';
import { buildInto } from './modelKit.js';
import { brandGradient, drawMark, drawWord } from '../ui/logo.js';
import {
  MAT,
  boxMesh,
  edgesOutline,
  makeCanvasTexture,
  buildReagentBottle,
  buildShippingBottle,
  buildCardboardBox,
  setBoxFlapProgress,
  createScreen,
  shortName,
  clamp,
  damp,
} from './labVisuals.js';

const FLOOR_Y = -0.92;

/* ------------------------------------------------------------------ */
/*  Screen painters                                                    */
/* ------------------------------------------------------------------ */

/** Instrument display, laid out on a 256 x 128 grid. */
function drawLcd(ctx, W, H, { on, title, reading, unit = '', left, right = '', rightColour = '#ffc247' }) {
  ctx.save();
  ctx.scale(W / 256, H / 128);
  const g = ctx.createLinearGradient(0, 0, 256, 128);
  g.addColorStop(0, on ? '#0c1c4d' : '#0a153a');
  g.addColorStop(1, on ? '#2a1a5c' : '#1c1444');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 256, 128);
  ctx.fillStyle = on ? brandGradient(ctx, 0, 256) : '#25305c';
  ctx.fillRect(0, 0, 256, 4);
  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'left';
  ctx.font = '600 14px Inter, sans-serif';
  ctx.fillStyle = on ? '#a9c0ff' : '#8197d6';
  ctx.fillText(title, 14, 27);
  ctx.fillStyle = on ? '#ffffff' : '#c3d0fb';
  ctx.textAlign = 'right';
  ctx.font = '600 20px Inter, sans-serif';
  ctx.fillText(unit, 242, 86);
  const x = unit ? 236 - ctx.measureText(unit).width : 242;
  ctx.font = '700 52px Inter, sans-serif';
  ctx.fillText(reading, x, 86, x - 14);
  ctx.font = '600 13px Inter, sans-serif';
  ctx.fillStyle = on ? rightColour : '#8197d6';
  ctx.fillText(right, 242, 114);
  const used = right ? ctx.measureText(right).width + 12 : 0;
  ctx.textAlign = 'left';
  ctx.fillStyle = on ? '#62e6a4' : '#8197d6';
  ctx.fillText(left, 14, 114, 228 - used);
  ctx.restore();
}

const drawBalanceScreen = (ctx, W, H, d) => drawLcd(ctx, W, H, { ...d, title: 'Analytical, 0.1 mg', unit: 'g', left: d.status, right: d.tared ? 'Tared' : '' });
const drawPhScreen = (ctx, W, H, d) => drawLcd(ctx, W, H, { ...d, title: 'pH / mV', left: d.status, right: d.mode });
const drawUvScreen = (ctx, W, H, d) => drawLcd(ctx, W, H, { ...d, title: 'UV-Vis, 540 nm', left: d.status, right: d.lid ? 'Lid open' : 'Lid closed' });

function drawTerminalScreen(ctx, W, H, d) {
  ctx.save();
  ctx.scale(W / 320, H / 200);
  ctx.fillStyle = '#e8eef1';
  ctx.fillRect(0, 0, 320, 200);
  const g = ctx.createLinearGradient(0, 0, 320, 50);
  g.addColorStop(0, '#12338a');
  g.addColorStop(0.55, '#5a2bc4');
  g.addColorStop(1, '#c0267e');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 320, 50);
  drawMark(ctx, 28, 29, 31, '#ffffff');
  drawWord(ctx, 54, 33, 15, '#ffffff');
  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'right';
  ctx.fillStyle = '#ffffff';
  ctx.font = '600 12px Inter, sans-serif';
  ctx.fillText(d.clock, 306, 30);
  const cells = [['Budget', d.budget], ['Contracts', d.contracts], ['Deliveries', d.deliveries], ['Cart', d.cart]];
  ctx.textAlign = 'left';
  cells.forEach(([k, v], i) => {
    const x = 12 + (i % 2) * 150;
    const y = 60 + Math.floor(i / 2) * 50;
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.roundRect(x, y, 146, 45, 4);
    ctx.fill();
    ctx.fillStyle = '#4d6072';
    ctx.font = '500 11px Inter, sans-serif';
    ctx.fillText(k, x + 9, y + 16);
    ctx.fillStyle = '#12338a';
    ctx.font = '700 20px Inter, sans-serif';
    ctx.fillText(String(v), x + 9, y + 37, 128);
  });
  ctx.fillStyle = d.hovered ? '#b8156a' : '#1b46b4';
  ctx.beginPath();
  ctx.roundRect(12, 165, 296, 26, 4);
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.font = '650 13px Inter, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('Open store and contracts', 160, 182.5);
  ctx.restore();
}

/** Shelf label: name and stock on white card with a cobalt edge. */
function drawTag(ctx, W, H, text, sub) {
  ctx.fillStyle = '#f7f9fa';
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#1b46b4';
  ctx.fillRect(0, 0, 10, H);
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#12263a';
  ctx.font = '700 32px Inter, sans-serif';
  ctx.fillText(text, 26, H / 2 - (sub ? 13 : 0), W - 38);
  if (sub) {
    ctx.font = '500 24px Inter, sans-serif';
    ctx.fillStyle = '#4d6072';
    ctx.fillText(sub, 26, H / 2 + 24, W - 38);
  }
}

/** Maker and model printed on a machine. */
function print(group, plate, w, x, y, z, tilt = 0) {
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, w * 0.6), new THREE.MeshStandardMaterial({ map: plate, transparent: true, depthWrite: false, roughness: 0.6 }));
  mesh.position.set(x, y, z);
  mesh.rotation.x = -tilt;
  group.add(mesh);
}

/** Printed circle on the worktop that shows where a sample goes. */
function sampleSpot(x, z, r) {
  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(r * 2, r * 2),
    new THREE.MeshStandardMaterial({
      transparent: true, depthWrite: false, roughness: 0.6,
      map: makeCanvasTexture('sample-spot', 512, 512, (ctx) => {
        ctx.strokeStyle = '#dfe8ff';
        ctx.lineWidth = 9;
        ctx.beginPath();
        ctx.arc(256, 256, 240, 0, Math.PI * 2);
        ctx.stroke();
        ctx.lineWidth = 5;
        for (let i = 0; i < 4; i++) {
          const a = (i * Math.PI) / 2;
          ctx.beginPath();
          ctx.moveTo(256 + Math.cos(a) * 205, 256 + Math.sin(a) * 205);
          ctx.lineTo(256 + Math.cos(a) * 240, 256 + Math.sin(a) * 240);
          ctx.stroke();
        }
      }),
    })
  );
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.set(x, 0.002, z);
  return mesh;
}

/* ------------------------------------------------------------------ */

export function createStations(lab, game, apparatus, ctx) {
  const root = new THREE.Group();
  root.name = 'stations';
  lab.scene.add(root);

  const stations = {
    root,
    fp: null,
    boxState: null,
    bounce: {},
    placeReagentBottle: null,
    placeBottleInBox: null,
    returnBoxHome: null,
    placeBox: null,
    isOnPad: null,
    shipParcel: null,
    reset: null,
    update: null,
  };

  const outlineLineMat = (opacity = 0) => {
    const m = MAT.outline.clone();
    m.opacity = opacity;
    return m;
  };

  /* ================================================================ */
  /*  Analytical balance                                               */
  /* ================================================================ */
  const BAL = { x: 2.78, z: -0.16, panY: 0.155 };
  {
    const g = new THREE.Group();
    g.name = 'analytical-balance';
    g.position.set(BAL.x, 0, BAL.z);
    root.add(g);

    const tilt = Math.PI / 4; // of the console face
    buildInto(g, (k) => {
      for (const x of [-0.2, 0.2]) for (const z of [-0.19, 0.19]) k.cyl(MAT.graphite, 0.028, 0.032, 0.022, x, 0.011, z);
      k.box(MAT.enamel, 0.5, 0.1, 0.48, 0, 0.07, 0, { r: 0.022 });
      k.box(MAT.graphite, 0.44, 0.012, 0.42, 0, 0.12, 0);
      // console in front, sloped towards the user
      k.prism(MAT.enamel, [[0.2, 0.018], [0.375, 0.018], [0.375, 0.034], [0.262, 0.147], [0.2, 0.147]], 0.5, { bevel: 0.01 });
      k.at({ y: 0.0905, z: 0.3185, rx: -tilt }, () => {
        k.box(MAT.graphite, 0.232, 0.126, 0.012, 0.055, 0, 0, { r: 0.005 });
        k.cyl(MAT.cobalt, 0.017, 0.017, 0.014, 0.205, 0.026, 0.002, { axis: 'z' });
        k.cyl(MAT.graphite, 0.017, 0.017, 0.014, 0.205, -0.026, 0.002, { axis: 'z' });
      });
      // draft shield, open at the front and top so tall flasks fit
      for (const x of [-0.205, 0.205]) for (const z of [-0.195, 0.185]) k.cyl(MAT.steel, 0.007, 0.007, 0.34, x, 0.296, z, { seg: 12 });
      k.box(MAT.graphite, 0.426, 0.014, 0.02, 0, 0.466, -0.195);
      for (const x of [-0.205, 0.205]) k.box(MAT.graphite, 0.02, 0.014, 0.4, x, 0.466, -0.005);
      k.box(MAT.glassShield, 0.396, 0.33, 0.006, 0, 0.294, -0.195, { r: 0 });
      for (const x of [-0.205, 0.205]) k.box(MAT.glassShield, 0.006, 0.33, 0.366, x, 0.294, -0.005, { r: 0 });
      // weighing pan
      k.cyl(MAT.steel, 0.026, 0.034, 0.022, 0, 0.136, 0);
      k.lathe(MAT.steel, [[0, 0.143], [0.132, 0.143], [0.146, 0.149], [0.15, 0.156], [0.146, 0.157], [0.138, BAL.panY], [0, BAL.panY]], { seg: 56 });
    });
    const balOutline = edgesOutline(0.52, 0.48, 0.5, 0.24);
    g.add(balOutline);
    // Reachable pick volume covering the draft shield so aiming at the balance
    // while carrying a vessel always targets the pan.
    const panHitMat = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, colorWrite: false });
    const panHit = boxMesh(0.44, 0.2, 0.42, panHitMat, 0, 0.17, 0);
    g.add(panHit);
    lab.addSurface({
      id: 'balancePan',
      kind: 'pan',
      label: 'analytical balance',
      mesh: panHit,
      y: BAL.panY,
      bounds: { minX: BAL.x - 0.07, maxX: BAL.x + 0.07, minZ: BAL.z - 0.07, maxZ: BAL.z + 0.07 },
    });

    const screen = createScreen({ width: 512, height: 256, planeW: 0.216, planeH: 0.108, draw: drawBalanceScreen });
    screen.mesh.position.set(0.055, 0.0905 + 0.0068 * Math.SQRT1_2, 0.3185 + 0.0068 * Math.SQRT1_2);
    screen.mesh.rotation.x = -tilt;
    g.add(screen.mesh);
    print(g, brandPlate('Sartorius', 'Analytical balance', 'd = 0.1 mg', '#050d16'), 0.13, -0.155, 0.0925, 0.3205, tilt);

    const desc = {
      id: 'balance',
      kind: 'balance',
      group: g,
      hovered: false,
      getPrompt: () => ({ key: 'E', text: stations._balVessel ? 'Tare analytical balance' : 'Zero analytical balance' }),
      use: () => {
        if (stations._balVessel) {
          const raw = stations._balRawMass;
          balanceState.tare = -raw;
          game.notify('Analytical balance tared to 0.00 g.', 'cyan', 'BALANCE');
        } else {
          balanceState.tare = 0;
          game.notify('Analytical balance zeroed. Place a vessel on the pan.', 'cyan', 'BALANCE');
        }
        balanceState.force = true;
      },
    };
    g.userData.interact = desc;
    stations.balance = { group: g, outline: balOutline, desc, screen, tare: 0, force: true, glow: 0, hover: 0 };
  }
  const balanceState = stations.balance;

  /* ================================================================ */
  /*  pH meter                                                         */
  /* ================================================================ */
  const PH = { x: 3.30, z: -0.30, probeZ: 0.06 };
  {
    const g = new THREE.Group();
    g.name = 'ph-meter';
    g.position.set(PH.x, 0, PH.z);
    root.add(g);
    const tilt = Math.atan2(0.16, 0.12); // of the face
    const face = (u, lift) => ({ y: 0.1 + u * Math.cos(tilt) + lift * Math.sin(tilt), z: 0.02 - u * Math.sin(tilt) + lift * Math.cos(tilt) });
    const [PX, PZ] = [0.2, -0.16]; // electrode post
    buildInto(g, (k) => {
      k.prism(MAT.enamel, [[0.1, 0.012], [0.1, 0.04], [-0.06, 0.16], [-0.15, 0.16], [-0.15, 0.012]], 0.28, { bevel: 0.012 });
      k.box(MAT.graphite, 0.26, 0.014, 0.23, 0, 0.007, -0.025);
      k.at({ ...face(0.03, 0), rx: -tilt }, () => k.box(MAT.graphite, 0.2, 0.108, 0.012, 0, 0, 0, { r: 0.005 }));
      k.at({ ...face(-0.056, 0), rx: -tilt }, () => {
        for (let i = 0; i < 4; i++) k.box(i ? MAT.graphite : MAT.cobalt, 0.038, 0.02, 0.014, -0.075 + i * 0.05, 0, 0, { r: 0.004 });
      });
      // electrode stand, storage bottle and cable
      k.lathe(MAT.graphite, [[0, 0], [0.062, 0], [0.066, 0.006], [0.062, 0.016], [0.022, 0.024], [0, 0.024]], { x: PX, z: PZ });
      k.cyl(MAT.steel, 0.0095, 0.0095, 1.53, PX, 0.785, PZ, { seg: 16 });
      k.cyl(MAT.cobalt, 0.013, 0.013, 0.02, PX, 1.555, PZ, { seg: 16 });
      k.lathe(MAT.whitePlastic, [[0, 0], [0.034, 0], [0.036, 0.004], [0.036, 0.075], [0.024, 0.088], [0.024, 0.104], [0.013, 0.104], [0.013, 0.02]], { x: PX, z: -0.02 });
      k.tube(MAT.rubber, [[0.09, 0.05, -0.155], [0.12, 0.012, -0.2], [0.165, 0.01, -0.215], [PX, 0.05, PZ - 0.016], [PX, 0.4, PZ - 0.014]], 0.0045, { seg: 8 });
    });
    // electrode on a sliding arm: parked in its bottle, or dipped into a sample at the spot
    const electrode = new THREE.Group();
    buildInto(electrode, (k) => {
      k.lathe(MAT.bulb, [[0, 0], [0.006, 0.002], [0.0095, 0.009], [0.008, 0.017], [0.0075, 0.03]], { seg: 24 });
      k.lathe(MAT.graphite, [[0.0075, 0.026], [0.011, 0.03], [0.011, 0.6], [0.016, 0.61], [0.016, 0.685], [0.012, 0.7], [0, 0.7]], { seg: 24 });
      k.cyl(MAT.cobalt, 0.0165, 0.0165, 0.02, 0, 0.625, 0, { seg: 24 });
    });
    const arm = new THREE.Group();
    buildInto(arm, (k) => {
      k.box(MAT.graphite, 0.05, 0.05, 0.042, 0, 0, 0);
      k.cyl(MAT.cobalt, 0.012, 0.012, 0.03, -0.034, 0, 0, { axis: 'x', seg: 16 });
    });
    const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.007, 1, 14).rotateZ(-Math.PI / 2).translate(0.5, 0, 0), MAT.steel);
    bar.castShadow = true;
    const grip = new THREE.Group();
    buildInto(grip, (k) => k.cyl(MAT.graphite, 0.021, 0.021, 0.03, 0, 0, 0));
    arm.add(bar, grip);
    g.add(electrode, arm);
    // the thin arm must not get between the player and the sample
    for (const part of [electrode, arm]) part.traverse((o) => { o.raycast = () => {}; });
    const poseElectrode = (x, tip, z) => {
      electrode.position.set(x, tip, z);
      const reach = Math.hypot(x - PX, z - PZ);
      arm.position.set(PX, tip + 0.655, PZ);
      arm.rotation.y = Math.atan2(-(z - PZ), x - PX);
      bar.scale.x = reach;
      grip.position.x = reach;
    };
    poseElectrode(PX, 0.03, -0.02);
    const outline = edgesOutline(0.3, 0.17, 0.27, 0.085);
    outline.position.z = -0.025;
    g.add(outline);

    const screen = createScreen({ width: 512, height: 256, planeW: 0.184, planeH: 0.092, draw: drawPhScreen });
    const at = face(0.03, 0.0068);
    screen.mesh.position.set(0, at.y, at.z);
    screen.mesh.rotation.x = -tilt;
    g.add(screen.mesh);
    g.add(sampleSpot(0.06, 0.36, 0.17));
    print(g, brandPlate('Hanna Instruments', 'pH meter', 'pH 0–14', '#050d16'), 0.1, -0.08, 0.1615, -0.105, Math.PI / 2);

    const desc = {
      id: 'phMeter',
      kind: 'phMeter',
      group: g,
      hovered: false,
      getPrompt: () => ({ key: 'E', text: 'Calibrate pH meter' }),
      use: () => {
        if (phState.calT > 0) return;
        phState.calT = 1.8;
        game.notify('Calibrating against the pH 7.00 and 4.01 buffers…', 'cyan', 'pH METER');
      },
    };
    g.userData.interact = desc;
    stations.ph = { group: g, outline, desc, screen, probePoint: new THREE.Vector3(PH.x + 0.06, 0, PH.z + 0.36), calT: 0, force: true, hover: 0, calibrated: false, poseElectrode, dip: 0, sample: new THREE.Vector3() };
  }
  const phState = stations.ph;

  /* ================================================================ */
  /*  UV-Vis spectrophotometer                                          */
  /* ================================================================ */
  const UV = { x: 3.72, z: -0.22, sampleZ: 0.05 };
  {
    const g = new THREE.Group();
    g.name = 'uv-vis';
    g.position.set(UV.x, 0, UV.z);
    root.add(g);
    const tilt = Math.PI / 4;
    buildInto(g, (k) => {
      k.prism(MAT.enamel, [[0.03, 0.014], [0.03, 0.045], [-0.1, 0.175], [-0.44, 0.175], [-0.44, 0.014]], 0.32, { bevel: 0.014 });
      k.box(MAT.graphite, 0.3, 0.016, 0.44, 0, 0.008, -0.205);
      k.at({ y: 0.11, z: -0.035, rx: -tilt }, () => k.box(MAT.graphite, 0.212, 0.116, 0.012, 0.03, 0, 0, { r: 0.005 }));
      k.at({ y: 0.11, z: -0.035, rx: -tilt }, () => {
        k.cyl(MAT.cobalt, 0.014, 0.014, 0.014, -0.115, 0.03, 0.002, { axis: 'z', seg: 24 });
        for (const y of [-0.004, -0.034]) k.cyl(MAT.graphite, 0.011, 0.011, 0.012, -0.115, y, 0.002, { axis: 'z', seg: 24 });
      });
      // sample compartment under the lid
      k.box(MAT.graphite, 0.25, 0.006, 0.23, 0, 0.176, -0.285, { r: 0.002 });
      k.box(MAT.darkScreen, 0.21, 0.004, 0.19, 0, 0.1785, -0.285, { r: 0 });
      for (let i = 0; i < 4; i++) k.box(MAT.steel, 0.034, 0.012, 0.05, -0.066 + i * 0.044, 0.183, -0.285, { r: 0.002 });
      k.box(MAT.ledBlue, 0.17, 0.003, 0.008, 0, 0.1805, -0.235, { r: 0 });
      for (let i = 0; i < 7; i++) for (const x of [-0.161, 0.161]) k.box(MAT.graphite, 0.003, 0.007, 0.12, x, 0.055 + i * 0.014, -0.35, { r: 0 });
    });
    const outline = edgesOutline(0.34, 0.21, 0.49, 0.1);
    outline.position.z = -0.205;
    g.add(outline);
    // hinged lid
    const lidPivot = new THREE.Group();
    lidPivot.position.set(0, 0.182, -0.42);
    buildInto(lidPivot, (k) => {
      k.box(MAT.graphite, 0.28, 0.034, 0.285, 0, 0.016, 0.142, { r: 0.012 });
      k.box(MAT.cobalt, 0.1, 0.012, 0.022, 0, 0.03, 0.276, { r: 0.004 });
      k.cyl(MAT.steel, 0.008, 0.008, 0.24, 0, 0.004, 0, { axis: 'x', seg: 14 });
    });
    g.add(lidPivot);

    const screen = createScreen({ width: 512, height: 256, planeW: 0.196, planeH: 0.098, draw: drawUvScreen });
    screen.mesh.position.set(0.03, 0.11 + 0.0068 * Math.SQRT1_2, -0.035 + 0.0068 * Math.SQRT1_2);
    screen.mesh.rotation.x = -tilt;
    g.add(screen.mesh);
    g.add(sampleSpot(0, 0.28, 0.17));
    print(lidPivot, brandPlate('Shimadzu', 'UV-Vis', '540 nm', '#eef3ff'), 0.15, 0, 0.0335, 0.14, Math.PI / 2);

    const desc = {
      id: 'uvVis',
      kind: 'uvVis',
      group: g,
      hovered: false,
      getPrompt: () => ({ key: 'E', text: uvState.lidOpen ? 'Close UV-Vis sample lid' : 'Open UV-Vis sample lid' }),
      use: () => {
        uvState.lidOpen = !uvState.lidOpen;
        uvState.sample = null;
        uvState.force = true;
        if (uvState.lidOpen) game.notify('Sample lid open. Place a vessel in front of the instrument.', 'cyan', 'UV-VIS');
      },
    };
    g.userData.interact = desc;
    stations.uv = { group: g, outline, desc, screen, lidPivot, samplePoint: new THREE.Vector3(UV.x, 0, UV.z + 0.28), lidOpen: false, lidAngle: 0, force: true, hover: 0 };
  }
  const uvState = stations.uv;

  /* ================================================================ */
  /*  Stockroom shelves                                                */
  /* ================================================================ */
  const shelfRoot = new THREE.Group();
  shelfRoot.name = 'stockroom-shelves';
  root.add(shelfRoot);
  const shelfSlotsGroup = new THREE.Group();
  root.add(shelfSlotsGroup);
  {
    buildInto(root, (k) => k.at({ x: -3.91, z: -0.14, ry: Math.PI / 2 }, () => {
      // local frame: x along the shelf, z towards the room
      const [x0, x1] = [-0.79, 0.79];
      for (const x of [x0, x1]) {
        for (const z of [-0.18, 0.185]) {
          k.box(MAT.enamel, 0.034, 2.26, 0.034, x, 0.21, z, { r: 0.004 });
          for (let y = -0.72; y < 1.28; y += 0.115) k.box(MAT.graphite, 0.009, 0.03, 0.0015, x, y, z + 0.0168, { r: 0 });
        }
        k.box(MAT.enamelShade, 0.012, 2.1, 0.33, x, 0.24, 0, { r: 0 });
      }
      k.box(MAT.steelPainted, 1.56, 1.36, 0.012, 0, 0.66, -0.186, { r: 0 });
      for (const y of [1.02, 0.56, 0.1]) {
        k.box(MAT.enamelShade, 1.55, 0.035, 0.4, 0, y, 0, { r: 0.004 });
        k.box(MAT.enamel, 1.545, 0.052, 0.012, 0, y - 0.006, 0.206, { r: 0.004 });
        k.box(MAT.cobalt, 1.545, 0.008, 0.013, 0, y - 0.029, 0.206, { r: 0.002 });
      }
      // chemical store below: two ventilated doors
      k.box(MAT.enamelShade, 1.54, 0.86, 0.36, 0, -0.4, -0.01, { r: 0.004 });
      k.box(MAT.graphite, 1.52, 0.08, 0.3, 0, FLOOR_Y + 0.045, -0.02, { r: 0 });
      for (const s of [-1, 1]) {
        k.box(MAT.enamel, 0.752, 0.84, 0.02, s * 0.3815, -0.4, 0.181);
        k.cyl(MAT.steel, 0.0075, 0.0075, 0.2, s * 0.05, -0.33, 0.212, { seg: 12 });
        for (const o of [-0.08, 0.08]) k.cyl(MAT.steel, 0.006, 0.006, 0.03, s * 0.05, -0.33 + o, 0.2, { axis: 'z', seg: 10 });
        for (let i = 0; i < 5; i++) k.box(MAT.graphite, 0.2, 0.007, 0.002, s * 0.3815, -0.74 + i * 0.018, 0.1915, { r: 0 });
      }
      k.box(MAT.enamel, 1.62, 0.2, 0.03, 0, 1.26, 0.2, { r: 0.008 });
    }));
    const sign = new THREE.Mesh(
      new THREE.PlaneGeometry(1.6, 0.18),
      new THREE.MeshBasicMaterial({
        map: makeCanvasTexture('station-sign-shelf', 1280, 144, (c, w, h) => {
          const g = c.createLinearGradient(0, 0, w, 0);
          g.addColorStop(0, '#12338a');
          g.addColorStop(0.6, '#5a2bc4');
          g.addColorStop(1, '#b8156a');
          c.fillStyle = g;
          c.fillRect(0, 0, w, h);
          drawMark(c, 72, h / 2 + 11, 92, '#ffffff');
          c.fillStyle = '#ffffff';
          c.textBaseline = 'middle';
          c.font = '750 62px Inter, sans-serif';
          c.fillText('Stockroom', 142, h / 2 + 3);
          c.font = '500 34px Inter, sans-serif';
          c.textAlign = 'right';
          c.fillText('Glassware, hardware, reagents', w - 34, h / 2 + 4);
        }, { anisotropy: 8 }),
      })
    );
    sign.position.set(-3.6935, 1.26, -0.14);
    sign.rotation.y = Math.PI / 2;
    root.add(sign);
    lab.addCollider(-4.15, -3.70, -0.99, 0.71, 'stock shelves');

    // invisible pick slab across the shelf front for carried-item placement
    const shelfHitMat = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, colorWrite: false });
    const shelfHit = new THREE.Mesh(new THREE.BoxGeometry(0.05, 1.22, 1.56), shelfHitMat);
    shelfHit.position.set(-3.67, 0.64, -0.14);
    root.add(shelfHit);
    lab.addSurface({
      id: 'stockShelf',
      kind: 'shelf',
      label: 'stockroom shelf',
      mesh: shelfHit,
      y: 0.5775,
      bounds: { minX: -3.8, maxX: -3.8, minZ: -0.72, maxZ: 0.56 },
    });
  }

  const SHELF_SLOTS = [];
  {
    const boards = [
      { top: 1.0375 },
      { top: 0.5775 },
      { top: 0.1175 },
    ];
    const zs = [-0.72, -0.40, -0.08, 0.24, 0.56];
    for (const b of boards) {
      for (const z of zs) SHELF_SLOTS.push({ x: -3.80, y: b.top + 0.002, z });
    }
  }
  let shelfSlots = [];
  let looseReagents = [];
  const looseRoot = new THREE.Group();
  root.add(looseRoot);

  function clearGroup(g) {
    while (g.children.length) {
      const ch = g.children.pop();
      if (ch.isLineSegments && ch.material && ch.material !== MAT.outline) {
        // outline materials are cloned per item
        ch.material.dispose?.();
      }
      if (ch.geometry && ch.userData && ch.userData.ownGeo) ch.geometry.dispose?.();
    }
  }

  function tagPlane(key, text, sub) {
    const tex = makeCanvasTexture(`tag:${key}:${text}:${sub || ''}`, 384, 145, (c, w, h) => drawTag(c, w, h, text, sub));
    const m = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 0.0755), new THREE.MeshBasicMaterial({ map: tex }));
    m.rotation.y = Math.PI / 2;
    return m;
  }

  function rebuildShelves() {
    clearGroup(shelfSlotsGroup);
    shelfSlots = [];
    const equip = [];
    const reagents = [];
    for (const e of game.state.inventory) {
      const def = ITEMS[e.itemId];
      if (!def || e.qty <= 0) continue;
      if (def.category === 'glassware' || def.category === 'hardware') equip.push(e);
      else if (def.kind === 'reagent') reagents.push(e);
    }
    // Equipment on the top and bottom boards, reagents on the middle one. With more
    // than five reagents the bottles stand twice as close; the rest takes free slots.
    const middle = SHELF_SLOTS.slice(5, 10);
    const close = Array.from({ length: 10 }, (_, i) => ({ ...middle[0], z: -0.77 + i * 0.149 }));
    const equipSlots = [...SHELF_SLOTS.slice(0, 5), ...SHELF_SLOTS.slice(10)];
    const reagentSlots = reagents.length > 5 ? close : middle;
    const plans = [
      ...equip.map((entry, i) => ({ entry, type: 'equip', at: equipSlots[i] })),
      ...reagents.map((entry, i) => ({ entry, type: 'reagent', at: reagentSlots[i] })),
    ];
    const free = [...equipSlots.slice(equip.length), ...reagentSlots.slice(reagents.length)];
    for (const plan of plans) {
      const entry = plan.entry;
      const slot = plan.at || free.shift();
      if (!slot) continue;
      const def = ITEMS[entry.itemId];
      if (!def) continue;
      const isReagent = plan.type !== 'equip';
      const itemKind = isReagent ? 'reagent' : 'equipment';
      const holder = new THREE.Group();
      holder.position.set(slot.x, slot.y, slot.z);
      let outline;
      if (isReagent) {
        const vis = buildReagentBottle(def, Math.min(entry.qty, def.pack || 500), {});
        vis.rotation.y = Math.PI / 2;
        vis.scale.setScalar(0.92);
        holder.add(vis);
        outline = edgesOutline(0.15, 0.31, 0.15, 0.155);
      } else {
        const built = createGlassware(def);
        const vis = built.group;
        const bb = new THREE.Box3().setFromObject(vis);
        const size = bb.getSize(new THREE.Vector3());
        const maxDim = Math.max(size.x, size.y, size.z, 0.001);
        const s = Math.min(0.68, 0.34 / maxDim);
        vis.scale.setScalar(s);
        vis.position.y = -bb.min.y * s;
        vis.rotation.y = Math.PI / 2;
        vis.traverse((o) => {
          if (o.isMesh) o.castShadow = !o.material.transparent; // as on the bench
        });
        holder.add(vis);
        const hh = Math.max(0.14, size.y * s + 0.05);
        outline = edgesOutline(Math.max(0.18, size.z * s + 0.07), hh, Math.max(0.18, size.x * s + 0.07), hh / 2);
      }
      shelfSlotsGroup.add(holder);
      // one tag per item, standing on the front edge of the board
      const tag = tagPlane(def.id, shortName(def), isReagent ? `${entry.qty.toFixed(0)} ${def.unit || 'mL'}` : `${def.brand ? `${def.brand} ` : ''}×${entry.qty}`);
      tag.position.set(-3.692, slot.y + 0.026, slot.z);
      tag.scale.setScalar(0.78);
      shelfSlotsGroup.add(tag);

      const desc = {
        id: `shelf-${entry.itemId}`,
        kind: 'shelfItem',
        itemKind,
        itemId: entry.itemId,
        group: holder,
        hovered: false,
        getPrompt: () => ({ key: 'E', text: `Pick up ${def.name}` }),
        use: ({ fp }) => {
          if (itemKind === 'reagent') fp.pickupShelfReagent(entry.itemId);
          else fp.pickupInventoryItem(entry.itemId);
        },
      };
      holder.userData.interact = desc;
      outline.material.opacity = 0;
      shelfSlots.push({ holder, outline, desc, baseY: holder.position.y, baseScale: 1 });
    }
  }

  /* ================================================================ */
  /*  Supplier terminal                                                */
  /* ================================================================ */
  let terminal = null;
  {
    const g = new THREE.Group();
    g.name = 'supplier-terminal';
    g.position.set(-1.85, 0, -0.94);
    root.add(g);

    buildInto(g, (k) => {
      k.box(MAT.steel, 0.2, 0.01, 0.15, 0, 0.005, -0.01, { r: 0.004 });
      k.prism(MAT.steel, [[-0.058, 0.008], [-0.042, 0.008], [-0.046, 0.25], [-0.058, 0.25]], 0.06, { bevel: 0.003 });
      k.box(MAT.graphite, 0.47, 0.292, 0.018, 0, 0.25, -0.03, { r: 0.007 });
      k.box(MAT.graphite, 0.3, 0.17, 0.026, 0, 0.25, -0.044, { r: 0.012 });
      k.box(MAT.ledBlue, 0.012, 0.0025, 0.002, 0.2, 0.1115, -0.0205, { r: 0 });
      // keyboard: five rows of keys
      k.prism(MAT.enamel, [[0.265, 0.002], [0.265, 0.012], [0.135, 0.022], [0.135, 0.002]], 0.36, { bevel: 0.003 });
      for (let row = 0; row < 5; row++) {
        const z = 0.151 + row * 0.0225;
        const y = 0.0225 - (z - 0.135) * 0.077;
        if (row === 4) {
          for (const [x, w] of [[-0.147, 0.03], [-0.113, 0.03], [0, 0.17], [0.113, 0.03], [0.147, 0.03]]) k.box(MAT.graphite, w, 0.007, 0.018, x, y, z, { r: 0.002 });
        } else {
          for (let i = 0; i < 14; i++) k.box(row === 0 && i === 0 ? MAT.cobalt : MAT.graphite, 0.0195, 0.007, 0.018, -0.153 + i * 0.02355, y, z, { r: 0.002 });
        }
      }
      k.add(MAT.enamel, new THREE.SphereGeometry(1, 28, 18, 0, Math.PI * 2, 0, Math.PI / 2), { x: 0.24, y: 0.002, z: 0.2, sx: 0.026, sy: 0.024, sz: 0.042 });
      k.cyl(MAT.cobalt, 0.006, 0.006, 0.006, 0.24, 0.0235, 0.18, { axis: 'x', seg: 14 });
      k.tube(MAT.rubber, [[0.1, 0.02, -0.05], [0.18, 0.006, -0.08], [0.2, 0.004, -0.1]], 0.003, { seg: 6 });
    });
    const screen = createScreen({ width: 640, height: 400, planeW: 0.448, planeH: 0.27, draw: drawTerminalScreen });
    screen.mesh.position.set(0, 0.2525, -0.0205);
    g.add(screen.mesh);
    const outline = edgesOutline(0.48, 0.3, 0.04, 0.25);
    outline.position.z = -0.03;
    g.add(outline);

    // computer under the desk
    buildInto(root, (k) => k.at({ x: -2.0, y: FLOOR_Y, z: -0.83 }, () => {
      for (const x of [-0.05, 0.05]) k.box(MAT.rubber, 0.02, 0.014, 0.3, x, 0.007, 0);
      k.box(MAT.graphite, 0.15, 0.34, 0.36, 0, 0.183, 0, { r: 0.01 });
      k.box(MAT.steelPainted, 0.132, 0.3, 0.006, 0, 0.183, 0.18);
      for (let i = 0; i < 12; i++) k.box(MAT.graphite, 0.1, 0.006, 0.003, 0, 0.06 + i * 0.014, 0.184, { r: 0 });
      k.cyl(MAT.steel, 0.011, 0.011, 0.006, 0.04, 0.305, 0.185, { axis: 'z', seg: 20 });
      k.box(MAT.ledBlue, 0.03, 0.004, 0.003, -0.03, 0.305, 0.184, { r: 0 });
    }));

    const desc = {
      id: 'terminal',
      kind: 'terminal',
      group: g,
      hovered: false,
      getPrompt: () => ({ key: 'E', text: 'Open the supplier store' }),
      use: ({ fp }) => {
        fp?.unlock?.();
        ctx.switchTab('store');
      },
    };
    g.userData.interact = desc;
    terminal = { group: g, outline, desc, screen, hover: 0, force: true };
  }

  /* ================================================================ */
  /*  Delivery crates                                                  */
  /* ================================================================ */
  const cratesRoot = new THREE.Group();
  cratesRoot.name = 'delivery-crates';
  root.add(cratesRoot);
  const CRATE_SLOTS = [
    { x: -1.92, z: 3.60, yaw: 0.24 },
    { x: -1.36, z: 3.78, yaw: -0.12 },
    { x: -0.80, z: 3.62, yaw: 0.18 },
    { x: -2.42, z: 3.58, yaw: 0.62 },
    { x: -0.58, z: 3.12, yaw: -0.42 },
    { x: -2.52, z: 3.05, yaw: 0.95 },
  ];
  let crates = [];
  let crateSig = '';

  function deliveryText(d) {
    return d.items
      .map((l) => `${shortName(ITEMS[l.itemId])} ×${l.qty}`)
      .join(' · ');
  }

  function rebuildCrates() {
    for (const c of crates) cratesRoot.remove(c.group);
    crates = [];
    const list = [...game.state.deliveries];
    list.forEach((d, i) => {
      const slot = CRATE_SLOTS[i % CRATE_SLOTS.length];
      const wrap = new THREE.Group();
      const built = buildCardboardBox({
        type: 'crate',
        w: 0.42,
        h: 0.3,
        d: 0.34,
        delivery: d,
        text: deliveryText(d),
      });
      const box = built;
      wrap.add(built.group);
      wrap.position.set(slot.x, FLOOR_Y, slot.z);
      wrap.rotation.y = slot.yaw;
      cratesRoot.add(wrap);

      const outline = edgesOutline(0.45, 0.33, 0.37, 0.15);
      outline.material.opacity = 0;
      built.group.add(outline);

      const marker = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.045, 0),
        new THREE.MeshBasicMaterial({ color: 0xf59e0b })
      );
      marker.position.set(0, 0.44, 0);
      marker.scale.y = 1.35;
      built.group.add(marker);

      const entry = {
        delivery: d,
        group: wrap,
        box: built,
        marker,
        outline,
        slot,
        arrived: false,
        pop: 0,
        removing: false,
        removeT: 0,
        phase: i * 1.7,
        hovered: false,
      };
      const desc = {
        id: `crate-${d.id}`,
        kind: 'crate',
        group: wrap,
        hovered: false,
        getPrompt: () => {
          if (entry.removing) return null;
          const remaining = d.eta - game.state.clock;
          if (remaining > 0) {
            return { info: true, text: `Delivery in transit · ${Math.ceil(remaining)} lab min` };
          }
          return { key: 'E', text: 'Unpack delivery crate' };
        },
        use: () => {
          if (entry.arrived && !entry.removing) {
            entry.removing = true;
            entry.removeT = 0;
          }
        },
      };
      wrap.userData.interact = desc;
      entry.desc = desc;
      crates.push(entry);
    });
    crateSig = game.state.deliveries.map((d) => `${d.id}:${d.eta}:${d.items.map((i) => i.itemId + i.qty).join(',')}`).join('|');
  }

  /* ================================================================ */
  /*  Packaging desk: shipping box, bottle tray, outgoing pad          */
  /* ================================================================ */
  const PAD = {
    surface: null,
    pos: new THREE.Vector3(0.65, FLOOR_Y + 0.0205, 3.95),
    bounds: { minX: 0.0, maxX: 1.3, minZ: 3.59, maxZ: 4.31 },
  };
  let padStripes = null;
  {
    const padHitMat = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.0, depthWrite: false, colorWrite: false });
    const padHit = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 0.72), padHitMat);
    padHit.rotation.x = -Math.PI / 2;
    padHit.position.set(0.65, FLOOR_Y + 0.0205, 3.95);
    root.add(padHit);
    padHit.userData.padHit = true;
    const surf = lab.addSurface({
      id: 'outgoingPad',
      kind: 'pad',
      label: 'outgoing pad',
      mesh: padHit,
      y: FLOOR_Y + 0.0205,
      bounds: { ...PAD.bounds },
    });
    PAD.surface = surf;

    // low steel platform with a hazard border; the strips light up when a parcel can go here
    const chevrons = makeCanvasTexture('pad-chevrons', 1024, 64, (c, w, h) => {
      c.fillStyle = '#1b2026';
      c.fillRect(0, 0, w, h);
      c.fillStyle = '#f2a713';
      for (let x = -h; x < w; x += h * 1.5) {
        c.beginPath();
        c.moveTo(x, h);
        c.lineTo(x + h, 0);
        c.lineTo(x + h * 1.75, 0);
        c.lineTo(x + h * 0.75, h);
        c.fill();
      }
    });
    const hazard = new THREE.MeshStandardMaterial({ map: chevrons, roughness: 0.6 });
    padStripes = MAT.padStripe.clone();
    padStripes.emissiveIntensity = 0.25;
    const cornerMat = MAT.padStripe.clone();
    cornerMat.emissiveIntensity = 0.5;
    buildInto(root, (k) => k.at({ x: 0.65, y: FLOOR_Y, z: 3.95 }, () => {
      k.box(MAT.steelPainted, 1.36, 0.0185, 0.78, 0, 0.00925, 0, { r: 0.005 });
      const strip = (w, x, z, ry) => k.add(hazard, new THREE.PlaneGeometry(w, 0.055).rotateX(-Math.PI / 2), { x, y: 0.0192, z, ry });
      for (const z of [-0.352, 0.352]) strip(1.32, 0, z, 0);
      for (const x of [-0.632, 0.632]) strip(0.65, x, 0, Math.PI / 2);
      for (const z of [-0.312, 0.312]) k.box(padStripes, 1.2, 0.006, 0.01, 0, 0.0185, z, { r: 0.002 });
      for (const x of [-0.594, 0.594]) k.box(padStripes, 0.01, 0.006, 0.61, x, 0.0185, 0, { r: 0.002 });
      for (const x of [-0.655, 0.655]) for (const z of [-0.365, 0.365]) k.cyl(cornerMat, 0.02, 0.026, 0.03, x, 0.015, z, { seg: 24 });
    }), { cast: false });
    stations.padCornerMat = cornerMat;
  }

  // on the packaging desk: tape and a packing list
  {
    const ring = [[0.034, -0.024], [0.062, -0.024], [0.064, -0.022], [0.064, 0.022], [0.062, 0.024], [0.034, 0.024], [0.034, -0.024]];
    buildInto(root, (k) => {
      // tape dispenser: weighted foot, hub and cutter
      k.at({ x: -3.8, z: 1.92, ry: 1.0 }, () => {
        k.prism(MAT.cobalt, [[-0.1, 0.002], [0.12, 0.002], [0.12, 0.05], [0.1, 0.056], [0.06, 0.026], [-0.03, 0.026], [-0.05, 0.1], [-0.09, 0.1]], 0.075, { bevel: 0.007 });
        k.lathe(MAT.tapeRoll, ring, { x: 0, y: 0.098, z: 0.01, rz: Math.PI / 2, seg: 44 });
        k.cyl(MAT.cardboardDark, 0.034, 0.034, 0.05, 0, 0.098, 0.01, { axis: 'x' });
        k.cyl(MAT.graphite, 0.02, 0.02, 0.082, 0, 0.098, 0.01, { axis: 'x' });
        k.box(MAT.steel, 0.06, 0.012, 0.004, 0, 0.06, 0.119, { r: 0 });
      });
      // two spare rolls
      k.lathe(MAT.tapeRoll, ring, { x: -3.93, y: 0.024, z: 1.7, seg: 44 });
      k.lathe(MAT.tapeRoll, ring, { x: -3.935, y: 0.0725, z: 1.705, seg: 44 });
      // clipboard with the packing list
      k.at({ x: -3.8, z: 1.0, ry: 1.3 }, () => {
        k.box(MAT.cobalt, 0.2, 0.008, 0.28, 0, 0.004, 0, { r: 0.003 });
        for (let i = 0; i < 3; i++) k.box(MAT.paper, 0.18, 0.0012, 0.25, 0, 0.0088 + i * 0.0014, 0.005, { r: 0, ry: (i - 1) * 0.018 });
        for (let i = 0; i < 9; i++) k.box(MAT.steelPainted, i % 3 ? 0.13 : 0.09, 0.0004, 0.004, i % 3 ? -0.005 : -0.025, 0.0127, -0.07 + i * 0.02, { r: 0 });
        k.box(MAT.steel, 0.09, 0.012, 0.03, 0, 0.016, -0.125, { r: 0.004 });
        k.cyl(MAT.graphite, 0.0045, 0.0045, 0.15, 0.115, 0.0055, 0.02, { axis: 'z', seg: 12 });
      });
    });
  }

  /* ---- shipping box state ---- */
  const BOX_HOME = { x: -3.55, y: 0, z: 1.42, yaw: 0.22 };
  const boxState = {
    group: null,
    built: null,
    bottleUid: null,
    bottleHolder: null,
    bottleSig: '',
    sealed: false,
    sealing: 0,
    flapProgress: 1,
    tapeK: 0,
    held: false,
    onPad: false,
    shipping: false,
    shipT: 0,
    hovered: false,
    outline: null,
    side: 'shipping',
  };
  {
    const built = buildCardboardBox({ type: 'shipping', w: 0.36, h: 0.26, d: 0.3 });
    const g = built.group;
    g.position.set(BOX_HOME.x, BOX_HOME.y, BOX_HOME.z);
    g.rotation.y = BOX_HOME.yaw;
    root.add(g);
    const holder = new THREE.Group();
    holder.position.set(0, 0.02, 0);
    g.add(holder);
    const outline = edgesOutline(0.385, 0.285, 0.325, 0.135);
    outline.material.opacity = 0;
    g.add(outline);

    boxState.group = g;
    boxState.built = built;
    boxState.bottleHolder = holder;
    boxState.outline = outline;

    const desc = {
      id: 'shippingBox',
      kind: 'shippingBox',
      group: g,
      hovered: false,
      getPrompt: () => {
        const b = boxState;
        if (b.held || b.shipping) return null;
        if (b.sealing > 0) return { info: true, text: 'Sealing the box…' };
        if (b.sealed) {
          return b.onPad
            ? { key: 'E', text: 'Ship parcel' }
            : { key: 'E', text: 'Lift sealed parcel' };
        }
        if (b.bottleUid) return { key: 'E', text: 'Seal shipping box' };
        return { key: 'E', text: b.onPad ? 'Lift shipping box' : 'Lift empty shipping box' };
      },
      use: ({ fp }) => {
        const b = boxState;
        if (b.held || b.shipping || b.sealing > 0) return;
        if (b.sealed) {
          if (b.onPad) shipParcel();
          else liftBox(fp);
        } else if (b.bottleUid) {
          b.sealing = 0.7;
          game.notify('Sealing the box…', 'cyan', 'PACKAGING');
        } else {
          liftBox(fp);
        }
      },
    };
    g.userData.interact = desc;
    boxState.desc = desc;
    stations.boxState = boxState;
  }

  function liftBox(fp) {
    if (!fp) return;
    const b = boxState;
    if (b.held || b.shipping) return;
    const g = b.group;
    root.remove(g);
    b.held = true;
    b.onPad = false;
    fp.pickupBox(b);
  }

  function rebuildBoxBottleVisual() {
    const b = boxState;
    while (b.bottleHolder.children.length) {
      b.bottleHolder.remove(b.bottleHolder.children[0]);
    }
    b.bottleSig = '';
    if (!b.bottleUid) return;
    const bottle = game.getBottle(b.bottleUid);
    if (!bottle || !bottle.contents || bottle.contents.volume <= 0.2) {
      b.bottleUid = null;
      return;
    }
    const vis = buildShippingBottle(bottle, {});
    vis.scale.setScalar(0.7);
    b.bottleHolder.add(vis);
    const a = analyzeContents(bottle.contents);
    b.bottleSig = `${b.bottleUid}|${bottle.label ? JSON.stringify(bottle.label) : 'none'}|${a.volume.toFixed(1)}`;
  }

  stations.placeBottleInBox = (uid) => {
    const b = boxState;
    if (!b || b.sealed || b.held || b.shipping || b.bottleUid) return false;
    const bottle = game.getBottle(uid);
    if (!bottle) return false;
    b.bottleUid = uid;
    rebuildBoxBottleVisual();
    const name = bottle.label?.name || (bottle.contents ? analyzeContents(bottle.contents).product?.name : 'Bottle') || 'Bottle';
    game.notify(`${name} placed in the shipping box. Press [E] on the box to seal it.`, 'cyan', 'PACKAGING');
    return true;
  };

  stations.returnBoxHome = (b) => {
    const g = b.group;
    if (g.parent) g.parent.remove(g);
    root.add(g);
    b.held = false;
    b.onPad = false;
    g.scale.setScalar(1);
    g.position.set(BOX_HOME.x, BOX_HOME.y, BOX_HOME.z);
    g.rotation.set(0, BOX_HOME.yaw, 0);
    b.desc.hovered = false;
    b.outline.material.opacity = 0;
  };

  stations.placeBox = (b, target) => {
    const g = b.group;
    if (g.parent) g.parent.remove(g);
    root.add(g);
    b.held = false;
    b.shipping = false;
    g.scale.setScalar(1);
    g.position.copy(target.position);
    g.rotation.set(0, target.yaw || 0, 0);
    b.onPad = target.surfaceId === 'outgoingPad';
    b.desc.hovered = false;
    b.outline.material.opacity = 0;
    if (b.onPad) {
      game.notify(
        b.sealed ? 'Sealed parcel on the outgoing pad. Press [E] to ship it.' : 'Shipping box placed on the outgoing pad.',
        'amber',
        'PACKAGING'
      );
    }
  };

  stations.isOnPad = (pos) => {
    const b = PAD.bounds;
    return !!pos && pos.x > b.minX - 0.28 && pos.x < b.maxX + 0.28 && pos.z > b.minZ - 0.28 && pos.z <= b.maxZ + 0.3;
  };

  function resetBox() {
    const b = boxState;
    b.bottleUid = null;
    b.sealed = false;
    b.sealing = 0;
    b.flapProgress = 1;
    b.tapeK = 0;
    b.held = false;
    b.onPad = false;
    b.shipping = false;
    b.shipT = 0;
    b.built.tape.visible = false;
    b.built.tapeSide.visible = false;
    b.built.tape.scale.set(1, 1, 1);
    setBoxFlapProgress(b.built, 1);
    rebuildBoxBottleVisual();
    stations.returnBoxHome(b);
  }

  function shipParcel() {
    const b = boxState;
    if (!b.sealed || b.shipping) return false;
    if (game.sandbox) {
      game.notify('A sandbox lab has no contracts, so nobody is waiting for this parcel.', 'amber', 'SHIPPING');
      return false;
    }
    const bottle = game.getBottle(b.bottleUid);
    if (!bottle) {
      game.notify('The parcel has no shipping bottle inside.', 'amber', 'SHIPPING');
      return false;
    }
    const active = [...game.state.contracts.active].map((a) => CONTRACTS[a.id]).filter(Boolean);
    const prodKey = bottle.contents ? analyzeContents(bottle.contents).productKey : '';
    active.sort((a, c) => (a.product.key === prodKey ? 0 : 1) - (c.product.key === prodKey ? 0 : 1));
    let chosen = null;
    let firstFail = null;
    for (const contract of active) {
      const res = validateShipment(contract, bottle);
      if (res.ok) {
        chosen = contract;
        break;
      }
      if (!firstFail) firstFail = { contract, res };
    }
    if (!chosen) {
      let reason = 'Accept a matching contract in Contracts before shipping this parcel.';
      if (firstFail) {
        const fail = firstFail.res.checks.find((c) => !c.pass);
        reason = `Contract #${firstFail.contract.id.slice(1)} inspection failed. ${fail ? `${fail.label}: ${fail.detail}` : 'The bottle does not meet the specification.'}`;
      }
      game.notify(reason, 'red', 'SHIPPING REJECTED');
      return false;
    }
    const out = ctx.shipContract(chosen.id, bottle.uid);
    if (!out || !out.ok) {
      game.notify(out?.reason || 'Shipment failed validation.', 'red', 'SHIPPING');
      return false;
    }
    game.notify(
      `Parcel dispatched to ${chosen.company}. ${formatMoney(out.reward)} added to the budget.`,
      'green',
      'PAYMENT'
    );
    if (out.unlocked && out.unlocked.length) {
      game.notify(`New in the catalog: ${out.unlocked.join(', ')}`, 'cyan', 'CATALOG UNLOCKED');
    }
    b.bottleUid = null;
    b.bottleSig = '';
    while (b.bottleHolder.children.length) b.bottleHolder.remove(b.bottleHolder.children[0]);
    b.shipping = true;
    b.shipT = 0;
    b.onPad = true;
    return true;
  }
  stations.shipParcel = shipParcel;

  /* ---- bottle tray on the packaging desk ---- */
  const TRAY_Z = [1.16, 1.3, 1.44, 1.58, 1.72, 1.86];
  const trayRoot = new THREE.Group();
  trayRoot.name = 'bottle-tray';
  root.add(trayRoot);
  buildInto(root, (k) => k.at({ x: -3.04, z: 1.51 }, () => {
    k.box(MAT.graphite, 0.27, 0.02, 0.92, 0, 0.011, 0);
    for (const x of [-0.134, 0.134]) k.box(MAT.enamel, 0.014, 0.05, 0.94, x, 0.025, 0, { r: 0.005 });
    for (const z of [-0.463, 0.463]) k.box(MAT.enamel, 0.28, 0.05, 0.014, 0, 0.025, z, { r: 0.005 });
    // a ring for each bottle
    for (const z of TRAY_Z) k.lathe(MAT.cobalt, [[0.054, 0.019], [0.06, 0.019], [0.06, 0.03], [0.054, 0.03], [0.054, 0.019]], { z: z - 1.51 });
  }));
  let trayBottles = [];
  let traySig = '';

  function rebuildTray() {
    for (const t of trayBottles) trayRoot.remove(t.holder);
    trayBottles = [];
    const hiddenUid = lab.fp?.hold?.kind === 'shippingBottle' ? lab.fp.hold.bottleUid : null;
    const list = game.state.bottles
      .filter((b) => b.contents && b.contents.volume > 0.2)
      .filter((b) => b.uid !== boxState.bottleUid && b.uid !== hiddenUid);
    list.slice(0, TRAY_Z.length).forEach((bottle, i) => {
      const holder = new THREE.Group();
      holder.position.set(-3.04, 0.022, TRAY_Z[i]);
      const vis = buildShippingBottle(bottle, {});
      vis.scale.setScalar(0.86);
      vis.rotation.y = Math.PI / 2;
      holder.add(vis);
      const outline = edgesOutline(0.16, 0.28, 0.16, 0.14);
      outline.material.opacity = 0;
      holder.add(outline);
      trayRoot.add(holder);
      const desc = {
        id: `tray-bottle-${bottle.uid}`,
        kind: 'trayBottle',
        group: holder,
        hovered: false,
        getPrompt: () => {
          const b = game.getBottle(bottle.uid);
          if (!b) return null;
          const a = analyzeContents(b.contents);
          const label = b.label ? `${b.label.name} · ${b.label.batchId}` : 'Unlabelled';
          return { key: 'E', text: `Pick up bottle · ${label} · ${a.volume.toFixed(1)} mL` };
        },
        use: ({ fp }) => fp.pickupBottleFromWorld(bottle.uid),
      };
      holder.userData.interact = desc;
      trayBottles.push({ holder, outline, desc, uid: bottle.uid, baseY: holder.position.y });
    });
    const sig = list.map((b) => `${b.uid}|${b.label ? JSON.stringify(b.label) : ''}|${b.contents.volume.toFixed(1)}`).join('||');
    traySig = `${sig}##${boxState.bottleUid || ''}##${hiddenUid || ''}`;
  }

  /* ================================================================ */
  /*  Loose reagent bottles placed around the lab                      */
  /* ================================================================ */
  const looseDescFace = () => {};
  stations.placeReagentBottle = ({ itemId, amount, position, yaw = 0.5 }) => {
    const def = ITEMS[itemId];
    if (!def) return null;
    const group = new THREE.Group();
    const vis = buildReagentBottle(def, amount, {});
    vis.rotation.y = yaw;
    group.add(vis);
    group.position.copy(position);
    looseRoot.add(group);
    const entry = { itemId, amount, group, def };
    const outline = edgesOutline(0.17, 0.31, 0.17, 0.155);
    outline.material.opacity = 0;
    group.add(outline);
    const desc = {
      id: `loose-reagent-${looseReagents.length}`,
      kind: 'looseReagent',
      group,
      hovered: false,
      getPrompt: () => ({ key: 'E', text: `Pick up ${def.name}` }),
      use: ({ fp }) => fp.pickupLooseReagent(entry),
    };
    group.userData.interact = desc;
    entry.desc = desc;
    entry.outline = outline;
    entry.baseY = group.position.y;
    looseReagents.push(entry);
    return entry;
  };
  /** The reagent bottle a ray hits on one bench: { entry, point, distance } or null. */
  stations.looseBottleHit = (raycaster, bench) => {
    for (const hit of raycaster.intersectObject(looseRoot, true)) {
      if (hit.object.isLineSegments) continue;
      const entry = looseReagents.find((r) => {
        let o = hit.object;
        while (o && o !== r.group) o = o.parent;
        return !!o;
      });
      const p = entry?.group.position;
      if (p && apparatus.tableAt(p.x, p.z) === bench) return { entry, point: hit.point.clone(), distance: hit.distance };
    }
    return null;
  };
  stations.takeLooseReagent = (entry) => {
    const idx = looseReagents.indexOf(entry);
    if (idx >= 0) looseReagents.splice(idx, 1);
    looseRoot.remove(entry.group);
    entry.outline?.material?.dispose?.();
  };

  /* ================================================================ */
  /*  Per-frame update                                                 */
  /* ================================================================ */

  function findNearestVessel(point, radius) {
    let best = null;
    let bestD = Infinity;
    for (const n of apparatus.nodes.values()) {
      if (n.kind !== 'vessel') continue;
      const dx = n.group.position.x - point.x;
      const dz = n.group.position.z - point.z;
      const d = Math.hypot(dx, dz);
      if (d <= radius && d < bestD) {
        best = n;
        bestD = d;
      }
    }
    return best;
  }

  function findBalanceVessel() {
    for (const n of apparatus.nodes.values()) {
      if (n.kind !== 'vessel') continue;
      const dx = n.group.position.x - BAL.x;
      const dz = n.group.position.z - BAL.z;
      if (Math.abs(dx) < 0.1 && Math.abs(dz) < 0.1 && Math.abs(n.group.position.y - BAL.panY) < 0.07) return n;
    }
    return null;
  }

  function updateBalance(dt, t) {
    const b = balanceState;
    const vessel = findBalanceVessel();
    stations._balVessel = vessel;
    const raw = vessel && vessel.contents ? vessel.contents.volume * 0.997 : 0;
    stations._balRawMass = raw;
    if (!vessel) b.tare = 0;
    const reading = raw + b.tare;
    const hovering = b.desc.hovered;
    const active = hovering || !!vessel;
    b.hover = damp(b.hover, active ? 1 : 0, 8, dt);
    b.outline.material.opacity = b.hover * 0.55;
    const data = {
      on: b.hover > 0.2,
      reading: (Math.abs(reading) < 0.005 ? 0 : reading).toFixed(2),
      status: vessel ? 'Stable' : 'Pan empty',
      tared: b.tare !== 0,
    };
    b.screen.redraw(data);
    b.screen.material.emissiveIntensity = 0.85 + b.hover * 0.15;
    // small hover lift on the display bezel
    b.group.position.y = damp(b.group.position.y, hovering ? 0.006 : 0, 10, dt);
  }

  function updatePh(dt, t) {
    const p = stations.ph;
    if (p.calT > 0) {
      p.calT = Math.max(0, p.calT - dt);
      if (p.calT === 0) {
        p.calibrated = true;
        game.notify('pH meter calibrated, probe slope 99.4%.', 'green', 'pH METER');
      }
    }
    const vessel = findNearestVessel(p.probePoint, 0.25);
    const hovering = p.desc.hovered;
    p.hover = damp(p.hover, hovering || !!vessel || p.calT > 0 ? 1 : 0, 8, dt);
    p.outline.material.opacity = p.hover * 0.55;
    let reading = '----';
    let status = 'Put a sample on the circle';
    let mode = p.calibrated ? 'pH' : 'Not calibrated';
    if (p.calT > 0) {
      reading = p.calT > 1.2 ? '7.00' : p.calT > 0.5 ? '4.01' : 'OK';
      status = 'Calibrating';
      mode = '';
    } else if (vessel && vessel.contents) {
      const a = vessel.analysis || analyzeContents(vessel.contents);
      reading = a.pH.toFixed(2);
      status = shortName(vessel.def);
      mode = 'pH';
    }
    p.screen.redraw({ on: p.hover > 0.2, reading, status, mode });
    p.screen.material.emissiveIntensity = 0.85 + p.hover * 0.15;

    // lower the electrode into an open vessel, clear of its rim on the way
    const open = vessel && !vessel.ports.some((port) => apparatus.isPortConnected(vessel.uid, port.id));
    if (open) {
      const rim = vessel.group.position.y + vessel.bounds.max.y;
      p.sample.set(vessel.group.position.x - PH.x, Math.max(vessel.group.position.y + 0.05, rim - 0.61), vessel.group.position.z - PH.z);
      p.clear = Math.min(rim + 0.04, 0.86); // the top of the post
    }
    const target = open ? 1 : 0;
    if (p.dip !== target) {
      p.dip = clamp(p.dip + Math.sign(target - p.dip) * dt * 0.9, 0, 1);
      if (Math.abs(p.dip - target) < 0.001) p.dip = target;
    } else if (!open) return;
    const ease = (v) => { const c = clamp(v, 0, 1); return c * c * (3 - 2 * c); };
    const over = ease((p.dip - 0.35) / 0.3);
    const tip = p.dip < 0.5 ? 0.03 + (p.clear - 0.03) * ease(p.dip / 0.35) : p.clear + (p.sample.y - p.clear) * ease((p.dip - 0.65) / 0.35);
    p.poseElectrode(0.2 + (p.sample.x - 0.2) * over, tip, -0.02 + (p.sample.z + 0.02) * over);
  }

  /** Absorbance of the vessel at the port, worked out again only when the sample changes. */
  function uvAbsorbance(vessel) {
    const { volume, cuso4, indicator } = vessel.contents;
    const s = uvState.sample;
    if (!s || s.uid !== vessel.uid || s.volume !== volume || s.cuso4 !== cuso4 || s.indicator !== indicator) {
      uvState.sample = { uid: vessel.uid, volume, cuso4, indicator, absorbance: absorbance540(vessel.contents) };
    }
    return uvState.sample.absorbance;
  }

  function updateUv(dt, t) {
    const u = uvState;
    const vessel = findNearestVessel(u.samplePoint, 0.25);
    const hovering = u.desc.hovered;
    u.hover = damp(u.hover, hovering || u.lidOpen ? 1 : 0, 8, dt);
    u.outline.material.opacity = u.hover * 0.55;
    const targetAngle = (u.lidOpen ? -1.15 : 0) + (hovering ? -0.16 * (1 - Math.abs(Math.sin(t * 2.2))) : 0);
    u.lidAngle = damp(u.lidAngle, targetAngle, 9, dt);
    u.lidPivot.rotation.x = u.lidAngle;
    let reading = '—';
    let status = 'Open the lid to read';
    if (u.lidOpen) {
      if (vessel && vessel.contents) {
        reading = `ABS ${uvAbsorbance(vessel).toFixed(3)}`;
        status = shortName(vessel.def);
      } else {
        reading = '—';
        status = 'Put a sample on the circle';
      }
    }
    u.screen.redraw({ on: u.hover > 0.2 || u.lidOpen, reading, status, lid: u.lidOpen });
    u.screen.material.emissiveIntensity = 0.85 + u.hover * 0.15;
  }

  function updateTerminal(dt, t) {
    if (!terminal) return;
    const hovering = terminal.desc.hovered;
    terminal.hover = damp(terminal.hover, hovering ? 1 : 0.35, 8, dt);
    terminal.outline.material.opacity = terminal.hover * 0.5;
    const s = game.state;
    const cartCount = Object.values(s.cart || {}).reduce((a, b) => a + (Number(b) || 0), 0);
    terminal.screen.redraw({
      clock: game.clockLabel(),
      budget: game.sandbox ? 'No limit' : formatMoney(s.budget),
      contracts: s.contracts.active.length,
      deliveries: s.deliveries.length,
      cart: cartCount,
      hovered: hovering,
    });
    terminal.screen.material.emissiveIntensity = 0.85 + terminal.hover * 0.15;
  }

  function updateShelves(dt, t) {
    const invSig = game.state.inventory
      .filter((e) => e.qty > 0)
      .map((e) => `${e.itemId}:${e.qty}`)
      .join('|');
    if (invSig !== stations._invSig) {
      stations._invSig = invSig;
      rebuildShelves();
    }
    for (const s of shelfSlots) {
      const hv = s.desc.hovered ? 1 : 0;
      s.outline.material.opacity = damp(s.outline.material.opacity, hv * 0.62, 12, dt);
      const lift = hv ? 0.012 : 0;
      s.holder.position.y = damp(s.holder.position.y, s.baseY + lift, 10, dt);
    }
    for (const e of looseReagents) {
      const hv = e.desc.hovered ? 1 : 0;
      e.outline.material.opacity = damp(e.outline.material.opacity, hv * 0.62, 12, dt);
      e.group.position.y = damp(e.group.position.y, e.baseY + (hv ? 0.01 : 0), 10, dt);
    }
    for (const c of trayBottles) {
      const hv = c.desc.hovered ? 1 : 0;
      c.outline.material.opacity = damp(c.outline.material.opacity, hv * 0.62, 12, dt);
      c.holder.position.y = damp(c.holder.position.y, c.baseY + (hv ? 0.01 : 0), 10, dt);
    }
  }

  function updateCrates(dt, t) {
    const sig = game.state.deliveries.map((d) => `${d.id}:${d.eta}:${d.items.map((i) => i.itemId + i.qty).join(',')}`).join('|');
    if (sig !== crateSig) rebuildCrates();
    for (const c of crates) {
      if (c.removing) {
        c.removeT += dt;
        c.removed = true;
      }
      const remaining = c.delivery.eta - game.state.clock;
      if (!c.arrived && remaining <= 0 && !c.removing) {
        c.arrived = true;
        c.pop = 1;
      }
      if (c.removing) {
        c.removeT += 0; // already advanced
        c.box.setFlapOpen(true);
        c.box.tape.visible = c.box.tapeSide.visible = false;
        setBoxFlapProgress(c.box, clamp(c.removeT * 5, 0, 1));
        c.marker.visible = false;
        const k = 1 - clamp((c.removeT - 0.25) / 0.25, 0, 1);
        c.group.scale.setScalar(Math.max(0.001, k));
        c.group.position.y = FLOOR_Y + (1 - k) * 0.1;
        c.outline.material.opacity = 0;
        c.desc.hovered = false;
        if (c.removeT >= 0.5) {
          const id = c.delivery.id;
          cratesRoot.remove(c.group);
          crates = crates.filter((x) => x !== c);
          crateSig = game.state.deliveries.map((d) => `${d.id}:${d.eta}`).join('|');
          game.unpackDelivery(id);
          return;
        }
        continue;
      }
      if (c.pop > 0) {
        c.pop = Math.max(0, c.pop - dt * 3.2);
        const k = 1 + Math.sin((1 - c.pop) * Math.PI) * 0.14 * c.pop;
        c.group.scale.setScalar(k);
      } else {
        c.group.scale.setScalar(1);
      }
      c.marker.visible = !c.arrived;
      if (!c.arrived) {
        c.marker.rotation.y = t * 1.6 + c.phase;
        c.marker.position.y = 0.44 + Math.sin(t * 2.4 + c.phase) * 0.025;
      }
      const hovering = c.desc.hovered && c.arrived;
      const outlineCol = c.arrived ? 0x22d3ee : 0xf59e0b;
      c.outline.material.color.setHex(outlineCol);
      const targetOp = hovering ? 0.8 : c.arrived ? 0.16 + 0.06 * Math.sin(t * 2.5 + c.phase) : 0.08;
      c.outline.material.opacity = damp(c.outline.material.opacity, targetOp, 10, dt);
      c.group.position.y = damp(c.group.position.y, FLOOR_Y + (hovering ? 0.012 : 0), 10, dt);
    }
  }

  function updateBox(dt, t) {
    const b = boxState;
    // the bottle was shipped or discarded from the UI: reopen the box where it is (even in hand)
    if (b.bottleUid && !b.shipping && !game.getBottle(b.bottleUid)) {
      b.bottleUid = null;
      b.sealed = false;
      b.sealing = 0;
      b.flapProgress = 1;
      b.tapeK = 0;
      b.built.tape.visible = false;
      b.built.tapeSide.visible = false;
      setBoxFlapProgress(b.built, 1);
      rebuildBoxBottleVisual();
    }
    // keep the bottle visuals in sync with labels applied through the overlays
    if (b.bottleUid && !b.sealed) {
      const bottle = game.getBottle(b.bottleUid);
      if (!bottle || !bottle.contents || bottle.contents.volume <= 0.2) {
        b.bottleUid = null;
        rebuildBoxBottleVisual();
      } else {
        const a = analyzeContents(bottle.contents);
        const sig = `${b.bottleUid}|${bottle.label ? JSON.stringify(bottle.label) : 'none'}|${a.volume.toFixed(1)}`;
        if (sig !== b.bottleSig) rebuildBoxBottleVisual();
      }
    }
    if (b.shipping) {
      b.shipT += dt;
      const k = clamp(b.shipT / 0.55, 0, 1);
      b.group.position.y = PAD.surface.y + k * 0.55;
      b.group.position.z = 3.95 + k * 0.42;
      b.group.scale.setScalar(Math.max(0.001, 1 - k * 0.75));
      b.outline.material.opacity = 0;
      if (b.shipT >= 0.6) {
        resetBox();
      }
      return;
    }
    if (b.sealing > 0) {
      b.sealing = Math.max(0, b.sealing - dt);
      const prog = clamp(b.sealing / 0.7, 0, 1); // 1 → 0
      b.flapProgress = prog;
      setBoxFlapProgress(b.built, prog);
      const tape = clamp((0.3 - prog) / 0.25, 0, 1);
      b.tapeK = tape;
      b.built.tape.visible = tape > 0.01;
      b.built.tapeSide.visible = tape > 0.01;
      b.built.tape.scale.z = Math.max(0.001, tape);
      b.built.tapeSide.scale.x = Math.max(0.001, tape);
      if (b.sealing === 0) {
        b.sealed = true;
        b.flapProgress = 0;
        b.tapeK = 1;
        b.built.tape.visible = true;
        b.built.tapeSide.visible = true;
        b.built.tape.scale.z = 1;
        b.built.tapeSide.scale.x = 1;
        game.notify('Shipping box sealed. Carry it to the outgoing pad.', 'green', 'PACKAGING');
      }
    }
    // hover highlight
    let targetOp = 0;
    if (!b.held) {
      if (b.desc.hovered) targetOp = 0.65;
      else if (b.sealed && b.onPad) targetOp = 0.28 + 0.1 * Math.sin(t * 3);
    }
    b.outline.material.opacity = damp(b.outline.material.opacity, targetOp, 10, dt);
    b.outline.material.color.setHex(b.sealed ? 0x34d399 : 0x22d3ee);
  }

  let padGlow = 0.25;
  stations.update = (dt, t) => {
    const fp = stations.fp;
    updateBalance(dt, t);
    updatePh(dt, t);
    updateUv(dt, t);
    updateTerminal(dt, t);
    updateShelves(dt, t);
    updateCrates(dt, t);
    updateBox(dt, t);

    const trayList = game.state.bottles.filter((b) => b.contents && b.contents.volume > 0.2);
    const hiddenUid = fp?.hold?.kind === 'shippingBottle' ? fp.hold.bottleUid : null;
    const sig = `${trayList.map((b) => `${b.uid}|${b.label ? JSON.stringify(b.label) : ''}|${b.contents.volume.toFixed(1)}`).join('||')}##${boxState.bottleUid || ''}##${hiddenUid || ''}`;
    if (sig !== traySig) rebuildTray();

    const padHot =
      (fp?.hold?.kind === 'box' && fp.placeTarget?.surface?.kind === 'pad') ||
      (fp?.hoveredDesc?.kind === 'shippingBox' && boxState.sealed && boxState.onPad);
    padGlow = damp(padGlow, padHot ? 1.15 : 0.28, 8, dt);
    padStripes.emissiveIntensity = padGlow + (padHot ? 0.2 * Math.sin(t * 7) : 0);
    stations.padCornerMat.emissiveIntensity = 0.4 + padGlow * 0.5;
  };

  stations.reset = () => {
    stations._invSig = '';
    crateSig = '';
    traySig = '';
    crateSig = '__force__';
    rebuildCrates();
    resetBox();
    for (const e of [...looseReagents]) {
      looseRoot.remove(e.group);
      e.outline?.material?.dispose?.();
    }
    looseReagents = [];
    for (const c of crates) cratesRoot.remove(c.group);
    crates = [];
    crateSig = '';
    traySig = '';
    balanceState.tare = 0;
    phState.calT = 0;
    phState.calibrated = false;
    uvState.lidOpen = false;
    stations._balVessel = null;
    stations._balRawMass = 0;
  };

  // initial signatures forced
  stations._invSig = null;
  return stations;
}
