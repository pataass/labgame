import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { createGlassware, MATERIALS, setGlassEnvironment } from './glassware.js';
import { ITEMS } from '../data/catalog.js';
import { sharedBoxGeo, boxMesh, makeCanvasTexture, MAT } from './labVisuals.js';

const FLOOR_Y = -0.92;
const CEIL_Y = 3.5; // clears a full-size fractionating setup on the bench
const ROOM = { minX: -4.15, maxX: 4.15, minZ: -1.07, maxZ: 4.45 };
const EYE = 1.62;

/* Shared procedural textures --------------------------------------- */

let benchTexCache = null;
function makeBenchTexture() {
  if (benchTexCache) return benchTexCache;
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 512;
  const ctx = c.getContext('2d');
  const grad = ctx.createLinearGradient(0, 0, 1024, 512);
  grad.addColorStop(0, '#151b22');
  grad.addColorStop(0.5, '#10151b');
  grad.addColorStop(1, '#141a21');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 512);
  for (let i = 0; i < 11000; i++) {
    const a = Math.random() * 0.05;
    ctx.fillStyle = Math.random() > 0.5 ? `rgba(200,225,255,${a})` : `rgba(0,0,0,${a})`;
    ctx.fillRect(Math.random() * 1024, Math.random() * 512, 1 + Math.random() * 2, 1 + Math.random() * 2);
  }
  ctx.strokeStyle = 'rgba(120, 170, 200, 0.05)';
  ctx.lineWidth = 1;
  for (let x = 0; x <= 1024; x += 64) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 512);
    ctx.stroke();
  }
  for (let y = 0; y <= 512; y += 64) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(1024, y);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  benchTexCache = tex;
  return tex;
}

function makePackTexture() {
  return makeCanvasTexture('pack-wood-tex', 512, 512, (ctx, w, h) => {
    ctx.fillStyle = '#2a2f36';
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 60; i++) {
      const y = Math.random() * h;
      ctx.strokeStyle = `rgba(${Math.random() > 0.5 ? '255,235,200' : '0,0,0'},${0.03 + Math.random() * 0.05})`;
      ctx.lineWidth = 1 + Math.random() * 2;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.bezierCurveTo(w * 0.3, y + (Math.random() - 0.5) * 18, w * 0.7, y + (Math.random() - 0.5) * 18, w, y);
      ctx.stroke();
    }
    for (let i = 0; i < 6; i++) {
      const x = (i / 6) * w;
      ctx.strokeStyle = 'rgba(0,0,0,0.18)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x + 30, 0);
      ctx.lineTo(x + 30, h);
      ctx.stroke();
    }
  });
}

function floorDecal(text, sub, color = '#f59e0b', w = 1.5, d = 0.8) {
  const tex = makeCanvasTexture(`floor:${text}:${sub}`, 512, 256, (ctx, cw, ch) => {
    ctx.clearRect(0, 0, cw, ch);
    ctx.strokeStyle = color;
    ctx.globalAlpha = 0.55;
    ctx.lineWidth = 8;
    ctx.setLineDash([26, 16]);
    ctx.strokeRect(12, 12, cw - 24, ch - 24);
    ctx.setLineDash([]);
    ctx.globalAlpha = 0.85;
    ctx.fillStyle = color;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '800 86px "Segoe UI", Arial, sans-serif';
    ctx.fillText(text, cw / 2, ch / 2 - 14);
    if (sub) {
      ctx.font = '600 30px Consolas, monospace';
      ctx.globalAlpha = 0.7;
      ctx.fillText(sub, cw / 2, ch / 2 + 54);
    }
  });
  tex.anisotropy = 8;
  const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false, opacity: 0.72 });
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, d), mat);
  mesh.rotation.x = -Math.PI / 2;
  mesh.renderOrder = 0;
  return mesh;
}

function signTexture() {
  return makeCanvasTexture('wall-sign', 1024, 160, (ctx, w, h) => {
    ctx.fillStyle = '#0b1015';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#1e2a35';
    ctx.lineWidth = 6;
    ctx.strokeRect(4, 4, w - 8, h - 8);
    ctx.textBaseline = 'middle';
    ctx.font = '800 72px "Segoe UI", Arial, sans-serif';
    ctx.fillStyle = '#e6eef6';
    ctx.fillText('CHEM', 70, 80);
    ctx.fillStyle = '#f59e0b';
    const split = 70 + ctx.measureText('CHEM').width;
    ctx.fillText('WORKS', split, 80);
    const x = split + ctx.measureText('WORKS').width + 40;
    const right = w - 50;
    ctx.fillStyle = '#8494a4';
    ctx.font = '600 24px Consolas, monospace';
    ctx.fillText('CONTRACT ANALYTICAL LABORATORY', x, 56, right - x);
    ctx.fillText('BAY 01', x, 106);
    ctx.fillStyle = '#06b6d4';
    ctx.fillRect(x + 100, 104, right - x - 150, 5);
    ctx.fillStyle = '#22d3ee';
    ctx.beginPath();
    ctx.arc(right - 14, 106, 12, 0, Math.PI * 2);
    ctx.fill();
  });
}

/** What the glass reflects: a dark room with a few softboxes, for clean narrow highlights. */
export function glassStudio() {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0b0e11);
  const panel = (w, h, x, y, z, level) => {
    const mat = new THREE.MeshBasicMaterial({ side: THREE.DoubleSide });
    mat.color.setScalar(level);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
    m.position.set(x, y, z);
    m.lookAt(0, 0, 0);
    scene.add(m);
  };
  // Side strips reflect near the edges of a round piece and leave the printed front clear.
  panel(1.5, 7, -6, 2, -1.2, 9);
  panel(0.7, 7, 6.5, 2, -0.6, 7);
  panel(5, 2.5, 0, 8, 1, 6);
  panel(1, 5, 4, 1.5, -6, 4);
  panel(1, 5, -5, 1.5, -5, 4);
  return scene;
}

export class LabScene {
  constructor(container) {
    this.container = container;
    this.clock = new THREE.Clock();
    this.FLOOR_Y = FLOOR_Y;
    this.EYE = EYE;
    this.roomBounds = { ...ROOM };
    this.colliders = [];
    this.surfaces = [];
    this.interactables = [];
    this.controls = null;
    this.fp = null;
    this.hold = null;
    this.stations = null;

    this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.domElement.setAttribute('aria-label', 'CHEMWORKS first-person 3D laboratory');
    container.appendChild(this.renderer.domElement);

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x0a0d11);
    this.scene.fog = new THREE.Fog(0x0a0d11, 8, 20);

    this.camera = new THREE.PerspectiveCamera(64, 1, 0.03, 60);
    this.camera.position.set(0.25, FLOOR_Y + EYE, 2.75);
    this.camera.rotation.order = 'YXZ';
    this.camera.rotation.set(-0.12, 0, 0);
    this.scene.add(this.camera);

    this._setupEnvironment();
    this._setupLights();
    this._buildRoom();

    this._onResize = () => this.resize();
    this._resizeObserver = new ResizeObserver(this._onResize);
    this._resizeObserver.observe(container);
    window.addEventListener('resize', this._onResize);
    this.resize();
  }

  _setupEnvironment() {
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    const room = new RoomEnvironment();
    this._envRT = pmrem.fromScene(room, 0.04);
    this.scene.environment = this._envRT.texture;
    if ('environmentIntensity' in this.scene) this.scene.environmentIntensity = 0.8;
    if (room.dispose) room.dispose();
    const studio = glassStudio();
    this._glassRT = pmrem.fromScene(studio, 0.01);
    setGlassEnvironment(this._glassRT.texture);
    pmrem.dispose();
  }

  _setupLights() {
    this.scene.add(new THREE.HemisphereLight(0x9ccfff, 0x0b0e12, 0.68));

    const key = new THREE.SpotLight(0xfff0dc, 140, 18, 0.82, 0.6, 1.5);
    key.position.set(1.8, 3.1, 2.6);
    key.target.position.set(0, 0.2, 0.6);
    key.castShadow = true;
    key.shadow.mapSize.set(2048, 2048);
    key.shadow.bias = -0.0005;
    key.shadow.camera.near = 0.4;
    key.shadow.camera.far = 12;
    this.scene.add(key);
    this.scene.add(key.target);

    const leftKey = new THREE.SpotLight(0xd8ecff, 70, 12, 0.95, 0.85, 1.7);
    leftKey.position.set(-2.9, 2.9, 1.9);
    leftKey.target.position.set(-2.9, 0, 0.8);
    this.scene.add(leftKey);
    this.scene.add(leftKey.target);

    const rim = new THREE.SpotLight(0x66d9ee, 55, 12, 0.8, 0.65, 1.7);
    rim.position.set(-2.2, 2.3, -1.0);
    rim.target.position.set(0, 0.4, 0.4);
    this.scene.add(rim);
    this.scene.add(rim.target);

    const fill = new THREE.PointLight(0xcfe8ff, 10, 8, 2);
    fill.position.set(0.9, 1.7, 1.6);
    this.scene.add(fill);

    const amber = new THREE.PointLight(0xf59e0b, 5, 5, 2);
    amber.position.set(-1.45, 0.8, -0.35);
    this.scene.add(amber);

    const cyan = new THREE.PointLight(0x06b6d4, 5, 5, 2);
    cyan.position.set(1.6, 0.9, -0.45);
    this.scene.add(cyan);

    const underGlow = new THREE.PointLight(0x06b6d4, 2.4, 3.5, 2);
    underGlow.position.set(0.5, -0.45, 0.85);
    this.scene.add(underGlow);
  }

  /* Surface & collider registration -------------------------------- */

  addCollider(minX, maxX, minZ, maxZ, tag = '') {
    const c = { minX, maxX, minZ, maxZ, tag };
    this.colliders.push(c);
    return c;
  }

  addSurface(surface) {
    if (surface.mesh) surface.mesh.userData.surface = surface;
    this.surfaces.push(surface);
    return surface;
  }

  surfaceById(id) {
    return this.surfaces.find((s) => s.id === id) || null;
  }

  _buildRoom() {
    const room = new THREE.Group();
    room.name = 'lab-room';

    // ---- floor ----
    const floorMat = new THREE.MeshStandardMaterial({ color: 0x0d1116, roughness: 0.86, metalness: 0.08 });
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(24, 24), floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = FLOOR_Y;
    floor.receiveShadow = true;
    room.add(floor);
    const grid = new THREE.GridHelper(24, 60, 0x1c3440, 0x121a21);
    grid.position.y = FLOOR_Y + 0.005;
    grid.material.transparent = true;
    grid.material.opacity = 0.4;
    room.add(grid);

    // ---- walls ----
    const wallMat = new THREE.MeshStandardMaterial({ color: 0x0e141a, roughness: 0.88, metalness: 0.06 });
    const wallH = CEIL_Y - FLOOR_Y;
    const wallY = FLOOR_Y + wallH / 2;
    const back = new THREE.Mesh(sharedBoxGeo(8.5, wallH, 0.1), wallMat);
    back.position.set(0, wallY, -1.12);
    back.receiveShadow = true;
    room.add(back);
    const left = new THREE.Mesh(sharedBoxGeo(0.1, wallH, 5.72), wallMat);
    left.position.set(-4.2, wallY, 1.74);
    room.add(left);
    const right = left.clone();
    right.position.x = 4.2;
    room.add(right);

    // front wall with a door opening (x -2.1 .. -0.7, height 2.1 from floor)
    const doorW = 1.4;
    const doorX = -1.4;
    const doorTop = FLOOR_Y + 2.12;
    const frontLeft = new THREE.Mesh(sharedBoxGeo(2.1, wallH, 0.1), wallMat);
    frontLeft.position.set(-3.15, wallY, 4.5);
    room.add(frontLeft);
    const frontRight = new THREE.Mesh(sharedBoxGeo(4.9, wallH, 0.1), wallMat);
    frontRight.position.set(1.75, wallY, 4.5);
    room.add(frontRight);
    const frontTop = new THREE.Mesh(sharedBoxGeo(doorW, CEIL_Y - doorTop, 0.1), wallMat);
    frontTop.position.set(doorX, doorTop + (CEIL_Y - doorTop) / 2, 4.5);
    room.add(frontTop);

    // ceiling
    const ceil = new THREE.Mesh(new THREE.PlaneGeometry(8.5, 5.72), new THREE.MeshStandardMaterial({ color: 0x0a0e12, roughness: 0.95 }));
    ceil.rotation.x = Math.PI / 2;
    ceil.position.set(0, CEIL_Y, 1.74);
    room.add(ceil);

    // light fixtures (emissive strips, no extra lights)
    const fixtureMat = new THREE.MeshBasicMaterial({ color: 0xfff4df });
    for (const x of [-2.4, 0, 2.4]) {
      const housing = boxMesh(1.5, 0.06, 0.24, MAT.deviceBody, x, CEIL_Y - 0.035, 1.7);
      room.add(housing);
      const strip = boxMesh(1.36, 0.02, 0.14, fixtureMat, x, CEIL_Y - 0.075, 1.7);
      room.add(strip);
    }

    // wall seams
    const seamMat = new THREE.MeshStandardMaterial({ color: 0x1a222b, roughness: 0.6, metalness: 0.4 });
    for (const y of [0.25, 1.0, 1.75, 2.6]) {
      room.add(boxMesh(8.46, 0.015, 0.02, seamMat, 0, y, -1.065));
    }
    for (const x of [-3.2, -2.15, 1.9, 3.2]) {
      room.add(boxMesh(0.015, wallH - 0.1, 0.02, seamMat, x, wallY, -1.065));
    }
    for (const z of [0.2, 1.9, 3.2]) {
      room.add(boxMesh(0.02, wallH - 0.1, 0.015, seamMat, -4.145, wallY, z));
      room.add(boxMesh(0.02, wallH - 0.1, 0.015, seamMat, 4.145, wallY, z));
    }

    // cyan accent strip on back wall
    room.add(boxMesh(7.8, 0.018, 0.02, MAT.cyanEmissive, 0, 2.08, -1.06));
    room.add(boxMesh(4.6, 0.012, 0.02, MAT.amberEmissive, -1.4, 1.72, -1.06));

    // wall sign
    const sign = new THREE.Mesh(
      new THREE.PlaneGeometry(2.7, 0.42),
      new THREE.MeshBasicMaterial({ map: signTexture() })
    );
    sign.position.set(-0.1, 1.82, -1.055);
    room.add(sign);

    // ---- decorative reagent shelf above synthesis bench ----
    const shelfMat = new THREE.MeshStandardMaterial({ color: 0x1a222b, roughness: 0.5, metalness: 0.4 });
    const decoShelf = boxMesh(2.2, 0.04, 0.24, shelfMat, 0, 1.42, -0.98, true);
    room.add(decoShelf);
    for (const x of [-0.9, 0.9]) {
      room.add(boxMesh(0.04, 0.24, 0.2, seamMat, x, 1.29, -1.0));
    }
    const decoMats = [0x8b5cf6, 0x0ea5e9, 0xf59e0b, 0x10b981, 0xef4444, 0x38bdf8, 0xfbbf24, 0x64748b].map(
      (color) =>
        new THREE.MeshPhysicalMaterial({
          color,
          roughness: 0.16,
          metalness: 0.05,
          transmission: 0.3,
          thickness: 0.1,
          transparent: true,
          opacity: 0.85,
        })
    );
    const decoBodyGeo = new THREE.CylinderGeometry(1, 1, 1, 14);
    const decoNeckGeo = new THREE.CylinderGeometry(0.45, 0.55, 0.05, 12);
    const decoCapGeo = new THREE.CylinderGeometry(0.52, 0.52, 0.028, 12);
    for (let i = 0; i < 8; i++) {
      const x = -0.86 + i * 0.245;
      const h = 0.15 + (i % 3) * 0.03;
      const r = 0.042 + (i % 2) * 0.007;
      const body = new THREE.Mesh(decoBodyGeo, decoMats[i]);
      body.scale.set(r, h, r);
      body.position.set(x, 1.442 + h / 2, -0.96);
      body.castShadow = true;
      room.add(body);
      const neck = new THREE.Mesh(decoNeckGeo, MATERIALS.frost);
      neck.position.set(x, 1.442 + h + 0.025, -0.96);
      neck.scale.set(r / 0.5, 1, r / 0.5);
      room.add(neck);
      const cap = new THREE.Mesh(decoCapGeo, MATERIALS.black);
      cap.position.set(x, 1.442 + h + 0.064, -0.96);
      cap.scale.set((r * 1.06) / 0.52, 1, (r * 1.06) / 0.52);
      room.add(cap);
    }

    // ---- synthesis workbench (keeps original world coordinates: top at y = 0) ----
    const benchMat = new THREE.MeshStandardMaterial({
      map: makeBenchTexture(),
      color: 0xffffff,
      roughness: 0.34,
      metalness: 0.18,
      envMapIntensity: 0.7,
    });
    const top = new THREE.Mesh(new THREE.BoxGeometry(2.95, 0.09, 1.4), benchMat);
    top.position.set(0, -0.045, 0);
    top.receiveShadow = true;
    top.castShadow = true;
    top.userData.benchTop = true;
    room.add(top);
    this.addSurface({
      id: 'bench',
      kind: 'table',
      label: 'Synthesis Workbench',
      mesh: top,
      y: 0,
      bounds: { minX: -1.34, maxX: 1.34, minZ: -0.56, maxZ: 0.56 },
    });

    const trimMat = new THREE.MeshStandardMaterial({ color: 0x2b333d, roughness: 0.3, metalness: 0.9 });
    room.add(boxMesh(2.96, 0.02, 0.025, trimMat, 0, 0.004, 0.705));
    room.add(boxMesh(0.025, 0.02, 1.41, trimMat, -1.48, 0.004, 0));
    room.add(boxMesh(0.025, 0.02, 1.41, trimMat, 1.48, 0.004, 0));
    room.add(boxMesh(2.9, 0.012, 0.012, MAT.amberEmissive, 0, -0.062, 0.712));

    const frameMat = new THREE.MeshStandardMaterial({ color: 0x1b222a, roughness: 0.45, metalness: 0.8 });
    for (const x of [-1.36, 1.36]) {
      for (const z of [-0.58, 0.58]) {
        room.add(boxMesh(0.09, 0.82, 0.09, frameMat, x, -0.5, z));
      }
    }
    room.add(boxMesh(2.82, 0.14, 1.22, frameMat, 0, -0.16, 0));
    room.add(boxMesh(2.7, 0.04, 0.06, frameMat, 0, -0.72, 0.58));
    for (const x of [-0.72, 0.72]) {
      room.add(boxMesh(1.25, 0.26, 0.02, new THREE.MeshStandardMaterial({ color: 0x171d24, roughness: 0.4, metalness: 0.6 }), x, -0.32, 0.615));
      room.add(boxMesh(0.42, 0.022, 0.03, trimMat, x, -0.27, 0.635));
    }
    this.addCollider(-1.5, 1.5, -0.72, 0.72, 'synthesis bench');

    // decorative retort stand on the bench (left rear)
    const stand = createGlassware(ITEMS.retortStand);
    stand.group.position.set(-1.24, 0, -0.34);
    stand.group.rotation.y = 0.35;
    stand.group.scale.setScalar(0.86);
    room.add(stand.group);

    // ---- analytical bench (right side) ----
    const aBench = boxMesh(1.7, 0.09, 1.4, benchMat, 3.2, -0.045, 0, true);
    aBench.userData.benchTop = true;
    room.add(aBench);
    this.addSurface({
      id: 'analyticalBench',
      kind: 'table',
      label: 'Analytical Bench',
      mesh: aBench,
      y: 0,
      bounds: { minX: 2.44, maxX: 3.98, minZ: -0.58, maxZ: 0.58 },
    });
    room.add(boxMesh(1.72, 0.02, 0.025, trimMat, 3.2, 0.004, 0.705));
    room.add(boxMesh(1.72, 0.012, 0.012, MAT.cyanEmissive, 3.2, -0.062, 0.712));
    for (const x of [2.42, 3.98]) {
      for (const z of [-0.58, 0.58]) room.add(boxMesh(0.08, 0.82, 0.08, frameMat, x, -0.5, z));
    }
    room.add(boxMesh(1.56, 0.12, 1.2, frameMat, 3.2, -0.17, 0));
    room.add(boxMesh(1.4, 0.24, 0.02, new THREE.MeshStandardMaterial({ color: 0x171d24, roughness: 0.4, metalness: 0.6 }), 3.2, -0.34, 0.61));
    this.addCollider(2.33, 4.07, -0.72, 0.72, 'analytical bench');

    // ---- packaging desk (left front) ----
    const packTex = makePackTexture();
    const packMat = new THREE.MeshStandardMaterial({ map: packTex, color: 0xffffff, roughness: 0.55, metalness: 0.22, envMapIntensity: 0.6 });
    const pDesk = boxMesh(1.55, 0.09, 1.5, packMat, -3.32, -0.045, 1.45, true);
    pDesk.userData.benchTop = true;
    room.add(pDesk);
    this.addSurface({
      id: 'packDesk',
      kind: 'table',
      label: 'Packaging Desk',
      mesh: pDesk,
      y: 0,
      bounds: { minX: -4.0, maxX: -2.66, minZ: 0.78, maxZ: 2.12 },
    });
    room.add(boxMesh(1.57, 0.02, 0.025, trimMat, -3.32, 0.004, 2.205));
    room.add(boxMesh(1.57, 0.012, 0.012, MAT.amberEmissive, -3.32, -0.062, 2.212));
    for (const x of [-4.0, -2.64]) {
      for (const z of [0.78, 2.12]) room.add(boxMesh(0.08, 0.82, 0.08, frameMat, x, -0.5, z));
    }
    room.add(boxMesh(1.4, 0.12, 1.34, frameMat, -3.32, -0.17, 1.45));
    this.addCollider(-4.1, -2.53, 0.68, 2.23, 'packaging desk');

    // ---- computer desk (stockroom corner, back-left) ----
    const tDesk = boxMesh(0.64, 0.08, 0.48, benchMat, -1.85, -0.04, -0.82, true);
    tDesk.userData.benchTop = true;
    room.add(tDesk);
    for (const x of [-2.14, -1.56]) {
      for (const z of [-1.04, -0.6]) room.add(boxMesh(0.055, 0.84, 0.055, frameMat, x, -0.5, z));
    }
    room.add(boxMesh(0.5, 0.1, 0.36, frameMat, -1.85, -0.16, -0.82));
    this.addCollider(-2.17, -1.53, -1.08, -0.56, 'terminal desk');

    // ---- door (front wall) ----
    const doorMat = new THREE.MeshStandardMaterial({ color: 0x1c252f, roughness: 0.5, metalness: 0.55 });
    const door = boxMesh(doorW - 0.08, 2.08, 0.06, doorMat, doorX, FLOOR_Y + 1.04, 4.43);
    room.add(door);
    room.add(boxMesh(doorW + 0.12, 0.08, 0.14, trimMat, doorX, doorTop + 0.03, 4.44));
    room.add(boxMesh(0.08, 2.12, 0.14, trimMat, doorX - doorW / 2 - 0.02, FLOOR_Y + 1.06, 4.44));
    room.add(boxMesh(0.08, 2.12, 0.14, trimMat, doorX + doorW / 2 + 0.02, FLOOR_Y + 1.06, 4.44));
    room.add(boxMesh(0.24, 0.045, 0.05, trimMat, doorX + 0.48, FLOOR_Y + 1.02, 4.39));
    const doorWin = boxMesh(0.55, 0.5, 0.02, new THREE.MeshStandardMaterial({ color: 0x0b1620, roughness: 0.2, metalness: 0.4, emissive: 0x062430, emissiveIntensity: 0.6 }), doorX, FLOOR_Y + 1.58, 4.4);
    room.add(doorWin);
    const exitSign = new THREE.Mesh(
      new THREE.PlaneGeometry(0.86, 0.2),
      new THREE.MeshBasicMaterial({
        map: makeCanvasTexture('exit-sign', 512, 128, (ctx, w, h) => {
          ctx.fillStyle = '#0c1319';
          ctx.fillRect(0, 0, w, h);
          ctx.strokeStyle = '#f59e0b';
          ctx.lineWidth = 6;
          ctx.strokeRect(4, 4, w - 8, h - 8);
          ctx.fillStyle = '#f59e0b';
          ctx.font = '800 46px Consolas, monospace';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('DELIVERIES · EXIT', w / 2, h / 2 + 2);
        }),
      })
    );
    exitSign.position.set(doorX, doorTop + 0.24, 4.44);
    exitSign.rotation.y = Math.PI;
    room.add(exitSign);

    // ---- floor zone markings ----
    const deco = (text, sub, color, x, z, w, d, rot = Math.PI) => {
      const m = floorDecal(text, sub, color, w, d);
      m.position.set(x, FLOOR_Y + 0.008, z);
      m.rotation.z = rot;
      room.add(m);
    };
    deco('DELIVERY', 'UNPACK ARRIVALS', '#06b6d4', -1.45, 3.7, 1.7, 0.95);
    deco('OUTGOING', 'DROP-OFF PAD', '#f59e0b', 0.65, 3.95, 1.4, 0.72);
    deco('PACKAGING', 'LABEL · BOX · SEAL', '#f59e0b', -1.95, 1.45, 0.9, 1.55, Math.PI / 2);
    deco('ANALYTICAL', 'BALANCE · pH · UV-VIS', '#06b6d4', 3.05, 1.18, 1.6, 0.56, -Math.PI / 2);
    deco('STOCKROOM', 'GLASSWARE · REAGENTS', '#94a3b8', -3.1, 0.18, 1.7, 0.55, Math.PI / 2);

    this.room = room;
    this.scene.add(room);
  }

  resize() {
    const w = this.container.clientWidth;
    const h = this.container.clientHeight;
    if (w < 2 || h < 2) return;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
  }

  ndcFromEvent(event) {
    const rect = this.renderer.domElement.getBoundingClientRect();
    return new THREE.Vector2(
      ((event.clientX - rect.left) / rect.width) * 2 - 1,
      -((event.clientY - rect.top) / rect.height) * 2 + 1
    );
  }

  start(onFrame) {
    this._onFrame = onFrame;
    const loop = () => {
      this._raf = requestAnimationFrame(loop);
      const dt = Math.min(0.05, this.clock.getDelta());
      const t = this.clock.elapsedTime;
      try {
        if (this._onFrame) this._onFrame(dt, t);
      } catch (err) {
        console.error('[CHEMWORKS] frame error', err);
      }
      this.renderer.render(this.scene, this.camera);
    };
    this._raf = requestAnimationFrame(loop);
  }

  dispose() {
    cancelAnimationFrame(this._raf);
    this._resizeObserver.disconnect();
    window.removeEventListener('resize', this._onResize);
    this.renderer.dispose();
    this.renderer.domElement.remove();
  }
}
