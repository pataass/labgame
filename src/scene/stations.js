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
import { brandPlate, getBadge } from './brandLogos.js';
import {
  MAT,
  boxMesh,
  sharedBoxGeo,
  sharedCylGeo,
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
const UP = new THREE.Vector3(0, 1, 0);

/* ------------------------------------------------------------------ */
/*  Screen painters                                                    */
/* ------------------------------------------------------------------ */

function drawBalanceScreen(ctx, W, H, d) {
  ctx.fillStyle = d.on ? '#03151b' : '#04090c';
  ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = d.on ? 'rgba(34,211,238,0.65)' : 'rgba(34,211,238,0.2)';
  ctx.lineWidth = 4;
  ctx.strokeRect(4, 4, W - 8, H - 8);
  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'left';
  ctx.font = '600 15px Consolas, monospace';
  ctx.fillStyle = d.on ? '#22d3ee' : '#155e75';
  ctx.fillText('ANALYTICAL · 0.1 mg', 14, 28);
  ctx.textAlign = 'right';
  ctx.font = '700 54px Consolas, monospace';
  ctx.fillStyle = d.on ? '#e0fbff' : '#164e63';
  ctx.fillText(d.reading, W - 34, H - 36);
  ctx.font = '600 18px Consolas, monospace';
  ctx.fillText('g', W - 14, H - 38);
  ctx.textAlign = 'left';
  ctx.fillStyle = d.on ? '#34d399' : '#334155';
  ctx.font = '600 14px Consolas, monospace';
  ctx.fillText(d.status, 14, H - 16);
  ctx.fillStyle = d.on ? '#f59e0b' : '#3f2a08';
  ctx.fillText('TARE 0.0', 132, H - 16);
}

function drawPhScreen(ctx, W, H, d) {
  ctx.fillStyle = d.on ? '#031318' : '#04090c';
  ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = d.on ? 'rgba(34,211,238,0.6)' : 'rgba(34,211,238,0.2)';
  ctx.lineWidth = 4;
  ctx.strokeRect(4, 4, W - 8, H - 8);
  ctx.textBaseline = 'alphabetic';
  ctx.font = '600 14px Consolas, monospace';
  ctx.fillStyle = d.on ? '#22d3ee' : '#155e75';
  ctx.fillText('pH / mV BENCH METER', 14, 26);
  ctx.fillStyle = d.on ? '#e0fbff' : '#164e63';
  ctx.font = '700 56px Consolas, monospace';
  ctx.textAlign = 'right';
  ctx.fillText(d.reading, W - 16, H - 38);
  ctx.font = '600 15px Consolas, monospace';
  ctx.fillStyle = d.on ? '#34d399' : '#334155';
  ctx.textAlign = 'left';
  ctx.fillText(d.status, 14, H - 16);
  ctx.textAlign = 'right';
  ctx.fillStyle = d.on ? '#fbbf24' : '#3f2a08';
  ctx.fillText(d.mode, W - 16, H - 16);
}

function drawUvScreen(ctx, W, H, d) {
  ctx.fillStyle = d.on ? '#03141a' : '#04090c';
  ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = d.on ? 'rgba(34,211,238,0.6)' : 'rgba(34,211,238,0.2)';
  ctx.lineWidth = 4;
  ctx.strokeRect(4, 4, W - 8, H - 8);
  ctx.textBaseline = 'alphabetic';
  ctx.font = '600 14px Consolas, monospace';
  ctx.fillStyle = d.on ? '#22d3ee' : '#155e75';
  ctx.fillText('UV-VIS · 540 nm', 14, 26);
  ctx.fillStyle = d.on ? '#e0fbff' : '#164e63';
  ctx.font = '700 46px Consolas, monospace';
  ctx.fillText(d.reading, 14, H - 42);
  ctx.font = '600 14px Consolas, monospace';
  ctx.fillStyle = d.on ? '#34d399' : '#334155';
  ctx.fillText(d.status, 14, H - 16);
  ctx.fillStyle = d.on ? '#f59e0b' : '#3f2a08';
  ctx.textAlign = 'right';
  ctx.fillText(d.lid ? 'LID OPEN' : 'LID CLOSED', W - 14, H - 16);
}

function drawTerminalScreen(ctx, W, H, d) {
  ctx.fillStyle = '#041016';
  ctx.fillRect(0, 0, W, H);
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, 'rgba(6,182,212,0.14)');
  g.addColorStop(1, 'rgba(6,182,212,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = 'rgba(34,211,238,0.45)';
  ctx.lineWidth = 4;
  ctx.strokeRect(5, 5, W - 10, H - 10);

  ctx.textBaseline = 'alphabetic';
  ctx.textAlign = 'left';
  ctx.font = '800 24px "Segoe UI", Arial, sans-serif';
  ctx.fillStyle = '#e6f6fb';
  ctx.fillText('CHEM', 16, 40);
  ctx.fillStyle = '#f59e0b';
  ctx.fillText('WORKS', 16 + ctx.measureText('CHEM').width, 40);
  ctx.font = '600 11px Consolas, monospace';
  ctx.fillStyle = '#22d3ee';
  ctx.textAlign = 'right';
  ctx.fillText(d.clock, W - 16, 24);
  ctx.fillStyle = '#64818d';
  ctx.fillText('SUPPLIER STORE', W - 16, 42);

  ctx.strokeStyle = 'rgba(34,211,238,0.25)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(16, 58);
  ctx.lineTo(W - 16, 58);
  ctx.stroke();

  const cells = [
    ['BUDGET', d.budget, '#f59e0b'],
    ['CONTRACTS', d.contracts, '#e2f4f8'],
    ['DELIVERIES', d.deliveries, '#22d3ee'],
    ['CART', d.cart, '#e2f4f8'],
  ];
  cells.forEach(([k, v, color], i) => {
    const x = 16 + (i % 2) * (W / 2 - 8);
    const y = 84 + Math.floor(i / 2) * 50;
    ctx.textAlign = 'left';
    ctx.font = '600 11px Consolas, monospace';
    ctx.fillStyle = '#5f7c88';
    ctx.fillText(k, x, y);
    ctx.font = '700 24px Consolas, monospace';
    ctx.fillStyle = color;
    ctx.fillText(String(v), x, y + 24);
  });

  const pulse = 0.55 + 0.45 * Math.sin(d.t * 4);
  ctx.fillStyle = d.hovered ? '#f59e0b' : `rgba(245,158,11,${0.45 + pulse * 0.35})`;
  ctx.fillRect(16, H - 36, W - 32, 22);
  ctx.fillStyle = '#0b1015';
  ctx.font = '700 13px Consolas, monospace';
  ctx.textAlign = 'center';
  ctx.fillText('[E] OPEN SUPPLIER STORE & CONTRACTS', W / 2, H - 21);
}

function drawTag(ctx, W, H, text, sub, accent = '#22d3ee') {
  ctx.fillStyle = '#e9eef2';
  ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = '#0b1015';
  ctx.lineWidth = 4;
  ctx.strokeRect(2, 2, W - 4, H - 4);
  ctx.fillStyle = accent;
  ctx.fillRect(0, 0, W, 8);
  ctx.fillStyle = '#0b1015';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '700 26px "Segoe UI", Arial, sans-serif';
  ctx.fillText(text, W / 2, H / 2 - (sub ? 8 : 0), W - 16);
  if (sub) {
    ctx.font = '600 17px Consolas, monospace';
    ctx.fillStyle = '#475569';
    ctx.fillText(sub, W / 2, H / 2 + 18);
  }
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

    g.add(boxMesh(0.34, 0.12, 0.32, MAT.deviceBody, 0, 0.06, 0, true));
    g.add(boxMesh(0.36, 0.014, 0.34, MAT.deviceTrim, 0, 0.007, 0));
    g.add(boxMesh(0.30, 0.01, 0.03, MAT.deviceAccent, 0, 0.125, 0.14));
    const balOutline = edgesOutline(0.36, 0.12, 0.34, 0.06);
    g.add(balOutline);

    // draft shield
    const shield = new THREE.Group();
    shield.position.y = 0.12;
    const shGlass = MAT.glassShield;
    shield.add(boxMesh(0.25, 0.15, 0.012, shGlass, 0, 0.075, 0.12));
    shield.add(boxMesh(0.25, 0.15, 0.012, shGlass, 0, 0.075, -0.12));
    shield.add(boxMesh(0.012, 0.15, 0.24, shGlass, 0.12, 0.075, 0));
    shield.add(boxMesh(0.012, 0.15, 0.24, shGlass, -0.12, 0.075, 0));
    shield.add(boxMesh(0.26, 0.012, 0.26, shGlass, 0, 0.15, 0));
    g.add(shield);

    const pan = new THREE.Mesh(sharedCylGeo(0.082, 0.082, 0.012, 24), MAT.deviceTrim);
    pan.position.set(0, BAL.panY - 0.006, 0);
    pan.castShadow = true;
    pan.receiveShadow = true;
    g.add(pan);
    g.add(boxMesh(0.05, 0.03, 0.05, MAT.deviceAccent, 0, 0.138, 0));
    // Reachable pick volume covering the draft shield so aiming at the balance
    // while carrying a vessel always targets the pan.
    const panHitMat = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, colorWrite: false });
    const panHit = boxMesh(0.36, 0.2, 0.34, panHitMat, 0, 0.17, 0);
    g.add(panHit);
    lab.addSurface({
      id: 'balancePan',
      kind: 'pan',
      label: 'analytical balance',
      mesh: panHit,
      y: BAL.panY,
      bounds: { minX: BAL.x - 0.07, maxX: BAL.x + 0.07, minZ: BAL.z - 0.07, maxZ: BAL.z + 0.07 },
    });

    const screen = createScreen({ width: 256, height: 128, planeW: 0.21, planeH: 0.105, draw: drawBalanceScreen });
    screen.mesh.position.set(0, 0.066, 0.163);
    g.add(screen.mesh);
    const bezel = boxMesh(0.23, 0.12, 0.012, MAT.deviceAccent, 0, 0.066, 0.158);
    g.add(bezel);

    // Machine badge on the balance front
    const balBadgeTex = brandPlate('Sartorius', 'ANALYTICAL BALANCE', 'READABILITY 0.1 MG');
    if (balBadgeTex) {
      const balBadgeMat = new THREE.MeshStandardMaterial({
        map: balBadgeTex,
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
      });
      const balBadge = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.09), balBadgeMat);
      balBadge.position.set(0, 0.105, 0.17);
      g.add(balBadge);
    }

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
    g.add(boxMesh(0.20, 0.15, 0.14, MAT.deviceBody, 0, 0.075, 0, true));
    g.add(boxMesh(0.21, 0.012, 0.15, MAT.deviceTrim, 0, 0.006, 0));
    const outline = edgesOutline(0.21, 0.15, 0.15, 0.08);
    g.add(outline);

    // probe arm reaching toward the sample zone on the bench
    g.add(boxMesh(0.03, 0.26, 0.03, MAT.deviceTrim, 0.06, 0.13, 0.03));
    g.add(boxMesh(0.03, 0.025, 0.38, MAT.deviceTrim, 0.06, 0.29, 0.2));
    const probe = new THREE.Mesh(sharedCylGeo(0.011, 0.006, 0.2, 10), MAT.deviceTrim);
    probe.position.set(0.06, 0.19, 0.36);
    g.add(probe);
    g.add(boxMesh(0.028, 0.02, 0.028, MAT.cyanEmissive, 0.06, 0.298, 0.3));

    const screen = createScreen({ width: 256, height: 128, planeW: 0.165, planeH: 0.085, draw: drawPhScreen });
    screen.mesh.position.set(0, 0.09, 0.073);
    g.add(screen.mesh);
    g.add(boxMesh(0.178, 0.098, 0.01, MAT.deviceAccent, 0, 0.09, 0.069));
    // sample cup ring marker on the bench
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.105, 0.004, 6, 36), MAT.cyanEmissive);
    ring.rotation.x = Math.PI / 2;
    ring.position.set(0.06, 0.006, 0.36);
    g.add(ring);

    // Machine badge on the pH meter front
    const phBadgeTex = brandPlate('Hanna Instruments', 'pH METER', 'pH 0–14');
    if (phBadgeTex) {
      const phBadgeMat = new THREE.MeshStandardMaterial({
        map: phBadgeTex,
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
      });
      const phBadge = new THREE.Mesh(new THREE.PlaneGeometry(0.13, 0.075), phBadgeMat);
      phBadge.position.set(0, 0.14, 0.076);
      g.add(phBadge);
    }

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
    stations.ph = { group: g, outline, desc, screen, probePoint: new THREE.Vector3(PH.x + 0.06, 0, PH.z + 0.36), calT: 0, force: true, hover: 0, calibrated: false };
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
    g.add(boxMesh(0.28, 0.14, 0.26, MAT.deviceBody, 0, 0.07, 0, true));
    g.add(boxMesh(0.29, 0.012, 0.27, MAT.deviceTrim, 0, 0.006, 0));
    const outline = edgesOutline(0.29, 0.14, 0.27, 0.075);
    g.add(outline);
    // sample well
    g.add(boxMesh(0.07, 0.02, 0.07, MAT.deviceAccent, 0, 0.142, 0.06));
    g.add(boxMesh(0.05, 0.008, 0.05, MAT.cyanEmissive, 0, 0.15, 0.06));
    // hinged lid
    const lidPivot = new THREE.Group();
    lidPivot.position.set(0, 0.148, -0.13);
    const lid = boxMesh(0.29, 0.026, 0.25, MAT.deviceTrim, 0, 0.012, 0.125, true);
    lidPivot.add(lid);
    lidPivot.add(boxMesh(0.09, 0.02, 0.03, MAT.deviceBody, 0, 0.036, 0.23));
    g.add(lidPivot);

    const screen = createScreen({ width: 256, height: 128, planeW: 0.18, planeH: 0.09, draw: drawUvScreen });
    screen.mesh.position.set(0, 0.078, 0.134);
    g.add(screen.mesh);
    g.add(boxMesh(0.194, 0.104, 0.01, MAT.deviceAccent, 0, 0.078, 0.13));

    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.095, 0.004, 6, 36), MAT.cyanEmissive);
    ring.rotation.x = Math.PI / 2;
    ring.position.set(0, 0.006, 0.28);
    g.add(ring);

    // Machine badge on the UV-Vis front
    const uvBadgeTex = brandPlate('Shimadzu', 'UV-VIS', '540 NM');
    if (uvBadgeTex) {
      const uvBadgeMat = new THREE.MeshStandardMaterial({
        map: uvBadgeTex,
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
      });
      const uvBadge = new THREE.Mesh(new THREE.PlaneGeometry(0.17, 0.095), uvBadgeMat);
      uvBadge.position.set(0, 0.13, 0.138);
      g.add(uvBadge);
    }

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
    const uprightMat = MAT.shelfMetal;
    const boardMat = MAT.shelfBoard;
    for (const z of [-0.92, 0.64]) {
      root.add(boxMesh(0.34, 2.12, 0.05, uprightMat, -3.94, 0.14, z, true));
    }
    root.add(boxMesh(0.03, 2.12, 1.52, boardMat, -4.105, 0.14, -0.14));
    const boardY = [1.02, 0.56, 0.10];
    for (const y of boardY) {
      root.add(boxMesh(0.42, 0.035, 1.56, boardMat, -3.91, y, -0.14, true));
      root.add(boxMesh(0.014, 0.014, 1.5, MAT.cyanEmissive, -3.7, y - 0.024, -0.14));
      root.add(boxMesh(0.02, 0.045, 1.56, MAT.shelfMetal, -3.7, y, -0.14));
    }
    const sign = new THREE.Mesh(
      new THREE.PlaneGeometry(1.25, 0.15),
      new THREE.MeshBasicMaterial({
        map: makeCanvasTexture('station-sign-shelf', 768, 96, (c, w, h) => {
          c.fillStyle = '#0c1319';
          c.fillRect(0, 0, w, h);
          c.strokeStyle = '#22d3ee';
          c.lineWidth = 4;
          c.strokeRect(3, 3, w - 6, h - 6);
          c.fillStyle = '#e6f4fa';
          c.font = '800 40px "Segoe UI", Arial, sans-serif';
          c.textAlign = 'left';
          c.textBaseline = 'middle';
          c.fillText('STOCKROOM', 24, h / 2 + 2);
          c.fillStyle = '#5f7c88';
          c.font = '600 18px Consolas, monospace';
          c.textAlign = 'right';
          c.fillText('GLASSWARE · REAGENTS · [E]', w - 24, h / 2 + 2);
        }),
      })
    );
    sign.position.set(-3.715, 1.26, -0.14);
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
    const tex = makeCanvasTexture(`tag:${key}:${text}:${sub || ''}`, 256, 128, (c, w, h) => drawTag(c, w, h, text, sub));
    const m = new THREE.Mesh(new THREE.PlaneGeometry(0.175, 0.062), new THREE.MeshBasicMaterial({ map: tex }));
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

    g.add(boxMesh(0.22, 0.018, 0.15, MAT.deviceBody, 0, 0.009, 0.0, true));
    g.add(boxMesh(0.045, 0.1, 0.045, MAT.deviceTrim, 0, 0.065, -0.02));
    g.add(boxMesh(0.46, 0.30, 0.04, MAT.deviceBody, 0, 0.245, -0.03, true));
    g.add(boxMesh(0.47, 0.025, 0.045, MAT.deviceTrim, 0, 0.39, -0.03));
    const screen = createScreen({ width: 320, height: 200, planeW: 0.40, planeH: 0.25, draw: drawTerminalScreen });
    screen.mesh.position.set(0, 0.245, -0.008);
    g.add(screen.mesh);
    // keyboard & mouse
    g.add(boxMesh(0.36, 0.018, 0.12, MAT.deviceBody, 0, 0.011, 0.2, true));
    g.add(boxMesh(0.33, 0.006, 0.095, MAT.deviceAccent, 0, 0.022, 0.2));
    g.add(boxMesh(0.05, 0.02, 0.075, MAT.deviceBody, 0.24, 0.011, 0.2));
    const outline = edgesOutline(0.47, 0.31, 0.055, 0.245);
    outline.position.z = -0.03;
    g.add(outline);

    // tower under the desk
    const tower = boxMesh(0.16, 0.34, 0.36, MAT.deviceBody, -2.0, FLOOR_Y + 0.17, -0.86, true);
    root.add(tower);
    root.add(boxMesh(0.006, 0.09, 0.012, MAT.cyanEmissive, -1.917, FLOOR_Y + 0.27, -0.9));
    root.add(boxMesh(0.006, 0.03, 0.04, MAT.amberEmissive, -1.917, FLOOR_Y + 0.19, -0.86));

    // Machine badge on the terminal front
    const termBadgeTex = getBadge('station');
    if (termBadgeTex) {
      const termBadgeMat = new THREE.MeshStandardMaterial({
        map: termBadgeTex,
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
      });
      const termBadge = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.19), termBadgeMat);
      termBadge.position.set(0, 0.395, -0.008);
      g.add(termBadge);
    }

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

    // glowing amber perimeter strips
    padStripes = MAT.padStripe.clone();
    padStripes.emissiveIntensity = 0.25;
    const y = FLOOR_Y + 0.011;
    const cy = 3.95;
    root.add(boxMesh(1.3, 0.02, 0.045, padStripes, 0.65, y, cy - 0.36));
    root.add(boxMesh(1.3, 0.02, 0.045, padStripes, 0.65, y, cy + 0.36));
    root.add(boxMesh(0.045, 0.02, 0.72, padStripes, 0.0, y, cy));
    root.add(boxMesh(0.045, 0.02, 0.72, padStripes, 1.3, y, cy));
    // corner brackets
    const cornerMat = MAT.padStripe.clone();
    cornerMat.emissiveIntensity = 0.5;
    for (const [cx, cz] of [[0.02, 3.61], [1.28, 3.61], [0.02, 4.29], [1.28, 4.29]]) {
      root.add(boxMesh(0.14, 0.022, 0.04, cornerMat, cx, y + 0.002, cz));
      root.add(boxMesh(0.04, 0.022, 0.14, cornerMat, cx, y + 0.002, cz));
    }
    stations.padCornerMat = cornerMat;
  }

  // packaging desk decor: tape roll + spare tape gun + label roll
  {
    const roll = new THREE.Mesh(new THREE.TorusGeometry(0.055, 0.022, 10, 24), MAT.tape.clone());
    roll.material.opacity = 1;
    roll.material.color.setHex(0xd8c7a2);
    roll.rotation.x = Math.PI / 2;
    roll.position.set(-3.82, 0.025, 1.88);
    root.add(roll);
    root.add(boxMesh(0.26, 0.012, 0.2, MAT.paper, -3.72, 0.008, 1.02));
    root.add(boxMesh(0.2, 0.012, 0.16, MAT.paper, -3.78, 0.021, 1.06));
    const deskLight = boxMesh(0.03, 0.012, 0.03, MAT.cyanEmissive, -2.7, 0.008, 2.05);
    root.add(deskLight);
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
  const trayRoot = new THREE.Group();
  trayRoot.name = 'bottle-tray';
  root.add(trayRoot);
  root.add(boxMesh(0.26, 0.02, 0.92, MAT.shelfBoard, -3.04, 0.01, 1.5));
  root.add(boxMesh(0.28, 0.045, 0.03, MAT.shelfMetal, -3.04, 0.022, 1.03));
  root.add(boxMesh(0.28, 0.045, 0.03, MAT.shelfMetal, -3.04, 0.022, 1.97));
  root.add(boxMesh(0.03, 0.045, 0.09, MAT.paper, -2.73, 0.02, 1.98));
  let trayBottles = [];
  let traySig = '';
  const TRAY_Z = [1.16, 1.3, 1.44, 1.58, 1.72, 1.86];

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
      status: vessel ? 'STABLE' : 'NO VESSEL',
    };
    b.screen.redraw(data);
    b.screen.material.emissiveIntensity = 0.25 + b.hover * 0.9;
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
    let status = 'DIP PROBE IN SAMPLE';
    let mode = p.calibrated ? 'pH' : 'UNCAL';
    if (p.calT > 0) {
      reading = p.calT > 1.2 ? '7.00' : p.calT > 0.5 ? '4.01' : 'OK';
      status = 'CALIBRATING';
      mode = 'CAL';
    } else if (vessel && vessel.contents) {
      const a = vessel.analysis || analyzeContents(vessel.contents);
      reading = a.pH.toFixed(2);
      status = shortName(vessel.def);
      mode = 'pH';
    }
    p.screen.redraw({ on: p.hover > 0.2, reading, status, mode });
    p.screen.material.emissiveIntensity = 0.25 + p.hover * 0.9;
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
    let status = 'CLOSED · [E] OPEN LID';
    if (u.lidOpen) {
      if (vessel && vessel.contents) {
        reading = `ABS ${uvAbsorbance(vessel).toFixed(3)}`;
        status = `READING ${shortName(vessel.def)}`;
      } else {
        reading = '—';
        status = 'INSERT SAMPLE AT PORT';
      }
    }
    u.screen.redraw({ on: u.hover > 0.2 || u.lidOpen, reading, status, lid: u.lidOpen });
    u.screen.material.emissiveIntensity = 0.25 + u.hover * 0.9;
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
      budget: game.sandbox ? 'NO LIMIT' : formatMoney(s.budget),
      contracts: s.contracts.active.length,
      deliveries: s.deliveries.length,
      cart: cartCount,
      hovered: hovering,
      t: Math.round(t * 4) / 4,
    });
    terminal.screen.material.emissiveIntensity = 0.45 + terminal.hover * 0.9;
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
