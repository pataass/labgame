import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { setGlassEnvironment } from './glassware.js';
import { buildRoom, FLOOR_Y } from './room.js';

const ROOM = { minX: -4.15, maxX: 4.15, minZ: -1.07, maxZ: 4.45 };
const EYE = 1.62;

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
    buildRoom(this);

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
    this.scene.add(new THREE.HemisphereLight(0xcfe2ff, 0x2a323c, 0.8));

    const key = new THREE.SpotLight(0xfff0dc, 84, 18, 0.82, 0.6, 1.5);
    key.position.set(1.8, 3.1, 2.6);
    key.target.position.set(0, 0.2, 0.6);
    key.castShadow = true;
    key.shadow.mapSize.set(2048, 2048);
    key.shadow.bias = -0.0005;
    key.shadow.camera.near = 0.4;
    key.shadow.camera.far = 12;
    this.scene.add(key);
    this.scene.add(key.target);

    const leftKey = new THREE.SpotLight(0xd8ecff, 38, 12, 0.95, 0.85, 1.7);
    leftKey.position.set(-2.9, 2.9, 1.9);
    leftKey.target.position.set(-2.9, 0, 0.8);
    this.scene.add(leftKey);
    this.scene.add(leftKey.target);

    const fill = new THREE.PointLight(0xe6f0ff, 5, 8, 2);
    fill.position.set(0.9, 1.7, 1.6);
    this.scene.add(fill);

    const right = new THREE.SpotLight(0xe9f2ff, 34, 12, 0.95, 0.85, 1.7);
    right.position.set(3.0, 3.1, 2.2);
    right.target.position.set(3.2, 0, 0);
    this.scene.add(right);
    this.scene.add(right.target);

    const door = new THREE.PointLight(0xe6f0ff, 9, 6, 1.8);
    door.position.set(-0.3, 2.4, 2.7);
    this.scene.add(door);

    // the ends of the neon sign colour the wall and the glass in front of it
    for (const [colour, x] of [[0x2fb4ff, -0.75], [0xff4fae, 1.6]]) {
      const neon = new THREE.PointLight(colour, 1.6, 3.4, 2);
      neon.position.set(x, 1.62, -0.72);
      this.scene.add(neon);
    }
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
    // ?nodraw is for tests on machines without a graphics card: everything runs, only the picture is skipped
    const nodraw = new URLSearchParams(location.search).has('nodraw');
    const loop = () => {
      this._raf = requestAnimationFrame(loop);
      const dt = Math.min(0.05, this.clock.getDelta());
      const t = this.clock.elapsedTime;
      try {
        if (this._onFrame) this._onFrame(dt, t);
      } catch (err) {
        console.error('[CHEMWORKS] frame error', err);
      }
      this.sign.update(t);
      if (nodraw) {
        this.scene.updateMatrixWorld(); // clicking and snapping read these
        this.camera.updateMatrixWorld();
      } else this.renderer.render(this.scene, this.camera);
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
