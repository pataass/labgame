import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { createGlassware, MATERIALS } from './glassware.js';
import { ITEMS } from '../data/catalog.js';

function makeBenchTexture() {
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
  // epoxy speckle
  for (let i = 0; i < 11000; i++) {
    const a = Math.random() * 0.05;
    ctx.fillStyle = Math.random() > 0.5 ? `rgba(200,225,255,${a})` : `rgba(0,0,0,${a})`;
    ctx.fillRect(Math.random() * 1024, Math.random() * 512, 1 + Math.random() * 2, 1 + Math.random() * 2);
  }
  // faint lab grid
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
  return tex;
}

export class LabScene {
  constructor(container) {
    this.container = container;
    this.clock = new THREE.Clock();

    this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.domElement.setAttribute('aria-label', 'CHEMWORKS 3D workbench');
    container.appendChild(this.renderer.domElement);

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x0a0d11);
    this.scene.fog = new THREE.Fog(0x0a0d11, 5.5, 13);

    this.camera = new THREE.PerspectiveCamera(42, 1, 0.05, 60);
    this.camera.position.set(1.5, 1.5, 2.25);

    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.target.set(0.14, 0.52, 0);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.08;
    this.controls.minDistance = 1.25;
    this.controls.maxDistance = 6.5;
    this.controls.minPolarAngle = 0.18;
    this.controls.maxPolarAngle = Math.PI * 0.485;
    this.controls.enablePan = false;
    this.controls.rotateSpeed = 0.7;
    this.controls.zoomSpeed = 0.8;
    this.controls.update();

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
    if ('environmentIntensity' in this.scene) this.scene.environmentIntensity = 0.85;
    if (room.dispose) room.dispose();
    pmrem.dispose();
  }

  _setupLights() {
    const hemi = new THREE.HemisphereLight(0x9ccfff, 0x0b0e12, 0.55);
    this.scene.add(hemi);

    const key = new THREE.SpotLight(0xfff0dc, 110, 14, 0.62, 0.55, 1.6);
    key.position.set(1.7, 3.3, 2.3);
    key.target.position.set(0, 0.35, 0);
    key.castShadow = true;
    key.shadow.mapSize.set(2048, 2048);
    key.shadow.bias = -0.0006;
    key.shadow.camera.near = 0.5;
    key.shadow.camera.far = 9;
    this.scene.add(key);
    this.scene.add(key.target);

    const rim = new THREE.SpotLight(0x66d9ee, 55, 10, 0.7, 0.6, 1.8);
    rim.position.set(-2.2, 2.4, -1.2);
    rim.target.position.set(0, 0.4, 0);
    this.scene.add(rim);
    this.scene.add(rim.target);

    const fill = new THREE.PointLight(0xcfe8ff, 9, 7, 2);
    fill.position.set(0.9, 1.7, 1.3);
    this.scene.add(fill);

    const amber = new THREE.PointLight(0xf59e0b, 5, 4.5, 2);
    amber.position.set(-1.45, 0.8, -0.35);
    this.scene.add(amber);

    const cyan = new THREE.PointLight(0x06b6d4, 4, 4.5, 2);
    cyan.position.set(1.5, 0.9, -0.45);
    this.scene.add(cyan);
  }

  _buildRoom() {
    const room = new THREE.Group();

    // ---- bench top (top surface at y = 0) ----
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
    room.add(top);

    // metal edge trim
    const trimMat = new THREE.MeshStandardMaterial({ color: 0x2b333d, roughness: 0.3, metalness: 0.9 });
    const frontTrim = new THREE.Mesh(new THREE.BoxGeometry(2.96, 0.02, 0.025), trimMat);
    frontTrim.position.set(0, 0.004, 0.705);
    room.add(frontTrim);
    const sideTrimL = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.02, 1.41), trimMat);
    sideTrimL.position.set(-1.48, 0.004, 0);
    room.add(sideTrimL);
    const sideTrimR = sideTrimL.clone();
    sideTrimR.position.x = 1.48;
    room.add(sideTrimR);

    // amber status stripe under the front edge
    const stripe = new THREE.Mesh(
      new THREE.BoxGeometry(2.9, 0.012, 0.012),
      new THREE.MeshBasicMaterial({ color: 0xf59e0b })
    );
    stripe.position.set(0, -0.062, 0.712);
    room.add(stripe);

    // ---- bench frame ----
    const frameMat = new THREE.MeshStandardMaterial({ color: 0x1b222a, roughness: 0.45, metalness: 0.8 });
    for (const x of [-1.36, 1.36]) {
      for (const z of [-0.58, 0.58]) {
        const leg = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.82, 0.09), frameMat);
        leg.position.set(x, -0.5, z);
        room.add(leg);
      }
    }
    const apron = new THREE.Mesh(new THREE.BoxGeometry(2.82, 0.14, 1.22), frameMat);
    apron.position.set(0, -0.16, 0);
    room.add(apron);
    const footRest = new THREE.Mesh(new THREE.BoxGeometry(2.7, 0.04, 0.06), frameMat);
    footRest.position.set(0, -0.72, 0.58);
    room.add(footRest);
    // drawer fronts
    for (const x of [-0.72, 0.72]) {
      const drawer = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.26, 0.02), new THREE.MeshStandardMaterial({ color: 0x171d24, roughness: 0.4, metalness: 0.6 }));
      drawer.position.set(x, -0.32, 0.615);
      room.add(drawer);
      const handle = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.022, 0.03), trimMat);
      handle.position.set(x, -0.27, 0.635);
      room.add(handle);
    }

    // ---- floor ----
    const floor = new THREE.Mesh(
      new THREE.PlaneGeometry(24, 24),
      new THREE.MeshStandardMaterial({ color: 0x0a0d11, roughness: 0.92, metalness: 0.05 })
    );
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.92;
    floor.receiveShadow = true;
    room.add(floor);
    const grid = new THREE.GridHelper(24, 60, 0x1c3440, 0x121a21);
    grid.position.y = -0.915;
    grid.material.transparent = true;
    grid.material.opacity = 0.55;
    room.add(grid);

    // ---- back wall ----
    const wallMat = new THREE.MeshStandardMaterial({ color: 0x0d1218, roughness: 0.86, metalness: 0.08 });
    const wall = new THREE.Mesh(new THREE.BoxGeometry(6, 3.6, 0.1), wallMat);
    wall.position.set(0, 0.85, -1.12);
    wall.receiveShadow = true;
    room.add(wall);

    // wall panel seams
    const seamMat = new THREE.MeshStandardMaterial({ color: 0x1a222b, roughness: 0.6, metalness: 0.4 });
    for (const y of [0.15, 0.95, 1.75]) {
      const seam = new THREE.Mesh(new THREE.BoxGeometry(6, 0.015, 0.02), seamMat);
      seam.position.set(0, y, -1.065);
      room.add(seam);
    }
    for (const x of [-2.1, -1.05, 0, 1.05, 2.1]) {
      const seam = new THREE.Mesh(new THREE.BoxGeometry(0.015, 3.5, 0.02), seamMat);
      seam.position.set(x, 0.85, -1.065);
      room.add(seam);
    }

    // cyan accent strip on the wall
    const accent = new THREE.Mesh(
      new THREE.BoxGeometry(2.6, 0.018, 0.02),
      new THREE.MeshBasicMaterial({ color: 0x06b6d4 })
    );
    accent.position.set(0, 1.72, -1.06);
    room.add(accent);

    // ---- shelf with reagent bottles ----
    const shelf = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.045, 0.24), new THREE.MeshStandardMaterial({ color: 0x1a222b, roughness: 0.5, metalness: 0.4 }));
    shelf.position.set(0.1, 1.5, -0.98);
    shelf.castShadow = true;
    room.add(shelf);
    for (const x of [-0.9, 0.95]) {
      const bracket = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.26, 0.2), seamMat);
      bracket.position.set(x, 1.36, -1.0);
      room.add(bracket);
    }

    const bottleColors = [0x8b5cf6, 0x0ea5e9, 0xf59e0b, 0x10b981, 0xef4444, 0x38bdf8, 0xfbbf24, 0xa3e635, 0x64748b];
    for (let i = 0; i < 9; i++) {
      const x = -1.0 + i * 0.25 + (i > 3 ? 0.15 : 0);
      const h = 0.16 + (i % 3) * 0.035;
      const r = 0.045 + (i % 2) * 0.008;
      const mat = new THREE.MeshPhysicalMaterial({
        color: bottleColors[i],
        roughness: 0.15,
        metalness: 0.05,
        transmission: 0.35,
        thickness: 0.1,
        transparent: true,
        opacity: 0.85,
      });
      const body = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 16), mat);
      body.position.set(x, 1.523 + h / 2, -0.96);
      body.castShadow = true;
      room.add(body);
      const neck = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.42, r * 0.55, 0.05, 12), MATERIALS.frost);
      neck.position.set(x, 1.523 + h + 0.025, -0.96);
      room.add(neck);
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.5, r * 0.5, 0.028, 12), MATERIALS.black);
      cap.position.set(x, 1.523 + h + 0.064, -0.96);
      room.add(cap);
    }

    // ---- retort stand on the left ----
    const stand = createGlassware(ITEMS.retortStand);
    stand.group.position.set(-1.24, 0, -0.34);
    stand.group.rotation.y = 0.35;
    stand.group.scale.setScalar(0.86);
    room.add(stand.group);

    // ---- under-bench glow strip ----
    const underGlow = new THREE.PointLight(0x06b6d4, 2.2, 3, 2);
    underGlow.position.set(0.6, -0.35, 0.7);
    room.add(underGlow);

    this.room = room;
    this.scene.add(room);
  }

  resize() {
    const w = this.container.clientWidth;
    const h = this.container.clientHeight;
    if (w < 2 || h < 2) return;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    // shift the framing so the bench sits left of the side panel
    const panel = w > 900 ? 176 : 0;
    this.camera.setViewOffset(w, h, panel, 0, w, h);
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
      if (this.controls.enabled) this.controls.update();
      this.renderer.render(this.scene, this.camera);
    };
    this._raf = requestAnimationFrame(loop);
  }

  dispose() {
    cancelAnimationFrame(this._raf);
    this._resizeObserver.disconnect();
    window.removeEventListener('resize', this._onResize);
    this.controls.dispose();
    this.renderer.dispose();
    this.renderer.domElement.remove();
  }
}
