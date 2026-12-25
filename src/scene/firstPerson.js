/* ============================================================
   CHEMWORKS — first-person walk mode
   PointerLockControls + WASD movement, head bob, crosshair
   interaction prompts, in-hand viewmodel, cyan placement
   ghosts, glass-joint snapping and reagent pouring.
   Unlocked sessions fall back to OrbitControls inspection.
   ============================================================ */
import * as THREE from 'three';
import { PointerLockControls } from 'three/addons/controls/PointerLockControls.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { ITEMS } from '../data/catalog.js';
import { addReagent, analyzeContents, cloneContents } from '../sim/chemistry.js';
import { canMate, needsAdapter } from './apparatus.js';
import { BenchDrag } from './benchDrag.js';
import { clampPose, STAND } from './clamping.js';
import { createGlassware } from './glassware.js';
import { seatHeight } from './seating.js';
import {
  MAT,
  buildReagentBottle,
  buildShippingBottle,
  freeVisual,
  buildCardboardBox,
  setBoxFlapProgress,
  shortName,
  clamp,
  damp,
  lerp,
  makeCanvasTexture,
} from './labVisuals.js';

const CENTER = new THREE.Vector2(0, 0);
const SPEED = 2.15;
const RADIUS = 0.27;
const EYE = 1.62;
const SPAWN = { x: 0.1, z: 1.75, yaw: 0.0 };
const LOCKED_HINT = 'WASD to walk, E to pick up or use, wheel to turn a knob, left click to place or pour, G to put away, Q to work at a bench, Tab to free the cursor';
const FREE_HINT = 'Click switches and drag knobs on the machines. Drag a piece to move it, or empty space to look around. Click a bench and press Q to work at it.';
const BENCH_HINT = 'Drag to move a setup. Shift and drag to pull one piece off. Let go at a matching joint to connect. Q to leave.';
const ORBIT_LIMITS = { minDistance: 0.3, maxDistance: 5.8, minPolarAngle: 0, maxPolarAngle: Math.PI * 0.492, minAzimuthAngle: -Infinity, maxAzimuthAngle: Infinity };

const esc = (s) =>
  String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function effectiveVisible(obj) {
  let o = obj;
  while (o) {
    if (o.visible === false) return false;
    o = o.parent;
  }
  return true;
}

export class FirstPersonController {
  constructor(lab, game, ctx, stations) {
    this.lab = lab;
    this.game = game;
    this.ctx = ctx;
    this.stations = stations;
    this.apparatus = ctx.apparatus;
    stations.fp = this;

    const dom = lab.renderer.domElement;
    const camera = lab.camera;
    this.dom = dom;
    this.camera = camera;
    this.isLocked = false;
    this.keys = {};
    this.mouseDown = false;
    this.vel = new THREE.Vector2();
    this.bobPhase = 0;
    this.moveAmt = 0;

    /* ---- fallback orbit inspection while cursor is free ---- */
    const orbit = new OrbitControls(camera, dom);
    orbit.target.set(0, 0.16, 0.42);
    orbit.enableDamping = false;
    Object.assign(orbit, ORBIT_LIMITS);
    orbit.update();
    this.orbit = orbit;
    lab.controls = orbit;

    /* ---- pointer lock controls ---- */
    this.plc = new PointerLockControls(camera, dom);
    lab.fp = this;
    lab.hold = null;

    /* ---- bench mode: { surface, walking, position, quaternion, target } ---- */
    this.bench = null;
    this._clickedBench = null;
    this.apparatus.benchDrag = new BenchDrag(this.apparatus);

    /* ---- DOM HUD ---- */
    this.elLayer = document.getElementById('fp-layer');
    this.elCross = document.getElementById('fp-crosshair');
    this.elPrompt = document.getElementById('fp-prompt');
    this.elHand = document.getElementById('fp-hand');
    this.elHint = document.getElementById('fp-hint');
    this.elEnter = document.getElementById('fp-enter');
    this._promptKey = '';
    this._handKey = '';
    this._hintKey = '';

    /* ---- scene helpers ---- */
    this.root = new THREE.Group();
    this.root.name = 'fp-helpers';
    lab.scene.add(this.root);

    this.viewRoot = new THREE.Group();
    this.viewRoot.name = 'fp-viewmodel';
    camera.add(this.viewRoot);

    this.ghost = new THREE.Group();
    this.ghost.name = 'fp-ghost';
    this.ghost.visible = false;
    lab.scene.add(this.ghost);

    const ghostBox = buildCardboardBox({ type: 'shipping', w: 0.36, h: 0.26, d: 0.3 });
    ghostBox.group.traverse((o) => {
      if (o.isMesh) {
        o.material = MAT.ghost;
        o.castShadow = false;
        o.receiveShadow = false;
      }
    });
    this.ghostBox = ghostBox;
    this.ghost.add(ghostBox.group);

    // pour stream
    const streamGeo = new THREE.CylinderGeometry(0.005, 0.008, 1, 8, 1, true);
    this.stream = new THREE.Mesh(streamGeo, MAT.stream);
    this.stream.visible = false;
    this.stream.frustumCulled = false;
    this.root.add(this.stream);

    // scratch vectors
    this.raycaster = new THREE.Raycaster();
    this.raycaster.far = 4.2;
    this._v1 = new THREE.Vector3();
    this._v2 = new THREE.Vector3();
    this._v3 = new THREE.Vector3();
    this._q1 = new THREE.Quaternion();
    this._up = new THREE.Vector3(0, 1, 0);

    /* ---- state ---- */
    this.hold = null;
    this.hoveredDesc = null;
    this.hoveredTarget = null;
    this.pourTarget = null;
    this.placeTarget = null;
    this.pourTopY = 0;
    this.isPouring = false;
    this._wasPouring = false;
    this._pourSyncT = 0;
    this._pourMsgT = 0;
    this._placeDeniedT = 0;
    this.equip = 1;
    this._pourTilt = 0;
    this._vmPos = new THREE.Vector3();
    this._vmRot = new THREE.Euler();

    /* ---- events ---- */
    this._onLock = () => this._handleLock();
    this._onUnlock = () => this._handleUnlock();
    this.plc.addEventListener('lock', this._onLock);
    this.plc.addEventListener('unlock', this._onUnlock);

    this._onKeyDown = (e) => this._keyDown(e);
    this._onKeyUp = (e) => this._keyUp(e);
    this._onMouseDown = (e) => this._mouseDownHandler(e);
    this._onMouseUp = (e) => {
      if (e.button === 0) this.mouseDown = false;
    };
    this._onContext = (e) => {
      if (this.isLocked || this.hold) e.preventDefault();
    };
    this._onBlur = () => {
      this.keys = {};
      this.mouseDown = false;
    };
    this._onPointerDown = (e) => {
      if (this.isLocked || this.bench || e.button !== 0) return;
      this._clickedBench = this._benchInView(lab.ndcFromEvent(e), 12);
    };
    dom.addEventListener('pointerdown', this._onPointerDown);
    this._onDblClick = (e) => {
      if (this.isLocked || this.bench) return;
      if (e.target !== dom) return;
      this.requestLock();
    };
    window.addEventListener('keydown', this._onKeyDown);
    window.addEventListener('keyup', this._onKeyUp);
    dom.addEventListener('mousedown', this._onMouseDown);
    window.addEventListener('mouseup', this._onMouseUp);
    dom.addEventListener('contextmenu', this._onContext);
    window.addEventListener('blur', this._onBlur);
    dom.addEventListener('dblclick', this._onDblClick);
    if (this.elEnter) {
      this._onEnterClick = (e) => {
        e.preventDefault();
        this.elEnter.blur();
        this.requestLock();
      };
      this.elEnter.addEventListener('click', this._onEnterClick);
    }

    this._refreshChrome();
  }

  /* ================================================================ */
  /*  Pointer lock / chrome                                             */
  /* ================================================================ */

  blocksApparatus() {
    return this.isLocked || !!this.hold;
  }

  requestLock() {
    try {
      const p = this.dom.requestPointerLock();
      if (p && typeof p.catch === 'function') {
        p.catch(() => {
          this._showPointerError();
        });
      }
    } catch (err) {
      this._showPointerError();
    }
  }

  _showPointerError() {
    this.game.notify('Pointer lock was blocked. Click Walk the lab again, or keep using this view.', 'amber', 'FIRST PERSON');
  }

  unlock() {
    if (document.pointerLockElement === this.dom) {
      try {
        document.exitPointerLock();
      } catch {
        /* ignore */
      }
    }
  }

  _handleLock() {
    if (this.bench) this._closeBench();
    this._clickedBench = null;
    this.isLocked = true;
    this.orbit.enabled = false;
    this.keys = {};
    this.mouseDown = false;
    if (this.elLayer) this.elLayer.classList.add('locked');
    this._refreshChrome();
  }

  _handleUnlock() {
    this.isLocked = false;
    this.orbit.enabled = true;
    this.keys = {};
    this.mouseDown = false;
    if (this.bench) this._frameBench();
    else this._aimOrbit();
    if (this.elLayer) this.elLayer.classList.remove('locked');
    this._setPrompt(null);
    if (this.hoveredDesc) {
      this.hoveredDesc.hovered = false;
      this.hoveredDesc = null;
    }
    this.ghost.visible = false;
    this._refreshChrome();
  }

  /** Keep the orbit target ahead of wherever the player is standing. */
  _aimOrbit() {
    const cam = this.camera;
    cam.getWorldDirection(this._v1);
    this._v1.y = Math.max(-0.45, Math.min(0.35, this._v1.y));
    this._v1.normalize();
    this.orbit.target.copy(cam.position).addScaledVector(this._v1, 1.9);
    this.orbit.update();
  }

  /* ================================================================ */
  /*  Bench mode: arrange what stands on one bench with the mouse       */
  /* ================================================================ */

  /** The bench under a point of the screen, or the one carrying the piece there. */
  _benchInView(ndc, maxDistance) {
    const ray = new THREE.Raycaster();
    ray.setFromCamera(ndc, this.camera);
    ray.far = maxDistance;
    const tables = this.lab.surfaces.filter((s) => s.kind === 'table');
    for (const { object } of ray.intersectObjects([this.apparatus.root, ...tables.map((s) => s.mesh)], true)) {
      const table = tables.find((s) => s.mesh === object);
      if (table) return table;
      const node = this.apparatus.nodes.get(object.userData.nodeUid);
      if (!node || object.userData.portHit || object.userData.portRing) continue;
      const under = this.apparatus.tableAt(node.group.position.x, node.group.position.z);
      if (under) return under;
    }
    return null;
  }

  enterBench() {
    if (this.hold) {
      this.game.notify('Put down what you are holding first.', 'amber', 'BENCH');
      return;
    }
    const surface = this.isLocked ? this._benchInView(CENTER, 3.6) : this._clickedBench || this._benchInView(CENTER, 12);
    if (!surface) {
      this.game.notify(this.isLocked ? 'Look at a bench and press Q.' : 'Click a bench first, then press Q.', 'amber', 'BENCH');
      return;
    }
    const cam = this.camera;
    this.bench = { surface, walking: this.isLocked, position: cam.position.clone(), quaternion: cam.quaternion.clone(), target: this.orbit.target.clone() };
    this.apparatus.setBench(surface);
    if (document.pointerLockElement === this.dom) this.unlock(); // the unlock event frames the bench
    else this._handleUnlock();
  }

  /** Look at the whole bench from the side the player works on. */
  _frameBench() {
    const { id, bounds: b } = this.bench.surface;
    const fromRight = id === 'packDesk';
    const half = (fromRight ? b.maxZ - b.minZ : b.maxX - b.minX) / 2 + 0.12;
    // leaving first person brings the side panel back, so measure the view after that
    document.body.classList.remove('fp-locked');
    this.lab.resize();
    const tan = Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2));
    const distance = Math.max(half / (tan * this.camera.aspect), 0.8 / tan) + 0.25;
    const heading = fromRight ? Math.PI / 2 : 0;
    Object.assign(this.orbit, {
      minDistance: 0.35, maxDistance: distance + 0.5, minPolarAngle: 0.25, maxPolarAngle: 1.45,
      minAzimuthAngle: heading - 1.1, maxAzimuthAngle: heading + 1.1,
    });
    this.orbit.target.set((b.minX + b.maxX) / 2, 0.3, (b.minZ + b.maxZ) / 2);
    this.camera.position.setFromSphericalCoords(distance, 1.08, heading).add(this.orbit.target);
    this.orbit.update();
  }

  _closeBench() {
    this.apparatus.cancelDrag();
    this.bench = null;
    this.apparatus.setBench(null);
    Object.assign(this.orbit, ORBIT_LIMITS);
  }

  leaveBench() {
    const { walking, position, quaternion, target } = this.bench;
    this._closeBench();
    this.camera.position.copy(position);
    this.camera.quaternion.copy(quaternion);
    if (walking) {
      this._aimOrbit();
      this.camera.quaternion.copy(quaternion);
      this.requestLock();
    } else {
      this.orbit.target.copy(target);
      this.orbit.update();
    }
    this._refreshChrome();
  }

  _refreshChrome() {
    const hint = this.isLocked ? LOCKED_HINT : this.bench ? this.apparatus.dragHint || BENCH_HINT : FREE_HINT;
    if (hint !== this._hintKey && this.elHint) {
      this._hintKey = hint;
      this.elHint.textContent = hint;
    }
    if (this.elEnter) this.elEnter.hidden = this.isLocked || !!this.bench;
    document.body.classList.toggle('fp-locked', this.isLocked);
    if (this.elLayer) this.elLayer.classList.toggle('is-locked', this.isLocked);
    if (this.elLayer) this.elLayer.classList.toggle('is-holding', !!this.hold);
  }

  /* ================================================================ */
  /*  Keyboard / mouse                                                  */
  /* ================================================================ */

  _isTyping(e) {
    const t = e.target;
    if (!t || !t.tagName) return false;
    const tag = t.tagName;
    return (tag === 'INPUT' && t.type !== 'range') || tag === 'TEXTAREA' || tag === 'SELECT' || t.isContentEditable;
  }

  _keyDown(e) {
    if (!this.game.playing || this._isTyping(e)) return;
    if (e.code === 'Tab') {
      if (this.isLocked) {
        e.preventDefault();
        this.unlock();
      }
      return;
    }
    if (e.code === 'Escape') {
      if (this.isLocked) this.unlock();
      else if (this.bench && this._benchKeysOn() && !this.apparatus.cancelDrag()) this.leaveBench();
      return;
    }
    if (e.code === 'KeyQ' && !e.repeat && this._benchKeysOn()) {
      if (!this.bench) this.enterBench();
      else if (!this.apparatus._drag) this.leaveBench();
      return;
    }
    if (e.code === 'KeyG' && !e.repeat && this.hold) {
      e.preventDefault();
      this.cancelHeld();
      return;
    }
    if (!this.isLocked) return;
    if (['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) {
      this.keys[e.code] = true;
      e.preventDefault();
      return;
    }
    if (e.code === 'KeyF') {
      this.keys.KeyF = true;
      e.preventDefault();
      return;
    }
    if (e.code === 'KeyE' && !e.repeat) {
      e.preventDefault();
      this._onUseKey();
    }
  }

  /** Bench mode keys only count while the lab is in view and no dialog is open. */
  _benchKeysOn() {
    return document.getElementById('view-bench').classList.contains('active') && !document.getElementById('modal-root').firstElementChild;
  }

  _keyUp(e) {
    this.keys[e.code] = false;
  }

  _mouseDownHandler(e) {
    if (!this.isLocked) return;
    if (!this.hold) {
      if (e.button === 0 && this.ctx.controls.walking) this.ctx.controls.press(this.ctx.controls.walking);
      return;
    }
    if (e.button === 0) {
      if (this.hold.kind === 'reagent') {
        // Only the press itself can place, so a pour that drifts off the vessel never does.
        this.mouseDown = true;
        if (!this.pourTarget) this.tryPlaceHeld();
      } else {
        this.mouseDown = true;
        this.tryPlaceHeld();
      }
      e.preventDefault();
    } else if (e.button === 2) {
      this.cancelHeld();
      e.preventDefault();
    }
  }

  _onUseKey() {
    if (this.hold) {
      if (this.hold.kind === 'box') {
        const box = this.hold.box;
        const onPad =
          this.stations.isOnPad(this.camera.position) ||
          this.placeTarget?.surface?.id === 'outgoingPad';
        if (!onPad) {
          this.game.notify(
            box.sealed
              ? 'Carry the sealed parcel to the amber outgoing pad, then press [E].'
              : 'Seal this box at the packaging desk before shipping.',
            'amber',
            'PACKAGING'
          );
          return;
        }
        if (!box.sealed) {
          this.game.notify('The box is still open. Set it on the packaging desk and press [E] to seal it.', 'amber', 'PACKAGING');
          return;
        }
        this._placeBoxOnPadAndShip();
      }
      return;
    }
    const target = this.hoveredTarget;
    if (!target) return;
    if (target.type === 'control') this.ctx.controls.press(target.control);
    else if (target.type === 'node') {
      const node = target.node;
      if (node && this.apparatus.nodes.has(node.uid)) this.pickupNode(node.uid);
    } else if (target.type === 'station') {
      const desc = target.desc;
      try {
        desc.use?.({ fp: this, game: this.game, apparatus: this.apparatus, stations: this.stations, ctx: this.ctx });
      } catch (err) {
        console.error('[CHEMWORKS] station action failed', err);
      }
    }
  }

  /* ================================================================ */
  /*  Viewmodel helpers                                                 */
  /* ================================================================ */

  _ghostForItem(def) {
    const built = createGlassware(def);
    const g = built.group;
    g.traverse((o) => {
      if (o.isMesh) {
        if (o.name.startsWith('print-')) o.visible = false;
        o.material = MAT.ghost;
        o.castShadow = false;
        o.receiveShadow = false;
      }
    });
    return { group: g, poseArm: built.poseArm };
  }

  _normalizeWrapper(visual, targetH = 0.27, maxScale = 0.72) {
    const bb = new THREE.Box3().setFromObject(visual);
    const size = bb.getSize(new THREE.Vector3());
    const maxDim = Math.max(size.x, size.y, size.z, 0.001);
    const s = Math.min(maxScale, targetH / maxDim);
    return s;
  }

  _attachHeld(held) {
    const vm = held.viewmodel;
    const wrapper = held.wrapper;
    if (wrapper.parent !== this.viewRoot) this.viewRoot.add(wrapper);
    this.hold = held;
    this.lab.hold = held;
    this.equip = 0;
    this._pourTilt = 0;
    this.mouseDown = false;
    this.isPouring = false;
    wrapper.visible = true;
    this._vmPos.set(vm.base[0], vm.base[1] - 0.24, vm.base[2]);
    this._vmRot.set(vm.rot[0], vm.rot[1], vm.rot[2]);
    wrapper.position.copy(this._vmPos);
    wrapper.rotation.copy(this._vmRot);
    wrapper.scale.setScalar(vm.scale * 0.55);
    this._refreshChrome();
  }

  _releaseHeld() {
    const h = this.hold;
    if (h) {
      if (h.wrapper?.parent) h.wrapper.parent.remove(h.wrapper);
      if (h.visual && h.visual.parent === h.wrapper) h.wrapper.remove(h.visual);
      if (h.ghostVisual && h.ghostVisual.parent === this.ghost) this.ghost.remove(h.ghostVisual);
      if (h.kind === 'shippingBottle' || h.kind === 'reagent') freeVisual(h.visual);
    }
    this.hold = null;
    this.lab.hold = null;
    this.ghost.visible = false;
    this.ghost.scale.setScalar(1);
    this.pourTarget = null;
    this.placeTarget = null;
    this.isPouring = false;
    this._pourTilt = 0;
    this.stream.visible = false;
    this.mouseDown = false;
    this._setPrompt(null);
    this._setHand('');
    this._refreshChrome();
  }

  _makeHeldWrapper(visual, scale) {
    const wrapper = new THREE.Group();
    wrapper.add(visual);
    visual.position.set(0, 0, 0);
    visual.rotation.set(0, 0, 0);
    visual.scale.setScalar(1);
    visual.traverse((o) => {
      if (o.isMesh) o.castShadow = false;
    });
    return wrapper;
  }

  /* ================================================================ */
  /*  Pick-ups                                                          */
  /* ================================================================ */

  pickupInventoryItem(itemId) {
    if (this.hold) return;
    const def = ITEMS[itemId];
    if (!def || this.game.inventoryQty(itemId) < 1) {
      this.game.notify('None left in stock on the shelf.', 'amber', 'STOCKROOM');
      return;
    }
    this.game.removeInventory(itemId, 1);
    this.game.state.heldItem = { itemId, contents: null, burette: null };
    this.game.commit();
    this._holdItem(this.game.state.heldItem);
  }

  /** Put an apparatus item in the player's hands: { itemId, contents, burette, clamps }. */
  _holdItem(item) {
    const def = ITEMS[item.itemId];
    const built = createGlassware(def);
    const visual = built.group;
    const ghost = this._ghostForItem(def);
    // a stand is carried with its clamps on
    for (const c of item.clamps || []) {
      const onRod = (part, parent) => {
        part.position.set(0, c.height, STAND.rodZ);
        part.rotation.y = c.yaw;
        parent.add(part);
      };
      onRod(createGlassware(ITEMS[c.itemId]).group, visual);
      onRod(this._ghostForItem(ITEMS[c.itemId]).group, ghost.group);
    }
    const scale = this._normalizeWrapper(visual, 0.27, 0.68);
    this._attachHeld({
      kind: 'apparatusItem',
      itemId: item.itemId,
      def,
      visual,
      wrapper: this._makeHeldWrapper(visual, scale),
      ghostVisual: ghost.group,
      poseGhostArm: ghost.poseArm,
      ports: built.ports || [],
      bounds: built.bounds,
      contents: item.contents ? cloneContents(item.contents) : null,
      burette: item.burette ? { ...item.burette } : null,
      clamps: item.clamps || null,
      viewmodel: { base: [0.3, -0.3, -0.62], rot: [0.0, -0.42, 0.08], scale },
    });
  }

  pickupShelfReagent(itemId) {
    if (this.hold) return;
    const def = ITEMS[itemId];
    const qty = this.game.inventoryQty(itemId);
    if (!def || qty < 0.1) return;
    const amount = Math.min(qty, def.pack || 500);
    this._pickupReagent(def, itemId, amount);
  }

  pickupLooseReagent(entry) {
    if (this.hold || !entry) return;
    const amount = entry.amount > 0.05 ? entry.amount : Math.min(this.game.inventoryQty(entry.itemId), entry.def.pack || 500);
    if (this.game.inventoryQty(entry.itemId) < 0.05) {
      this.game.notify('This reagent is out of stock.', 'amber', 'PACKAGING');
      return;
    }
    this.stations.takeLooseReagent(entry);
    this._pickupReagent(entry.def, entry.itemId, Math.min(amount, this.game.inventoryQty(entry.itemId)));
  }

  _pickupReagent(def, itemId, amount) {
    const visual = buildReagentBottle(def, amount, {});
    const wrapper = this._makeHeldWrapper(visual, 0.95);
    const held = {
      kind: 'reagent',
      itemId,
      def,
      amount,
      visual,
      wrapper,
      ghostVisual: buildReagentBottle(def, amount, { ghost: true }),
      viewmodel: { base: [0.33, -0.25, -0.6], rot: [-0.08, -0.35, 0.12], scale: 0.95 },
    };
    this._attachHeld(held);
  }

  pickupBottleFromWorld(bottleUid) {
    if (this.hold) return;
    const bottle = this.game.getBottle(bottleUid);
    if (!bottle || !bottle.contents || bottle.contents.volume <= 0.2) {
      this.game.notify('That bottle is empty.', 'amber', 'PACKAGING');
      return;
    }
    const visual = buildShippingBottle(bottle, {});
    const wrapper = this._makeHeldWrapper(visual, 0.95);
    const held = {
      kind: 'shippingBottle',
      bottleUid,
      bottle,
      visual,
      wrapper,
      ghostVisual: buildShippingBottle(bottle, { ghost: true }),
      viewmodel: { base: [0.33, -0.25, -0.58], rot: [-0.08, -0.45, 0.1], scale: 0.95 },
    };
    this._attachHeld(held);
  }

  pickupBox(box) {
    if (this.hold) return;
    const visual = box.group;
    visual.position.set(0, 0, 0);
    visual.rotation.set(0, 0, 0);
    visual.scale.setScalar(1);
    const wrapper = new THREE.Group();
    wrapper.add(visual);
    visual.traverse((o) => {
      if (o.isMesh) o.castShadow = false;
    });
    const held = {
      kind: 'box',
      box,
      visual,
      wrapper,
      viewmodel: { base: [0.34, -0.36, -0.8], rot: [-0.3, 0.55, 0.04], scale: 0.9, bob: 0.6 },
    };
    this._attachHeld(held);
  }

  pickupNode(uid) {
    if (this.hold) return;
    const node = this.apparatus.nodes.get(uid);
    if (!node) return;
    const itemId = node.itemId;
    const def = ITEMS[itemId];
    if (!def) return;
    const contents = node.contents ? cloneContents(node.contents) : null;
    const burette = node.burette ? { ...node.burette } : null;
    const clamps = node.kind === 'stand' ? this.apparatus.standClamps(node) : null;
    this.apparatus.removeNode(uid, { returnToInventory: false, commit: false });
    this.game.state.heldItem = { itemId, contents, burette, clamps };
    this.apparatus.syncToState(true);
    this.game.emit('change');
    this._holdItem(this.game.state.heldItem);
  }

  /** Put the saved in-hand item back into the player's hands after a reload. */
  restoreHeldItem() {
    const saved = this.game.state.heldItem;
    if (saved && ITEMS[saved.itemId] && !this.hold) this._holdItem(saved);
  }

  /* ================================================================ */
  /*  Dropping / placing                                                */
  /* ================================================================ */

  cancelHeld() {
    const h = this.hold;
    if (!h) return;
    if (h.kind === 'apparatusItem') {
      this.game.addInventory(h.itemId, 1);
      for (const c of h.clamps || []) this.game.addInventory(c.itemId, 1);
      this.game.state.heldItem = null;
      if (h.contents && h.contents.volume > 0.5) {
        this.game.notify(
          `${h.contents.volume.toFixed(0)} mL of liquid discarded. ${shortName(h.def)} is back in the inventory.`,
          'amber',
          'BENCH'
        );
      }
      this.game.commit();
    } else if (h.kind === 'box') {
      if (h.visual.parent === h.wrapper) h.wrapper.remove(h.visual);
      this.stations.returnBoxHome(h.box);
    }
    this._releaseHeld();
  }

  _denyPlacement(msg) {
    const now = performance.now();
    if (now - this._placeDeniedT < 900) return;
    this._placeDeniedT = now;
    this.game.notify(msg, 'amber', 'PLACEMENT');
  }

  tryPlaceHeld() {
    const h = this.hold;
    if (!h) return;
    const t = this.placeTarget;
    if (h.kind === 'apparatusItem') {
      if (!t) {
        this._denyPlacement(h.def.kind === 'clamp' ? 'Aim at a retort stand rod, or at glassware next to a stand.' : 'Aim at a workbench, the analytical balance, or a compatible ground-glass socket.');
        return;
      }
      const contents = h.contents ? cloneContents(h.contents) : undefined;
      if (t.type === 'clamp') {
        const node = this.apparatus.createNode(h.itemId);
        this.apparatus.fitClamp(node.uid, t);
        this.game.state.heldItem = null;
        this.apparatus.syncToState(true);
        this.game.emit('change');
        if (!t.glass) this.game.notify('Clamp fitted to the retort stand.', 'cyan', 'CLAMP');
        this._releaseHeld();
        return;
      }
      if (t.type === 'snap') {
        const node = this.apparatus.createNode(h.itemId, {
          position: t.position.toArray(),
          quaternion: t.quaternion.toArray(),
          contents,
          burette: h.burette,
        });
        if (!node) {
          this._denyPlacement('Could not place that part.');
          return;
        }
        const conn = this.apparatus.connect(t.node.uid, t.port.id, node.uid, t.myPort.id, { commit: false });
        this.game.state.heldItem = null;
        this.apparatus.syncToState(true);
        this.game.emit('change');
        if (conn) {
          this.game.notify(`${h.def.name} snapped to ${t.node.def.name} (${t.port.size} joint).`, 'cyan', 'JOINT');
        } else {
          this.game.notify(`${h.def.name} placed on the bench.`, 'cyan', 'BENCH');
        }
        this._releaseHeld();
        return;
      }
      if (t.type === 'surface') {
        if (t.surface.kind === 'shelf') {
          // Setting glassware back on the Stockroom shelves returns it to inventory.
          this.cancelHeld();
          return;
        }
        const node = this.apparatus.createNode(h.itemId, {
          position: t.position.toArray(),
          contents,
          burette: h.burette,
        });
        if (!node) {
          this._denyPlacement('Could not place that part.');
          return;
        }
        this.apparatus.fitStandClamps(node, h.clamps);
        this.apparatus._fitJacks();
        this.game.state.heldItem = null;
        this.apparatus.syncToState(true);
        this.game.emit('change');
        const where = t.onSupport ? t.onSupport.def.name : t.surface.label;
        this.game.notify(`${h.def.name} placed on ${where}.`, 'cyan', 'BENCH');
        this._releaseHeld();
        return;
      }
      return;
    }
    if (h.kind === 'reagent') {
      if (t?.type === 'surface') {
        if (t.surface.kind === 'shelf') {
          this.game.notify(`${h.def.name} put back in the stockroom.`, 'cyan', 'STOCKROOM');
          this._releaseHeld();
          return;
        }
        this.stations.placeReagentBottle({
          itemId: h.itemId,
          amount: h.amount,
          position: t.position.clone(),
          yaw: 0.55 + (t.position.x * 0.7) % 1,
        });
        this.game.notify(`${h.def.name} set down on ${t.surface.label}.`, 'cyan', 'REAGENTS');
        this._releaseHeld();
      } else {
        this._denyPlacement('Aim at a workbench or shelf surface to set the bottle down, or at an open vessel to pour.');
      }
      return;
    }
    if (h.kind === 'shippingBottle') {
      if (t?.type === 'box') {
        if (this.stations.placeBottleInBox(h.bottleUid)) this._releaseHeld();
      } else {
        this._denyPlacement('Aim at the open shipping box on the packaging desk to place the bottle inside.');
      }
      return;
    }
    if (h.kind === 'box') {
      if (t?.type === 'box') {
        if (h.visual.parent === h.wrapper) h.wrapper.remove(h.visual);
        this.stations.placeBox(h.box, {
          surfaceId: t.surface.id,
          surface: t.surface,
          position: t.position.clone(),
          yaw: t.yaw,
        });
        this._releaseHeld();
      } else {
        this._denyPlacement('Aim at the packaging desk or the amber outgoing pad to set the box down.');
      }
    }
  }

  _placeBoxOnPadAndShip() {
    const h = this.hold;
    if (!h || h.kind !== 'box') return;
    const surf = this.lab.surfaceById('outgoingPad');
    if (!surf) return;
    if (h.visual.parent === h.wrapper) h.wrapper.remove(h.visual);
    this.stations.placeBox(h.box, {
      surfaceId: 'outgoingPad',
      surface: surf,
      position: new THREE.Vector3(0.65, surf.y, 3.95),
      yaw: 0.05,
    });
    this._releaseHeld();
    this.stations.shipParcel();
  }

  /* ================================================================ */
  /*  Pouring                                                           */
  /* ================================================================ */

  _canPourInto(node) {
    if (!node || node.kind !== 'vessel' || !node.contents) return false;
    const h = this.hold;
    if (!h || h.kind !== 'reagent') return false;
    if (h.amount <= 0.05) return false;
    if (this.game.inventoryQty(h.itemId) <= 0.05) return false;
    const isMl = (h.def.unit || 'mL') === 'mL';
    if (isMl && node.capacity - node.contents.volume <= 0.25) return false;
    return true;
  }

  _doPour(dt) {
    const h = this.hold;
    const node = this.pourTarget;
    if (!h || h.kind !== 'reagent' || !node) return;
    const stock = this.game.inventoryQty(h.itemId);
    if (stock <= 0.01 || h.amount <= 0.01) return;
    const isMl = (h.def.unit || 'mL') === 'mL';
    let amt = Math.min((isMl ? 24 : 5) * dt, h.amount, stock);
    if (isMl) amt = Math.min(amt, Math.max(0, node.capacity - node.contents.volume));
    if (amt <= 1e-4) {
      this._pourMsgT -= dt;
      if (this._pourMsgT <= 0) {
        this._pourMsgT = 1.2;
        this.game.notify(`${shortName(node.def)} is full.`, 'amber', 'POUR');
      }
      return;
    }
    const res = addReagent(node.contents, h.itemId, amt, node.capacity);
    if (!res.ok) {
      this._pourMsgT -= dt;
      if (this._pourMsgT <= 0) {
        this._pourMsgT = 1.2;
        this.game.notify(res.reason || 'Cannot pour into that vessel.', 'amber', 'POUR');
      }
      return;
    }
    this.game.removeInventory(h.itemId, res.added);
    h.amount -= res.added;
    node.analysis = analyzeContents(node.contents);
    // update held bottle liquid level
    const liq = h.visual.userData.liquid;
    if (liq) {
      const pack = h.visual.userData.liquidPack || h.def.pack || 500;
      const sc = clamp(h.amount / pack, 0.001, 1);
      liq.scale.y = sc;
      liq.position.y = 0.008 + ((h.visual.userData.liquidFullH || 0.145) * sc) / 2;
    }
    this._pourDirty = true;
    this._pourSyncT += dt;
    if (this._pourSyncT >= 0.22) {
      this._pourSyncT = 0;
      this.apparatus.syncToState(false);
      this.game.emit('change');
    }
  }

  _beginPourStream() {
    const h = this.hold;
    const node = this.pourTarget;
    if (!h || !node) return;
    this.pourTopY = node.group.position.y + node.bounds.max.y - 0.015;
  }

  _updateStream(t) {
    const show = this.isPouring && this.hold?.kind === 'reagent' && this.pourTarget;
    if (!show) {
      this.stream.visible = false;
      return;
    }
    const h = this.hold;
    const node = this.pourTarget;
    this.camera.updateMatrixWorld(true);
    h.visual.updateWorldMatrix(true, false);
    const mouth = this._v1.set(0, 0.283, 0).applyMatrix4(h.visual.matrixWorld);
    const target = this._v2.set(node.group.position.x, this.pourTopY, node.group.position.z);
    const dir = this._v3.copy(target).sub(mouth);
    const len = dir.length();
    if (len < 0.015) {
      this.stream.visible = false;
      return;
    }
    dir.multiplyScalar(1 / len);
    this.stream.visible = true;
    this.stream.position.copy(mouth).addScaledVector(dir, len * 0.5);
    this.stream.quaternion.setFromUnitVectors(this._up, dir);
    const wobble = 1 + Math.sin(t * 28) * 0.12;
    this.stream.scale.set(wobble, len, wobble);
    MAT.stream.opacity = 0.62 + 0.16 * Math.sin(t * 22);
  }

  /* ================================================================ */
  /*  Hover target resolution                                           */
  /* ================================================================ */

  _apparatusHit() {
    const hits = this.raycaster.intersectObject(this.apparatus.root, true);
    for (const hit of hits) {
      const obj = hit.object;
      if (hit.distance > 2.9) break;
      if (obj.isLine || obj.isLineSegments) continue;
      if (!effectiveVisible(obj)) continue;
      const ud = obj.userData;
      if (ud.portRing || ud.portHit) continue;
      const uid = ud.nodeUid;
      if (!uid) continue;
      const node = this.apparatus.nodes.get(uid);
      if (node) return { node, hit };
    }
    return null;
  }

  _surfaceHit(accept, maxDist = 3.4) {
    let best = null;
    for (const surf of this.lab.surfaces) {
      if (!surf.mesh || !surf.mesh.visible) continue;
      if (accept && !accept(surf)) continue;
      surf.mesh.updateWorldMatrix(true, false);
      const hits = this.raycaster.intersectObject(surf.mesh, false);
      if (!hits.length) continue;
      const h = hits[0];
      if (h.distance > maxDist) continue;
      if (!best || h.distance < best.distance) best = { surface: surf, point: h.point.clone(), distance: h.distance };
    }
    return best;
  }

  _computePortSnap(held) {
    if (!held.ports || !held.ports.length) return null;
    const ah = this._apparatusHit();
    if (!ah) return null;
    const node = ah.node;
    const kind = held.def.kind;
    let best = null;
    let blocked = false;
    let tilted = false;
    for (const tp of node.ports) {
      if (this.apparatus.isPortConnected(node.uid, tp.id)) continue;
      for (const hp of held.ports) {
        if (hp.size === tp.size && hp.type !== tp.type && needsAdapter(kind, hp, node.kind, tp)) blocked = true;
        if (!canMate(kind, hp, node.kind, tp)) continue;
        if (!this.apparatus.snapsUpright(node, tp, held, hp)) {
          tilted = true;
          continue;
        }
        const p = this.apparatus.portWorldPos(node, tp);
        const dist = p.distanceTo(ah.hit.point);
        if (!best || dist < best.dist) best = { tp, hp, dist };
      }
    }
    if (!best && blocked) return { type: 'blocked', node, text: 'Fit a receiving adapter first, so the flask hangs straight down' };
    if (!best) return tilted ? { type: 'blocked', node, text: 'A flask would hang at an angle on this joint' } : null;
    const pose = this.apparatus.previewSnap(node, best.tp, held, best.hp);
    return {
      type: 'snap',
      node,
      port: best.tp,
      myPort: best.hp,
      position: pose.position,
      quaternion: pose.quaternion,
    };
  }

  _computeSurfaceTarget(held) {
    const def = held.def;
    const accept = (s) => {
      if (s.kind === 'table' || s.kind === 'shelf') return true;
      if (s.kind === 'pan') return def?.kind === 'vessel';
      return false;
    };
    const sh = this._surfaceHit(accept, 3.2);
    if (!sh) return null;
    const surf = sh.surface;
    const b = surf.bounds;
    if (surf.kind === 'shelf') {
      let bestY = 0.5775;
      let bestD = Infinity;
      for (const by of [0.1175, 0.5775, 1.0375]) {
        const d = Math.abs(by - sh.point.y);
        if (d < bestD) { bestD = d; bestY = by; }
      }
      const z = clamp(sh.point.z, b.minZ + 0.06, b.maxZ - 0.06);
      return {
        type: 'surface',
        surface: surf,
        position: new THREE.Vector3(-3.8, bestY, z),
        onSupport: null,
      };
    }
    const inset = surf.kind === 'pan' ? 0.012 : 0.07;
    const base = def?.kind === 'stand' ? held.bounds.max : null; // the whole base plate has to rest on the bench
    const insetX = base ? base.x : inset;
    const insetZ = base ? base.z : inset;
    let x = clamp(sh.point.x, b.minX + insetX, b.maxX - insetX);
    let z = clamp(sh.point.z, b.minZ + insetZ, b.maxZ - insetZ);
    let y = surf.y - (held.bounds && def?.kind !== 'vessel' ? held.bounds.min.y : 0);
    let onSupport = null;
    if (surf.kind === 'table' && def?.kind === 'vessel') {
      onSupport = this.apparatus.freeSupportNear(x, z);
      if (onSupport) {
        x = onSupport.group.position.x;
        z = onSupport.group.position.z;
        y = onSupport.group.position.y + seatHeight(onSupport.kind, def.id, onSupport.jack?.height);
      }
    }
    return {
      type: 'surface',
      surface: surf,
      position: new THREE.Vector3(x, y, z),
      onSupport,
    };
  }

  _boxRayHit() {
    const b = this.stations.boxState;
    if (!b || b.held || b.shipping || !b.group || !b.group.parent) return null;
    b.group.updateWorldMatrix(true, true);
    const hits = this.raycaster.intersectObject(b.group, true);
    for (const h of hits) {
      if (h.object.isLine || h.object.isLineSegments) continue;
      if (!effectiveVisible(h.object)) continue;
      if (h.distance > 2.75) break;
      return h;
    }
    return null;
  }

  _setGhost(obj, pos, quat, scale = 1) {
    if (!obj) {
      this.ghost.visible = false;
      return;
    }
    if (obj.parent !== this.ghost) {
      while (this.ghost.children.length) this.ghost.remove(this.ghost.children[0]);
      this.ghost.add(obj);
    }
    this.ghost.visible = true;
    this.ghost.position.copy(pos);
    if (quat) this.ghost.quaternion.copy(quat);
    else this.ghost.quaternion.identity();
    this.ghost.scale.setScalar(scale);
  }

  _updateHeldHover() {
    const h = this.hold;
    if (h.kind === 'reagent') {
      const ah = this._apparatusHit();
      if (ah && this._canPourInto(ah.node)) {
        this.pourTarget = ah.node;
        this.ghost.visible = false;
        this._setPrompt({
          key: 'Hold click or F',
          text: `Pour ${h.def.name} into ${shortName(ah.node.def)}`,
        });
        return;
      }
      // otherwise ghost on a work surface
      const st = this._computeSurfaceTarget(h);
      if (st) {
        this.placeTarget = st;
        this._setGhost(h.ghostVisual, st.position, null, 1);
        const shelf = st.surface.kind === 'shelf';
        h.ghostVisual.rotation.set(0, shelf ? Math.PI / 2 : 0.55, 0);
        if (shelf) this.ghost.scale.setScalar(0.85);
        this._setPrompt({ key: 'Click', text: `Place ${h.def.name} on ${st.surface.label}` });
      } else {
        this.ghost.visible = false;
        this._setPrompt({ info: true, text: 'Aim at an open vessel to pour, or at a bench surface to set the bottle down. G puts it away' });
      }
      return;
    }

    if (h.kind === 'apparatusItem') {
      const snap = h.def.kind === 'clamp' ? this.apparatus.clampTarget(this.raycaster, null, 3) : this._computePortSnap(h);
      if (snap?.type === 'clamp') {
        this.placeTarget = snap;
        const pose = clampPose(snap.clamp, snap.stand.group, snap.glass);
        this._setGhost(h.ghostVisual, pose.position, pose.quaternion, 1);
        h.ghostVisual.rotation.set(0, 0, 0);
        h.poseGhostArm(pose.arm);
        this._setPrompt({ key: 'Click', text: snap.glass ? `Clamp ${shortName(snap.glass.def)}` : 'Fit the clamp to the stand' });
        return;
      }
      if (snap?.type === 'blocked') {
        this.ghost.visible = false;
        this._setPrompt({ info: true, text: snap.text });
        return;
      }
      if (snap) {
        this.placeTarget = snap;
        this._setGhost(h.ghostVisual, snap.position, snap.quaternion, 1);
        h.ghostVisual.rotation.set(0, 0, 0);
        this._setPrompt({
          key: 'Click',
          text: `Snap ${shortName(h.def)} onto ${shortName(snap.node.def)} (${snap.port.size})`,
        });
        return;
      }
      const st = this._computeSurfaceTarget(h);
      if (st) {
        this.placeTarget = st;
        const shelf = st.surface.kind === 'shelf';
        this._setGhost(h.ghostVisual, st.position, null, shelf ? 0.85 : 1);
        h.ghostVisual.rotation.set(0, shelf ? Math.PI / 2 : 0, 0);
        const where = st.onSupport ? st.onSupport.def.name : st.surface.label;
        this._setPrompt({ key: 'Click', text: `Place ${shortName(h.def)} on ${where}` });
      } else {
        this.ghost.visible = false;
        this._setPrompt({ info: true, text: 'Aim at a workbench, the analytical balance, or a compatible ground-glass socket. G puts it away' });
      }
      return;
    }

    if (h.kind === 'shippingBottle') {
      const boxHit = this._boxRayHit();
      const box = this.stations.boxState;
      if (boxHit && box) {
        if (box.sealed || box.sealing > 0) {
          this.ghost.visible = false;
          this._setPrompt({ info: true, text: 'The shipping box is sealed. Carry it to the outgoing pad' });
        } else if (box.bottleUid) {
          this.ghost.visible = false;
          this._setPrompt({ info: true, text: 'The shipping box already holds a bottle' });
        } else {
          box.group.updateWorldMatrix(true, false);
          const pos = new THREE.Vector3(0, 0.02, 0).applyMatrix4(box.group.matrixWorld);
          const quat = box.group.getWorldQuaternion(new THREE.Quaternion());
          this.placeTarget = { type: 'box', box };
          this._setGhost(h.ghostVisual, pos, quat, 0.7);
          const bname = h.bottle.label?.name || analyzeContents(h.bottle.contents)?.product?.name || 'bottle';
          this._setPrompt({ key: 'Click', text: `Place ${bname} bottle in shipping box` });
        }
      } else {
        this.ghost.visible = false;
        this._setPrompt({ info: true, text: 'Carry the bottle to the open shipping box on the packaging desk. G puts it back' });
      }
      return;
    }

    if (h.kind === 'box') {
      const sh = this._surfaceHit((s) => s.id === 'packDesk' || s.kind === 'pad', 3.4);
      if (sh) {
        const surf = sh.surface;
        const b = surf.bounds;
        const inset = surf.kind === 'pad' ? 0.22 : 0.2;
        const x = clamp(sh.point.x, b.minX + inset, b.maxX - inset);
        const z = clamp(sh.point.z, b.minZ + inset, b.maxZ - inset);
        const yaw = surf.kind === 'pad' ? 0.05 : 0.22;
        this.placeTarget = { type: 'box', surface: surf, position: new THREE.Vector3(x, surf.y, z), yaw };
        // keep ghost box visuals in sync with the real box
        setBoxFlapProgress(this.ghostBox, h.box.flapProgress);
        this.ghostBox.tape.visible = h.box.built.tape.visible;
        this.ghostBox.tapeSide.visible = h.box.built.tapeSide.visible;
        this._setGhost(this.ghostBox.group, this.placeTarget.position, null, 1);
        this.ghost.rotation.y = yaw;
        const label = h.box.sealed ? 'sealed parcel' : 'shipping box';
        this._setPrompt({ key: 'Click', text: `Place ${label} on ${surf.label}` });
      } else {
        this.ghost.visible = false;
        this._setPrompt({
          info: true,
          text: h.box.sealed
            ? 'Carry the sealed parcel to the amber outgoing pad. Click to place it, or press E on the pad to ship'
            : 'Set the box on the packaging desk, put a labelled bottle inside, then press E on it to seal',
        });
      }
    }
  }

  _updateFreeHover() {
    const control = this.ctx.controls.pick(this.raycaster, 2.6);
    if (control) {
      this.ctx.controls.walking = control;
      this.hoveredTarget = { type: 'control', control };
      this._setPrompt(this.ctx.controls.prompt(control));
      return;
    }
    const hits = this.raycaster.intersectObjects([this.apparatus.root, this.stations.root], true);
    for (const hit of hits) {
      if (hit.distance > 3.0) break;
      const obj = hit.object;
      if (obj.isLine || obj.isLineSegments || obj.isPoints) continue;
      if (!effectiveVisible(obj)) continue;

      // 1) apparatus nodes
      const ud = obj.userData;
      if (ud && ud.nodeUid && !ud.portRing && !ud.portHit) {
        const node = this.apparatus.nodes.get(ud.nodeUid);
        if (node) {
          const fitted = node.kind === 'stand' ? this.apparatus.standClamps(node).length : 0;
          const prompt = { key: 'E', text: `Pick up ${shortName(node.def)}${fitted ? ` with ${fitted} clamp${fitted > 1 ? 's' : ''}` : ''}` };
          this._setPrompt(prompt);
          this.hoveredTarget = { type: 'node', node };
          return;
        }
      }
      // 2) station interactables (walk ancestors)
      let a = obj;
      while (a && a !== this.stations.root && a !== this.lab.scene) {
        const desc = a.userData?.interact;
        if (desc) {
          const prompt = desc.getPrompt ? desc.getPrompt(this) : desc.prompt;
          if (!prompt) break;
          desc.hovered = true;
          this.hoveredDesc = desc;
          this._setPrompt(prompt);
          this.hoveredTarget = { type: 'station', desc };
          return;
        }
        a = a.parent;
      }
    }
    this._setPrompt(null);
  }

  _setPrompt(prompt) {
    const el = this.elPrompt;
    if (!el) return;
    if (!this.isLocked || !prompt) {
      if (this._promptKey !== '') {
        this._promptKey = '';
        el.classList.remove('show', 'info');
        el.innerHTML = '';
      }
      return;
    }
    const key = `${prompt.key || ''}|${prompt.text || ''}`;
    if (key === this._promptKey) return;
    this._promptKey = key;
    el.classList.add('show');
    el.classList.toggle('info', !prompt.key);
    el.innerHTML = `${prompt.key ? `<span class="fp-key">${esc(prompt.key)}</span>` : ''}<span>${esc(prompt.text)}</span>`;
  }

  _setHand(text) {
    if (!this.elHand) return;
    if (text === this._handKey) return;
    this._handKey = text;
    this.elHand.textContent = text || '';
    this.elHand.classList.toggle('show', !!text);
  }

  /* ================================================================ */
  /*  Per-frame update                                                  */
  /* ================================================================ */

  _blockedAt(x, z) {
    const cols = this.lab.colliders;
    for (let i = 0; i < cols.length; i++) {
      const c = cols[i];
      if (x > c.minX - RADIUS && x < c.maxX + RADIUS && z > c.minZ - RADIUS && z < c.maxZ + RADIUS) return true;
    }
    return false;
  }

  _updateMovement(dt) {
    const cam = this.camera;
    const k = this.keys;
    if (this.isLocked) {
      const fwdIn = (k.KeyW || k.ArrowUp ? 1 : 0) - (k.KeyS || k.ArrowDown ? 1 : 0);
      const strIn = (k.KeyD || k.ArrowRight ? 1 : 0) - (k.KeyA || k.ArrowLeft ? 1 : 0);
      const fwd = this._v1.set(0, 0, -1).applyQuaternion(cam.quaternion);
      fwd.y = 0;
      if (fwd.lengthSq() < 1e-5) fwd.set(0, 0, -1);
      fwd.normalize();
      const right = this._v2.set(1, 0, 0).applyQuaternion(cam.quaternion);
      right.y = 0;
      right.normalize();
      const desiredX = (fwd.x * fwdIn + right.x * strIn) * SPEED;
      const desiredZ = (fwd.z * fwdIn + right.z * strIn) * SPEED;
      const moving = Math.abs(fwdIn) + Math.abs(strIn) > 0;
      if (moving) {
        // normalise diagonals
        const len = Math.hypot(desiredX, desiredZ) || 1;
        const nx = (desiredX / len) * SPEED;
        const nz = (desiredZ / len) * SPEED;
        this.vel.x = damp(this.vel.x, nx, 9, dt);
        this.vel.y = damp(this.vel.y, nz, 9, dt);
      } else {
        this.vel.x = damp(this.vel.x, 0, 12, dt);
        this.vel.y = damp(this.vel.y, 0, 12, dt);
        if (Math.abs(this.vel.x) < 0.002) this.vel.x = 0;
        if (Math.abs(this.vel.y) < 0.002) this.vel.y = 0;
      }
      const b = this.lab.roomBounds;
      let nx = clamp(cam.position.x + this.vel.x * dt, b.minX + RADIUS, b.maxX - RADIUS);
      if (this._blockedAt(nx, cam.position.z)) {
        nx = cam.position.x;
        this.vel.x = 0;
      }
      let nz = clamp(cam.position.z + this.vel.y * dt, b.minZ + RADIUS, b.maxZ - RADIUS);
      if (this._blockedAt(nx, nz)) {
        nz = cam.position.z;
        this.vel.y = 0;
      }
      cam.position.x = nx;
      cam.position.z = nz;
      const speed = Math.hypot(this.vel.x, this.vel.y);
      this.moveAmt = damp(this.moveAmt, speed > 0.2 ? clamp(speed / SPEED, 0, 1) : 0, 8, dt);
      if (speed > 0.2) this.bobPhase += dt * (7.2 + speed * 1.4);
    } else {
      this.vel.x = 0;
      this.vel.y = 0;
      this.moveAmt = damp(this.moveAmt, 0, 8, dt);
    }
    if (!this.isLocked) {
      this.moveAmt = damp(this.moveAmt, 0, 8, dt);
      return;
    }
    const bobY = Math.sin(this.bobPhase * 2) * 0.016 * this.moveAmt;
    const sway = Math.cos(this.bobPhase) * 0.01 * this.moveAmt;
    cam.position.y = this.lab.FLOOR_Y + EYE + bobY;
    // keep a gentle roll on top of the pointer-lock pitch/yaw
    const e = cam.rotation;
    e.z = damp(e.z, sway, 12, dt);
  }

  _updateHoverState() {
    const view = document.getElementById('view-bench');
    const visible = (!view || view.classList.contains('active')) && this.lab.container.offsetParent !== null;
    if (this.hoveredDesc) {
      this.hoveredDesc.hovered = false;
      this.hoveredDesc = null;
    }
    this.hoveredTarget = null;
    this.ctx.controls.walking = null;
    this.pourTarget = null;
    this.placeTarget = null;
    if (!this.isLocked || !visible) {
      this.ghost.visible = false;
      this._setPrompt(null);
      return;
    }
    this.camera.updateMatrixWorld(true);
    this.raycaster.setFromCamera(CENTER, this.camera);
    if (this.hold) this._updateHeldHover();
    else this._updateFreeHover();
  }

  _updateHandHint() {
    const h = this.hold;
    if (!h) {
      this._setHand('');
      return;
    }
    if (h.kind === 'reagent') {
      const stock = this.game.inventoryQty(h.itemId);
      const unit = h.def.unit || 'mL';
      this._setHand(`${h.def.name}, ${h.amount.toFixed(0)} ${unit} in hand${stock < 0.1 ? ', out of stock' : ''}`);
    } else if (h.kind === 'apparatusItem') {
      this._setHand(`${shortName(h.def)} in hand`);
    } else if (h.kind === 'shippingBottle') {
      const name = h.bottle.label?.name || analyzeContents(h.bottle.contents)?.product?.name || 'Bottle';
      this._setHand(`${name} bottle in hand`);
    } else if (h.kind === 'box') {
      this._setHand(`${h.box.sealed ? 'Sealed parcel' : 'Shipping box'} in hand`);
    }
  }

  _updateViewmodel(dt, t) {
    const h = this.hold;
    if (!h) return;
    const vm = h.viewmodel;
    this.equip = Math.min(1, this.equip + dt * 4.8);
    const e = 1 - Math.pow(1 - this.equip, 3);
    const bobK = (vm.bob ?? 1) * this.moveAmt;
    const bx = Math.sin(this.bobPhase) * 0.02 * bobK + Math.sin(t * 1.35) * 0.004;
    const by = -Math.abs(Math.cos(this.bobPhase)) * 0.017 * bobK + Math.sin(t * 1.7) * 0.0035;
    const pourTilt = h.kind === 'reagent' && this.isPouring ? 1 : 0;
    this._pourTilt = damp(this._pourTilt, pourTilt, 11, dt);
    const pt = this._pourTilt;

    let tx = vm.base[0] + bx;
    let ty = vm.base[1] + by - (1 - e) * 0.26;
    let tz = vm.base[2];
    let rx = vm.rot[0];
    let ry = vm.rot[1];
    let rz = vm.rot[2];

    if (h.kind === 'reagent') {
      tx = lerp(tx, 0.17, pt);
      ty = lerp(ty, -0.095, pt);
      tz = lerp(tz, -0.5, pt);
      rz += pt * 1.12 + Math.sin(t * 9.5) * 0.02 * pt;
      rx += pt * 0.22;
    }
    this._vmPos.x = damp(this._vmPos.x, tx, 18, dt);
    this._vmPos.y = damp(this._vmPos.y, ty, 18, dt);
    this._vmPos.z = damp(this._vmPos.z, tz, 18, dt);
    this._vmRot.x = damp(this._vmRot.x, rx, 16, dt);
    this._vmRot.y = damp(this._vmRot.y, ry, 16, dt);
    this._vmRot.z = damp(this._vmRot.z, rz, 16, dt);
    const wrapper = h.wrapper;
    wrapper.position.copy(this._vmPos);
    wrapper.rotation.copy(this._vmRot);
    wrapper.scale.setScalar(vm.scale * (0.55 + 0.45 * e));
    // subtle crosshair/prompt state
    if (this.elCross) this.elCross.classList.toggle('holding', !!this.hold);
  }

  update(dt, t) {
    dt = Math.min(dt, 0.05);
    this._updateMovement(dt);
    this._updateHoverState();
    if (this.bench) this._refreshChrome();

    // pouring state
    const h = this.hold;
    const wantPour =
      this.isLocked &&
      h?.kind === 'reagent' &&
      !!this.pourTarget &&
      (this.keys.KeyF || this.mouseDown);
    if (wantPour && !this.isPouring) this._beginPourStream();
    this.isPouring = !!wantPour;
    if (this.isPouring) {
      this._doPour(dt);
      this._wasPouring = true;
    } else if (this._wasPouring) {
      this._wasPouring = false;
      if (this.game.inventoryQty && this.hold?.kind === 'reagent') {
        this.apparatus.syncToState(true);
        this.game.emit('change');
      }
    }

    this._updateViewmodel(dt, t);
    this._updateStream(t);
    this._updateHandHint();
    if (this.elCross) {
      this.elCross.classList.toggle('active', this._promptKey !== '');
      this.elCross.classList.toggle('holding', !!this.hold && this.hold.kind === 'reagent' && this.isPouring);
    }
  }

  reset() {
    if (this.bench) this._closeBench();
    this._clickedBench = null;
    if (document.pointerLockElement === this.dom) {
      try {
        document.exitPointerLock();
      } catch {
        /* ignore */
      }
    }
    if (this.hold) {
      if (this.hold.wrapper?.parent) this.hold.wrapper.parent.remove(this.hold.wrapper);
      if (this.hold.ghostVisual?.parent === this.ghost) this.ghost.remove(this.hold.ghostVisual);
      if (this.hold.kind === 'shippingBottle' || this.hold.kind === 'reagent') freeVisual(this.hold.visual);
    }
    this.hold = null;
    this.lab.hold = null;
    this.ghost.visible = false;
    this.stream.visible = false;
    this.mouseDown = false;
    this.keys = {};
    this.vel.set(0, 0);
    this.bobPhase = 0;
    this.moveAmt = 0;
    this.hoveredDesc = null;
    this.hoveredTarget = null;
    this.pourTarget = null;
    this.placeTarget = null;
    this.isPouring = false;
    this._wasPouring = false;
    this._setPrompt(null);
    this._setHand('');
    const cam = this.camera;
    cam.position.set(SPAWN.x, this.lab.FLOOR_Y + EYE, SPAWN.z);
    cam.rotation.set(-0.12, 0, 0);
    cam.rotation.order = 'YXZ';
    this.orbit.target.set(0, 0.16, 0.42);
    this.orbit.update();
    this._refreshChrome();
  }

  dispose() {
    window.removeEventListener('keydown', this._onKeyDown);
    window.removeEventListener('keyup', this._onKeyUp);
    this.dom.removeEventListener('mousedown', this._onMouseDown);
    window.removeEventListener('mouseup', this._onMouseUp);
    this.dom.removeEventListener('contextmenu', this._onContext);
    window.removeEventListener('blur', this._onBlur);
    this.dom.removeEventListener('dblclick', this._onDblClick);
    this.dom.removeEventListener('pointerdown', this._onPointerDown);
    if (this.elEnter && this._onEnterClick) this.elEnter.removeEventListener('click', this._onEnterClick);
    this.plc.removeEventListener('lock', this._onLock);
    this.plc.removeEventListener('unlock', this._onUnlock);
    this.plc.dispose?.();
    this.orbit.dispose?.();
  }
}
