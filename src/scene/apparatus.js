import * as THREE from 'three';
import { ITEMS } from '../data/catalog.js';
import { MM, NS } from '../data/glassDims.js';
import { createGlassware, updateLiquidVisual } from './glassware.js';
import { emptyContents, cloneContents, analyzeContents } from '../sim/chemistry.js';
import { clampJack, isSupport, JACK_REST, seatHeight } from './seating.js';
import { lowestPoint, matePose, pickRoot, solveAssembly, vesselsUpright } from './rig.js';

let uidCounter = 0;
function genUid() {
  uidCounter += 1;
  return `node-${Date.now().toString(36).slice(-4)}-${uidCounter}`;
}

const Z_AXIS = new THREE.Vector3(0, 0, 1);
const SEAT_REACH = 0.36; // how close to a support a vessel must be let go to be seated on it
const BENCH = { minX: -1.34, maxX: 1.34, reach: 1.22 };

/**
 * Can these two ports be joined? Same size, cone to socket. A flask never goes
 * straight onto the sloping condenser or side arm: it would hang at an angle, so
 * the receiving adapter has to turn the line downwards first.
 */
export function canMate(kindA, portA, kindB, portB) {
  return portA.type !== portB.type && portA.size === portB.size && !needsAdapter(kindA, portA, kindB, portB);
}

export function needsAdapter(kindA, portA, kindB, portB) {
  const sloping = (kind, port) => (kind === 'condenser' && port.id === 'cone-out') || (kind === 'stillHead' && port.id === 'cone-side');
  return (sloping(kindA, portA) && kindB === 'vessel') || (sloping(kindB, portB) && kindA === 'vessel');
}

export class Apparatus {
  constructor(labScene, game, hooks = {}) {
    this.lab = labScene;
    this.game = game;
    this.hooks = hooks;
    this.scene = labScene.scene;
    this.root = new THREE.Group();
    this.root.name = 'apparatus';
    this.scene.add(this.root);

    this.nodes = new Map();
    this.connections = [];
    this.selectedUid = null;
    this.portHits = [];
    this.raycaster = new THREE.Raycaster();
    this._drag = null;
    this._emptyDown = null;
    this._dragPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -0.2);
    this._planeHit = new THREE.Vector3();

    this.boxHelper = new THREE.BoxHelper(new THREE.Object3D(), 0xf59e0b);
    this.boxHelper.visible = false;
    this.boxHelper.material.depthTest = false;
    this.boxHelper.material.transparent = true;
    this.boxHelper.material.opacity = 0.85;
    this.boxHelper.renderOrder = 15;
    this.scene.add(this.boxHelper);

    this._onPointerDown = this._handlePointerDown.bind(this);
    this._onPointerMove = this._handlePointerMove.bind(this);
    this._onPointerUp = this._handlePointerUp.bind(this);
    const el = this.lab.renderer.domElement;
    el.addEventListener('pointerdown', this._onPointerDown);
    window.addEventListener('pointermove', this._onPointerMove);
    window.addEventListener('pointerup', this._onPointerUp);
  }

  /* ---------------- node lifecycle ---------------- */

  createNode(itemId, opts = {}) {
    const def = ITEMS[itemId];
    if (!def) return null;
    const built = createGlassware(def);
    const uidValue = opts.uid || genUid();
    const group = built.group;
    group.name = uidValue;
    if (opts.position) group.position.fromArray(opts.position);
    if (opts.quaternion) group.quaternion.fromArray(opts.quaternion);

    const node = {
      uid: uidValue,
      itemId,
      def,
      group,
      ports: built.ports || [],
      bounds: built.bounds,
      kind: def.kind,
      capacity: def.capacity || 0,
      contents: built.liquid ? (opts.contents ? cloneContents(opts.contents) : emptyContents()) : null,
      mantle: def.kind === 'mantle' ? { on: false, power: 0.7, ...(opts.mantle || {}) } : null,
      burette: def.kind === 'burette' ? { volume: 0, ...(opts.burette || {}) } : null,
      jack: def.kind === 'jack' ? { height: JACK_REST, ...(opts.jack || {}) } : null,
      setJackHeight: built.setHeight || null,
      liquid: built.liquid || null,
      liquidSpec: built.liquidSpec || null,
      bubbles: built.bubbles || null,
      glowMat: built.glowMat || null,
      ledMat: built.ledMat || null,
      buretteLiquid: built.buretteLiquid || null,
      assembly: new Set([uidValue]),
      portRings: [],
      portHits: [],
      analysis: null,
      boiling: false,
      condensing: false,
    };

    // Tag meshes for raycasting / shadows.
    group.traverse((obj) => {
      if (!obj.isMesh) return;
      obj.userData.nodeUid = uidValue;
      obj.castShadow = !obj.material.transparent; // glass, print and liquids let light through
      obj.receiveShadow = false;
    });

    // Port highlight rings + invisible hit spheres.
    for (const p of node.ports) {
      const ringMat = new THREE.MeshBasicMaterial({
        color: 0xf59e0b,
        transparent: true,
        opacity: 0.9,
        depthTest: false,
        depthWrite: false,
      });
      const ring = new THREE.Mesh(new THREE.TorusGeometry((NS[p.size].rim / 2) * MM + 0.012, 0.006, 8, 32), ringMat);
      ring.position.copy(p.localPos);
      ring.quaternion.setFromUnitVectors(Z_AXIS, p.localDir);
      ring.renderOrder = 20;
      ring.visible = false;
      ring.userData.portRing = true;
      ring.userData.nodeUid = uidValue;
      group.add(ring);
      node.portRings.push(ring);

      const hitMat = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, colorWrite: false });
      const hit = new THREE.Mesh(new THREE.SphereGeometry(0.115, 10, 8), hitMat);
      hit.position.copy(p.localPos);
      hit.userData.portHit = { uid: uidValue, portId: p.id };
      hit.userData.nodeUid = uidValue;
      hit.userData.active = false;
      group.add(hit);
      node.portHits.push(hit);
    }

    node.setJackHeight?.(node.jack.height);
    this.nodes.set(uidValue, node);
    this.root.add(group);
    this._refreshPortHits();
    if (node.contents) node.analysis = analyzeContents(node.contents);
    return node;
  }

  _refreshPortHits() {
    this.portHits = [];
    for (const n of this.nodes.values()) {
      for (const h of n.portHits) this.portHits.push(h);
    }
  }

  clear() {
    for (const node of this.nodes.values()) this.root.remove(node.group);
    this.nodes.clear();
    this.connections = [];
    this.portHits = [];
    this.select(null);
  }

  loadFromState(placements = [], connections = []) {
    this.clear();
    for (const p of placements) {
      this.createNode(p.itemId, {
        uid: p.uid,
        position: p.position,
        quaternion: p.quaternion,
        contents: p.contents,
        mantle: p.mantle,
        burette: p.burette,
        jack: p.jack,
      });
    }
    for (const c of connections) {
      const a = this.nodes.get(c.a.uid);
      const b = this.nodes.get(c.b.uid);
      if (!a || !b) continue;
      const pa = a.ports.find((p) => p.id === c.a.port);
      const pb = b.ports.find((p) => p.id === c.b.port);
      if (!pa || !pb || !canMate(a.kind, pa, b.kind, pb)) continue;
      this.connections.push({ id: c.id || genUid(), a: { ...c.a }, b: { ...c.b } });
    }
    this._rebuildAssemblies();
    const setups = [...new Set([...this.nodes.values()].map((n) => n.assembly))];
    const jacks = setups.filter((asm) => asm.size > 1).flatMap((asm) => this._jacksUnder(asm));
    for (const asm of setups) {
      if (asm.size > 1) this._poseAssembly(asm);
      this._dropToRest(asm);
    }
    this._followWithJacks(jacks);
    for (const asm of setups) if (asm.size > 1) this._keepOnBench(this.nodes.get([...asm][0]));
    this.updatePortHighlights();
    this._refreshPortHits();
  }

  serialize() {
    return {
      placements: [...this.nodes.values()].map((n) => ({
        uid: n.uid,
        itemId: n.itemId,
        position: n.group.position.toArray(),
        quaternion: n.group.quaternion.toArray(),
        contents: n.contents ? cloneContents(n.contents) : null,
        mantle: n.mantle ? { ...n.mantle } : null,
        burette: n.burette ? { ...n.burette } : null,
        jack: n.jack ? { ...n.jack } : null,
      })),
      connections: this.connections.map((c) => ({ id: c.id, a: { ...c.a }, b: { ...c.b } })),
    };
  }

  syncToState(save = true) {
    const data = this.serialize();
    this.game.state.placements = data.placements;
    this.game.state.connections = data.connections;
    if (save) this.game.save();
  }

  /* ---------------- placement ---------------- */

  _footprint(node) {
    node.group.updateMatrixWorld(true);
    return node.bounds.clone().applyMatrix4(node.group.matrixWorld);
  }

  /** First spot on the synthesis bench where a part fits without touching anything. */
  freeSpot(node) {
    const taken = [...this.nodes.values()].filter((n) => n !== node).map((n) => this._footprint(n));
    const b = node.bounds;
    const gap = 0.03;
    const fits = ([x, z]) => {
      const [x0, x1, z0, z1] = [x + b.min.x, x + b.max.x, z + b.min.z, z + b.max.z];
      if (x0 < BENCH.minX || x1 > BENCH.maxX || z0 < -0.6 || z1 > 0.62) return false;
      return taken.every((t) => x1 + gap < t.min.x || x0 - gap > t.max.x || z1 + gap < t.min.z || z0 - gap > t.max.z);
    };
    const spots = [[-0.12, 0.12], [0.28, -0.12], [0.66, 0.2], [0.92, -0.22], [0.06, 0.36], [0.5, 0.36], [0.95, 0.32]];
    for (const z of [0.5, 0.42, -0.42, -0.5, 0.2, 0, -0.2]) for (let x = -1.2; x <= 1.21; x += 0.1) spots.push([x, z]);
    return spots.find(fits) || [(Math.random() - 0.5) * 1.6, (Math.random() - 0.5) * 0.6];
  }

  placeFromInventory(itemId) {
    if (this.game.inventoryQty(itemId) < 1) {
      this.game.notify('None left in inventory.', 'amber', 'INVENTORY');
      return null;
    }
    const def = ITEMS[itemId];
    const node = this.createNode(itemId);
    // a boiling flask goes straight into an empty mantle
    const mantle = def.role === 'boil' && [...this.nodes.values()].find((n) => n.kind === 'mantle' && !this._vesselOn(n));
    if (mantle) {
      this._seatOn(node, mantle);
    } else {
      const [x, z] = this.freeSpot(node);
      node.group.position.set(x, -node.bounds.min.y, z);
    }
    this._fitJacks();
    this.game.removeInventory(itemId, 1);
    this.select(node.uid);
    this.syncToState(true);
    this.game.emit('change');
    this.game.notify(`${def.name} placed on the bench.`, 'cyan', 'BENCH');
    return node;
  }

  removeNode(uidValue, { returnToInventory = true, commit = true } = {}) {
    const node = this.nodes.get(uidValue);
    if (!node) return;
    const hadLiquid = node.contents && node.contents.volume > 0.5;
    const vol = hadLiquid ? node.contents.volume : 0;
    this.connections = this.connections.filter((c) => c.a.uid !== uidValue && c.b.uid !== uidValue);
    this.root.remove(node.group);
    this.nodes.delete(uidValue);
    if (returnToInventory) this.game.addInventory(node.itemId, 1);
    if (this.selectedUid === uidValue) this.select(null);
    this._rebuildAssemblies();
    for (const m of node.assembly) if (this.nodes.has(m)) this._dropToRest(this.nodes.get(m).assembly);
    this.updatePortHighlights();
    this._refreshPortHits();
    if (hadLiquid) this.game.notify(`${vol.toFixed(0)} mL of liquid was discarded with the glassware.`, 'amber', 'BENCH');
    if (commit) {
      this.syncToState(true);
      this.game.emit('change');
    }
  }

  /* ---------------- ports / connections ---------------- */

  getSelected() {
    return this.selectedUid ? this.nodes.get(this.selectedUid) || null : null;
  }

  portWorldPos(node, p) {
    return p.localPos.clone().applyQuaternion(node.group.quaternion).add(node.group.position);
  }

  portWorldDir(node, p) {
    return p.localDir.clone().applyQuaternion(node.group.quaternion).normalize();
  }

  isPortConnected(uidValue, portId) {
    return this.connections.some(
      (c) => (c.a.uid === uidValue && c.a.port === portId) || (c.b.uid === uidValue && c.b.port === portId)
    );
  }

  canConnect(nodeA, portA, nodeB, portB) {
    if (!nodeA || !nodeB || nodeA.uid === nodeB.uid) return false;
    if (this.isPortConnected(nodeA.uid, portA.id) || this.isPortConnected(nodeB.uid, portB.id)) return false;
    if (!canMate(nodeA.kind, portA, nodeB.kind, portB)) return false;
    if (nodeA.assembly.has(nodeB.uid)) return false;
    const members = [...nodeA.assembly, ...nodeB.assembly].map((u) => this.nodes.get(u));
    const root = this._rootOf(members);
    const links = [...this.connections, { a: { uid: nodeA.uid, port: portA.id }, b: { uid: nodeB.uid, port: portB.id } }];
    return vesselsUpright(members, solveAssembly(members, links, root, root.group));
  }

  /** 2: a vessel of the assembly sits in a mantle, 1: on a lab jack, 0: neither. */
  _supportRank(node) {
    let rank = 0;
    for (const m of node ? node.assembly : []) {
      const kind = this._supportUnder(this.nodes.get(m))?.kind;
      if (kind) rank = Math.max(rank, kind === 'mantle' ? 2 : 1);
    }
    return rank;
  }

  _rootOf(members) {
    return pickRoot(members, (m) => {
      const kind = m.group ? this._supportUnder(m)?.kind : null;
      return kind === 'mantle' ? 2 : kind ? 1 : 0;
    });
  }

  /** Stand an assembly up from its root: vessels upright, every cone seated in its socket. */
  _poseAssembly(asm) {
    const members = [...asm].map((u) => this.nodes.get(u)).filter(Boolean);
    const root = this._rootOf(members);
    for (const [u, pose] of solveAssembly(members, this.connections, root, root.group)) {
      const g = this.nodes.get(u).group;
      g.position.copy(pose.position);
      g.quaternion.copy(pose.quaternion);
    }
  }

  _solveSnap(node, port, held, heldPort) {
    const piece = { uid: 'held-part', kind: held.def.kind, def: held.def, ports: held.ports };
    const members = [...node.assembly].map((u) => this.nodes.get(u)).concat(piece);
    const start = matePose(node.group, port, heldPort);
    const root = this._rootOf(members);
    const links = [...this.connections, { a: { uid: node.uid, port: port.id }, b: { uid: piece.uid, port: heldPort.id } }];
    return { members, poses: solveAssembly(members, links, root, root === piece ? start : root.group) };
  }

  /** Where a part in the player's hands would end up if it were snapped on now. */
  previewSnap(node, port, held, heldPort) {
    return this._solveSnap(node, port, held, heldPort).poses.get('held-part');
  }

  /** Would every flask still hang straight with the held part snapped on? */
  snapsUpright(node, port, held, heldPort) {
    const { members, poses } = this._solveSnap(node, port, held, heldPort);
    return vesselsUpright(members, poses);
  }

  connect(uidA, portAId, uidB, portBId, { commit = true } = {}) {
    let A = this.nodes.get(uidA);
    let B = this.nodes.get(uidB);
    let portA = A?.ports.find((p) => p.id === portAId);
    let portB = B?.ports.find((p) => p.id === portBId);
    if (!A || !B || !portA || !portB) return null;
    if (!this.canConnect(A, portA, B, portB)) return null;

    // Anchor the better-supported assembly (flask on mantle wins over loose parts).
    if (this._supportRank(B) > this._supportRank(A)) {
      [A, B] = [B, A];
      [portA, portB] = [portB, portA];
    }
    // Lab jacks under the part that moves travel with it.
    const jacks = this._jacksUnder(B.assembly);

    const start = matePose(A.group, portA, portB);
    const inverse = B.group.quaternion.clone().invert();
    for (const m of [...B.assembly]) {
      const n = this.nodes.get(m);
      if (n === B) continue;
      const rel = n.group.position.clone().sub(B.group.position).applyQuaternion(inverse);
      n.group.position.copy(rel.applyQuaternion(start.quaternion).add(start.position));
      n.group.quaternion.premultiply(inverse).premultiply(start.quaternion);
    }
    B.group.position.copy(start.position);
    B.group.quaternion.copy(start.quaternion);

    const conn = {
      id: genUid(),
      a: { uid: A.uid, port: portA.id },
      b: { uid: B.uid, port: portB.id },
    };
    this.connections.push(conn);
    this._rebuildAssemblies();
    this._poseAssembly(A.assembly);
    this._dropToRest(A.assembly);
    this._followWithJacks(jacks);
    this._keepOnBench(A);
    this.updatePortHighlights();
    this._refreshPortHits();
    if (commit) {
      this.syncToState(true);
      this.game.emit('change');
      this.game.notify(`${A.def.name} snapped to ${B.def.name}.`, 'cyan', 'JOINT');
    }
    if (this.hooks.onChange) this.hooks.onChange();
    return conn;
  }

  disconnect(connId, { commit = true } = {}) {
    const idx = this.connections.findIndex((c) => c.id === connId);
    if (idx < 0) return;
    const [conn] = this.connections.splice(idx, 1);
    this._rebuildAssemblies();
    this._settleFreed([conn.a.uid, conn.b.uid]);
    this.updatePortHighlights();
    this._refreshPortHits();
    if (commit) {
      this.syncToState(true);
      this.game.emit('change');
    }
    if (this.hooks.onChange) this.hooks.onChange();
  }

  disconnectNode(uidValue, { commit = true } = {}) {
    const before = this.connections.length;
    const members = [...(this.nodes.get(uidValue)?.assembly || [])];
    this.connections = this.connections.filter((c) => c.a.uid !== uidValue && c.b.uid !== uidValue);
    if (this.connections.length === before) return;
    this._rebuildAssemblies();
    this._settleFreed(members);
    this.updatePortHighlights();
    this._refreshPortHits();
    if (commit) {
      this.syncToState(true);
      this.game.emit('change');
    }
    if (this.hooks.onChange) this.hooks.onChange();
  }

  _rebuildAssemblies() {
    const parent = new Map();
    const find = (x) => {
      while (parent.get(x) !== x) {
        parent.set(x, parent.get(parent.get(x)));
        x = parent.get(x);
      }
      return x;
    };
    for (const uidValue of this.nodes.keys()) parent.set(uidValue, uidValue);
    for (const c of this.connections) {
      if (!this.nodes.has(c.a.uid) || !this.nodes.has(c.b.uid)) continue;
      const ra = find(c.a.uid);
      const rb = find(c.b.uid);
      if (ra !== rb) parent.set(ra, rb);
    }
    const groups = new Map();
    for (const uidValue of this.nodes.keys()) {
      const r = find(uidValue);
      if (!groups.has(r)) groups.set(r, new Set());
      groups.get(r).add(uidValue);
    }
    for (const n of this.nodes.values()) n.assembly = groups.get(find(n.uid)) || new Set([n.uid]);
  }

  updatePortHighlights() {
    const sel = this.getSelected();
    for (const node of this.nodes.values()) {
      for (let i = 0; i < node.ports.length; i++) {
        const p = node.ports[i];
        const ring = node.portRings[i];
        const hit = node.portHits[i];
        let visible = false;
        let color = 0xf59e0b;
        if (sel && !this.isPortConnected(node.uid, p.id)) {
          if (node.uid === sel.uid) {
            visible = true;
          } else if (sel.ports.some((sp) => this.canConnect(sel, sp, node, p))) {
            visible = true;
            color = 0x06b6d4;
          }
        }
        ring.visible = visible;
        ring.material.color.setHex(color);
        hit.userData.active = visible;
      }
    }
  }

  select(uidValue) {
    if (uidValue && !this.nodes.has(uidValue)) uidValue = null;
    this.selectedUid = uidValue || null;
    this.updatePortHighlights();
    const node = this.getSelected();
    if (node) {
      this.boxHelper.setFromObject(node.group);
      this.boxHelper.visible = true;
    } else {
      this.boxHelper.visible = false;
    }
    if (this.hooks.onSelect) this.hooks.onSelect(node);
  }

  /* ---------------- pointer interaction ---------------- */

  _activePortHit(ndc) {
    this.raycaster.setFromCamera(ndc, this.lab.camera);
    const hits = this.raycaster.intersectObjects(this.portHits, false);
    for (const h of hits) {
      if (h.object.userData.active) return h.object.userData.portHit;
    }
    return null;
  }

  _nodeHit(ndc) {
    this.raycaster.setFromCamera(ndc, this.lab.camera);
    const hits = this.raycaster.intersectObjects(this.root.children, true);
    for (const h of hits) {
      const ud = h.object.userData;
      if (!ud || !ud.nodeUid) continue;
      if (ud.portRing || ud.portHit) continue;
      this._hitPoint = h.point;
      return this.nodes.get(ud.nodeUid) || null;
    }
    return null;
  }

  _handlePortClick(uidValue, portId) {
    const node = this.nodes.get(uidValue);
    const p = node?.ports.find((x) => x.id === portId);
    if (!node || !p || this.isPortConnected(uidValue, portId)) return;
    const sel = this.getSelected();
    if (!sel) {
      this.select(uidValue);
      return;
    }
    if (sel.uid === uidValue) return;
    // pick the nearest free compatible port on the selected node
    const candidates = sel.ports.filter((sp) => this.canConnect(sel, sp, node, p));
    if (!candidates.length) {
      const open = sel.ports.filter((sp) => !this.isPortConnected(sel.uid, sp.id));
      const free = open[0];
      const mates = (sp) => sp.type !== p.type && sp.size === p.size;
      if (open.some((sp) => mates(sp) && needsAdapter(sel.kind, sp, node.kind, p))) {
        this.game.notify('Fit a receiving adapter between them, so the flask hangs straight down.', 'amber', 'ADAPTER NEEDED');
      } else if (free && !open.some(mates)) {
        this.game.notify(
          `Incompatible joints: ${sel.def.name} offers ${free.size} ${free.type}; ${node.def.name} has ${p.size} ${p.type}. Cone must meet socket of the same size.`,
          'amber',
          'JOINT MISMATCH'
        );
      } else {
        this.game.notify('Those parts cannot be joined.', 'amber', 'JOINT MISMATCH');
      }
      return;
    }
    const clicked = this.portWorldPos(node, p);
    candidates.sort((a, b) => this.portWorldPos(sel, a).distanceTo(clicked) - this.portWorldPos(sel, b).distanceTo(clicked));
    this.connect(sel.uid, candidates[0].id, uidValue, portId);
  }

  _handlePointerDown(e) {
    if (e.button !== 0) return;
    if (this.lab.fp?.blocksApparatus?.()) return;
    const ndc = this.lab.ndcFromEvent(e);
    const port = this._activePortHit(ndc);
    if (port) {
      e.preventDefault();
      this._handlePortClick(port.uid, port.portId);
      return;
    }
    const node = this._nodeHit(ndc);
    if (node) {
      this.lab.controls.enabled = false;
      const members = this._dragMembers(node);
      this._drag = {
        uid: node.uid,
        startX: e.clientX,
        startY: e.clientY,
        moved: false,
        grab: this._hitPoint.clone(),
        origins: new Map([...members].map((m) => [m, this.nodes.get(m).group.position.clone()])),
      };
      this.lab.renderer.domElement.style.cursor = 'grabbing';
    } else {
      this._emptyDown = { x: e.clientX, y: e.clientY };
    }
  }

  /**
   * How far a drag has moved the setup across the bench. Seen from above, the
   * grabbed point stays under the cursor. Tall glassware is grabbed near eye
   * level, where that is impossible, so there the mouse moves it in proportion.
   */
  _dragDelta(drag, e) {
    const cam = this.lab.camera;
    const slope = (cam.position.y - drag.grab.y) / Math.max(0.01, cam.position.distanceTo(drag.grab));
    if (slope > 0.3) {
      this._dragPlane.constant = -drag.grab.y;
      this.raycaster.setFromCamera(this.lab.ndcFromEvent(e), cam);
      const hit = this.raycaster.ray.intersectPlane(this._dragPlane, this._planeHit);
      return hit ? hit.clone().sub(drag.grab) : null;
    }
    const perPixel = (2 * cam.position.distanceTo(drag.grab) * Math.tan(THREE.MathUtils.degToRad(cam.fov / 2))) / this.lab.renderer.domElement.clientHeight;
    const right = new THREE.Vector3(1, 0, 0).applyQuaternion(cam.quaternion).setY(0).normalize();
    const near = new THREE.Vector3(-right.z, 0, right.x);
    return right.multiplyScalar((e.clientX - drag.startX) * perPixel).addScaledVector(near, (e.clientY - drag.startY) * perPixel * 2);
  }

  _handlePointerMove(e) {
    if (this.lab.fp?.blocksApparatus?.()) return;
    const drag = this._drag;
    if (!drag) return;
    const dx = e.clientX - drag.startX;
    const dy = e.clientY - drag.startY;
    if (!drag.moved) {
      if (Math.hypot(dx, dy) < 4) return;
      drag.moved = true;
    }
    const delta = this._dragDelta(drag, e);
    if (!delta) return;
    // clamp the assembly inside the bench top
    let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
    for (const [uidValue, origin] of drag.origins) {
      const n = this.nodes.get(uidValue);
      if (!n) continue;
      minX = Math.min(minX, origin.x);
      maxX = Math.max(maxX, origin.x);
      minZ = Math.min(minZ, origin.z);
      maxZ = Math.max(maxZ, origin.z);
    }
    if (minX + delta.x < -1.22) delta.x = -1.22 - minX;
    if (maxX + delta.x > 1.22) delta.x = 1.22 - maxX;
    if (minZ + delta.z < -0.48) delta.z = -0.48 - minZ;
    if (maxZ + delta.z > 0.56) delta.z = 0.56 - maxZ;
    for (const [uidValue, origin] of drag.origins) {
      const n = this.nodes.get(uidValue);
      if (!n) continue;
      n.group.position.set(origin.x + delta.x, origin.y, origin.z + delta.z);
    }
    if (this.selectedUid) this.boxHelper.setFromObject(this.getSelected().group);
  }

  _handlePointerUp(e) {
    if (this.lab.fp?.isLocked) {
      this._drag = null;
      this._emptyDown = null;
      return;
    }
    if (this._drag) {
      const drag = this._drag;
      this._drag = null;
      this.lab.controls.enabled = true;
      this.lab.renderer.domElement.style.cursor = '';
      if (drag.moved) {
        this._settleAssembly(drag.uid);
        this.syncToState(true);
        this.game.emit('change');
      } else {
        this.select(drag.uid);
      }
      return;
    }
    if (this._emptyDown) {
      const moved = Math.hypot(e.clientX - this._emptyDown.x, e.clientY - this._emptyDown.y);
      this._emptyDown = null;
      if (moved < 4 && this.selectedUid) this.select(null);
    }
  }

  /** Everything that must travel together when `node` is dragged: its snapped
   *  assembly, any mantle / lab jack carrying a member vessel, and anything
   *  sitting on a carried support. */
  _dragMembers(node) {
    const members = new Set(node.assembly);
    let changed = true;
    while (changed) {
      changed = false;
      for (const m of [...members]) {
        const n = this.nodes.get(m);
        if (!n) continue;
        if (n.kind === 'vessel') {
          const s = this._supportUnder(n);
          if (s && !members.has(s.uid)) { members.add(s.uid); changed = true; }
        } else if (isSupport(n.kind)) {
          for (const v of this.nodes.values()) {
            if (v.kind !== 'vessel' || members.has(v.uid) || !this._vesselSeatedOn(v, n)) continue;
            for (const a of v.assembly) members.add(a);
            changed = true;
          }
        }
      }
    }
    return members;
  }

  _seatY(v, s) {
    return s.group.position.y + seatHeight(s.kind, v.itemId, s.jack?.height);
  }

  _vesselSeatedOn(v, s) {
    const p = v.group.position;
    const q = s.group.position;
    return Math.hypot(p.x - q.x, p.z - q.z) < 0.06 && Math.abs(p.y - this._seatY(v, s)) < 0.03;
  }

  _supportUnder(v) {
    if (v?.kind !== 'vessel') return null;
    for (const s of this.nodes.values()) if (isSupport(s.kind) && this._vesselSeatedOn(v, s)) return s;
    return null;
  }

  _vesselOn(s) {
    for (const v of this.nodes.values()) if (v.kind === 'vessel' && this._vesselSeatedOn(v, s)) return v;
    return null;
  }

  /** Closest mantle or lab jack within reach that is not carrying another vessel. */
  freeSupportNear(x, z, vessel = null, reach = SEAT_REACH) {
    let best = null;
    for (const s of this.nodes.values()) {
      if (!isSupport(s.kind)) continue;
      const d = Math.hypot(s.group.position.x - x, s.group.position.z - z);
      if (d > reach || (best && d >= best.d)) continue;
      const on = this._vesselOn(s);
      if (!on || on === vessel) best = { s, d };
    }
    return best?.s || null;
  }

  /** Move a vessel, with everything joined to it, onto a support. */
  _seatOn(vessel, support) {
    const p = support.group.position;
    const delta = new THREE.Vector3(p.x, this._seatY(vessel, support), p.z).sub(vessel.group.position);
    for (const m of vessel.assembly) this.nodes.get(m).group.position.add(delta);
  }

  /** Height of the surface under a point: the balance pan, or the bench tops at 0. */
  _surfaceY(x, z) {
    const pan = this.lab.surfaces.find((s) => s.kind === 'pan'
      && x >= s.bounds.minX && x <= s.bounds.maxX && z >= s.bounds.minZ && z <= s.bounds.maxZ);
    return pan ? pan.y : 0;
  }

  /** Set an assembly with a vessel but no support down, so its lowest point touches the surface. */
  _dropToRest(asm) {
    const members = [...asm].map((u) => this.nodes.get(u)).filter(Boolean);
    const vessels = members.filter((n) => n.kind === 'vessel');
    if (!vessels.length || vessels.some((v) => this._supportUnder(v))) return;
    const at = this._rootOf(members).group.position;
    const low = Math.min(...members.map((m) => lowestPoint(m.group, m.bounds)));
    for (const m of members) m.group.position.y += this._surfaceY(at.x, at.z) - low;
  }

  _settleFreed(uids) {
    for (const asm of new Set(uids.map((u) => this.nodes.get(u)?.assembly).filter(Boolean))) this._dropToRest(asm);
    this._fitJacks();
  }

  _jacksUnder(asm) {
    return [...asm]
      .map((u) => ({ v: this.nodes.get(u), s: this._supportUnder(this.nodes.get(u)) }))
      .filter((e) => e.s?.kind === 'jack');
  }

  _followWithJacks(pairs) {
    for (const { v, s } of pairs) {
      s.group.position.x = v.group.position.x;
      s.group.position.z = v.group.position.z;
    }
    this._fitJacks();
  }

  /** Raise or lower each lab jack to the vessel hanging above it; a jack that cannot fit makes room. */
  _fitJacks() {
    for (const s of this.nodes.values()) {
      if (s.kind !== 'jack' || this._vesselOn(s)) continue;
      const p = s.group.position;
      const v = [...this.nodes.values()].find((n) => n.kind === 'vessel' && n.assembly.size > 1 && !this._supportUnder(n)
        && Math.hypot(n.group.position.x - p.x, n.group.position.z - p.z) < 0.26);
      if (!v) continue;
      const height = v.group.position.y - p.y;
      if (Math.abs(clampJack(height) - height) < 1e-6) {
        s.jack.height = height;
        s.setJackHeight(height);
        p.x = v.group.position.x;
        p.z = v.group.position.z;
      } else {
        p.z = v.group.position.z + (v.group.position.z > 0.1 ? -0.42 : 0.42);
      }
    }
  }

  /** Slide a long setup sideways when its far end would hang over the edge of the synthesis bench. */
  _keepOnBench(node) {
    const x0 = this._rootOf([...node.assembly].map((u) => this.nodes.get(u))).group.position.x;
    if (x0 < BENCH.minX || x0 > BENCH.maxX) return;
    const members = [...this._dragMembers(node)].map((u) => this.nodes.get(u));
    const xs = members.filter((n) => n.kind !== 'condenser').map((n) => n.group.position.x);
    const over = Math.max(...xs) - BENCH.reach;
    const room = Math.min(...xs) + BENCH.reach;
    const dx = over > 0 ? -Math.min(over, Math.max(0, room)) : room < 0 ? -room : 0;
    if (dx) for (const n of members) n.group.position.x += dx;
  }

  /** After a drag, seat vessels on a mantle / lab jack or set apparatus down on the bench. */
  _settleAssembly(uidValue) {
    const node = this.nodes.get(uidValue);
    if (!node) return;
    const members = [...node.assembly].map((u) => this.nodes.get(u)).filter(Boolean);
    const vessels = members.filter((n) => n.kind === 'vessel');
    if (!vessels.length) {
      if (isSupport(node.kind) || node.kind === 'decor') node.group.position.y = 0;
    } else if (!vessels.some((v) => this._supportUnder(v))) {
      // Seat the boiling flask (or a loose vessel) if a free support is under it.
      const main = this._rootOf(vessels);
      const support = this.freeSupportNear(main.group.position.x, main.group.position.z, main);
      if (support) this._seatOn(main, support);
      else this._dropToRest(node.assembly);
    }
    this._fitJacks();
  }

  /* ---------------- helpers for UI ---------------- */

  vesselOnMantle(mantleNode) {
    return this._vesselOn(mantleNode);
  }

  mantleUnder(vessel) {
    const s = this._supportUnder(vessel);
    return s?.kind === 'mantle' ? s : null;
  }

  jackUnder(vesselNode) {
    for (const s of this.nodes.values()) if (s.kind === 'jack' && this._vesselSeatedOn(vesselNode, s)) return s;
    return null;
  }

  /* ---------------- per-frame visuals ---------------- */

  tick(dt, t) {
    for (const node of this.nodes.values()) {
      if (node.kind === 'vessel') {
        updateLiquidVisual(node);
        if (node.bubbles) {
          const show = !!node.boiling && node.contents && node.contents.volume > 1;
          node.bubbles.group.visible = show;
          if (show) {
            const r = node.bubbles.region;
            for (const s of node.bubbles.spheres) {
              const ud = s.userData;
              const prog = (t * ud.speed + ud.phase) % 1;
              const y = r.y0 + prog * (r.y1 - r.y0);
              const shape = 0.25 + 0.75 * Math.sin(Math.PI * Math.min(1, prog * 1.15));
              const ang = ud.seed * Math.PI * 2;
              s.position.set(
                Math.cos(ang) * r.radius * shape * Math.abs(ud.ox),
                y,
                Math.sin(ang) * r.radius * shape * Math.abs(ud.oz)
              );
              const sc = ud.r * (1 - prog * 0.25);
              s.scale.setScalar(sc);
            }
          }
        }
      } else if (node.kind === 'mantle' && node.glowMat) {
        const on = node.mantle?.on;
        const power = node.mantle?.power ?? 0.7;
        const flicker = on ? 0.9 + 0.1 * Math.sin(t * 7 + node.group.position.x * 9) : 0;
        node.glowMat.emissiveIntensity = on ? (0.35 + power * 1.5) * flicker : 0.04;
        node.glowMat.color.setHex(on ? 0x5a2c05 : 0x2a1608);
        if (node.ledMat) node.ledMat.emissiveIntensity = on ? 2.2 : 0.05;
      } else if (node.kind === 'burette' && node.buretteLiquid) {
        const vol = node.burette?.volume || 0;
        const h = 0.72 * (vol / 50);
        node.buretteLiquid.visible = h > 0.004;
        node.buretteLiquid.scale.y = Math.max(0.001, h);
        node.buretteLiquid.position.y = 0.3 + h / 2;
      }
      for (const ring of node.portRings) {
        if (ring.visible) ring.material.opacity = 0.62 + 0.38 * Math.sin(t * 6);
      }
    }
    const sel = this.getSelected();
    if (sel) {
      this.boxHelper.visible = true;
      this.boxHelper.setFromObject(sel.group);
    } else {
      this.boxHelper.visible = false;
    }
  }

  dispose() {
    const el = this.lab.renderer.domElement;
    el.removeEventListener('pointerdown', this._onPointerDown);
    window.removeEventListener('pointermove', this._onPointerMove);
    window.removeEventListener('pointerup', this._onPointerUp);
  }
}
