import * as THREE from 'three';
import { ITEMS } from '../data/catalog.js';
import { createGlassware, updateLiquidVisual, MATERIALS } from './glassware.js';
import { emptyContents, cloneContents, analyzeContents } from '../sim/chemistry.js';

let uidCounter = 0;
function genUid() {
  uidCounter += 1;
  return `node-${Date.now().toString(36).slice(-4)}-${uidCounter}`;
}

const Z_AXIS = new THREE.Vector3(0, 0, 1);
const SUPPORT_TOP = { mantle: 0.14, jack: 0.46 };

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
      kind: def.kind,
      capacity: def.capacity || 0,
      contents: built.liquid ? (opts.contents ? cloneContents(opts.contents) : emptyContents()) : null,
      mantle: def.kind === 'mantle' ? { on: false, power: 0.7, ...(opts.mantle || {}) } : null,
      burette: def.kind === 'burette' ? { volume: 0 } : null,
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
      const isGlass = obj.material === MATERIALS.glass || obj.material === MATERIALS.bubble;
      const isLiquid = obj === node.liquid || obj === node.buretteLiquid;
      obj.castShadow = !isGlass && !isLiquid;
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
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.078, 0.0075, 8, 32), ringMat);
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
      });
    }
    for (const c of connections) {
      const a = this.nodes.get(c.a.uid);
      const b = this.nodes.get(c.b.uid);
      if (!a || !b) continue;
      const pa = a.ports.find((p) => p.id === c.a.port);
      const pb = b.ports.find((p) => p.id === c.b.port);
      if (!pa || !pb || pa.type === pb.type || pa.size !== pb.size) continue;
      this.connections.push({ id: c.id || genUid(), a: { ...c.a }, b: { ...c.b } });
    }
    this._rebuildAssemblies();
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

  freeSpot() {
    const candidates = [
      [-0.2, 0.12], [0.28, -0.12], [0.66, 0.2], [0.92, -0.22], [0.06, 0.36],
      [-0.9, 0.28], [0.5, 0.36], [-0.12, -0.3], [0.95, 0.32], [0.42, 0.06],
    ];
    for (const [x, z] of candidates) {
      let ok = true;
      for (const n of this.nodes.values()) {
        if (n.kind === 'mantle' || n.kind === 'jack') continue;
        const dx = n.group.position.x - x;
        const dz = n.group.position.z - z;
        if (Math.hypot(dx, dz) < 0.36) {
          ok = false;
          break;
        }
      }
      if (ok) return [x, z];
    }
    return [(Math.random() - 0.5) * 1.6, (Math.random() - 0.5) * 0.6];
  }

  placeFromInventory(itemId) {
    if (this.game.inventoryQty(itemId) < 1) {
      this.game.notify('None left in inventory.', 'amber', 'INVENTORY');
      return null;
    }
    const def = ITEMS[itemId];
    const [x, z] = this.freeSpot();
    let y = 0;
    if (def.kind === 'vessel') {
      // auto-seat on an empty mantle or lab jack if one is close
      for (const n of this.nodes.values()) {
        if (n.kind !== 'mantle' && n.kind !== 'jack') continue;
        if (Math.hypot(n.group.position.x - x, n.group.position.z - z) < 0.42) {
          y = SUPPORT_TOP[n.kind];
          break;
        }
      }
    }
    const node = this.createNode(itemId, { position: [x, y, z] });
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

  compatiblePorts(portA, portB) {
    return portA.type !== portB.type && portA.size === portB.size;
  }

  canConnect(nodeA, portA, nodeB, portB) {
    if (!nodeA || !nodeB || nodeA.uid === nodeB.uid) return false;
    if (this.isPortConnected(nodeA.uid, portA.id) || this.isPortConnected(nodeB.uid, portB.id)) return false;
    if (!this.compatiblePorts(portA, portB)) return false;
    return !nodeA.assembly.has(nodeB.uid);
  }

  _supportRank(node) {
    if (!node) return 0;
    let rank = 0;
    for (const memberUid of node.assembly) {
      const m = this.nodes.get(memberUid);
      if (!m || m.kind !== 'vessel') continue;
      for (const s of this.nodes.values()) {
        if (s.kind !== 'mantle' && s.kind !== 'jack') continue;
        const dx = s.group.position.x - m.group.position.x;
        const dz = s.group.position.z - m.group.position.z;
        if (Math.hypot(dx, dz) > 0.42) continue;
        const top = SUPPORT_TOP[s.kind];
        if (Math.abs(m.group.position.y - top) < 0.06) {
          rank = Math.max(rank, s.kind === 'mantle' ? 2 : 1);
        }
      }
    }
    return rank;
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

    const pA = this.portWorldPos(A, portA);
    const dA = this.portWorldDir(A, portA);
    const pB = this.portWorldPos(B, portB);
    const dB = this.portWorldDir(B, portB);

    const targetDir = dA.clone().negate();
    const q = new THREE.Quaternion().setFromUnitVectors(dB, targetDir);
    const delta = pA.clone().sub(pB).addScaledVector(dA, -0.02);

    for (const memberUid of [...B.assembly]) {
      const n = this.nodes.get(memberUid);
      if (!n) continue;
      const rel = n.group.position.clone().sub(pB).applyQuaternion(q);
      n.group.position.copy(pB).add(rel).add(delta);
      n.group.quaternion.premultiply(q);
    }

    const conn = {
      id: genUid(),
      a: { uid: A.uid, port: portA.id },
      b: { uid: B.uid, port: portB.id },
    };
    this.connections.push(conn);
    this._rebuildAssemblies();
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
    this.connections.splice(idx, 1);
    this._rebuildAssemblies();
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
    this.connections = this.connections.filter((c) => c.a.uid !== uidValue && c.b.uid !== uidValue);
    if (this.connections.length === before) return;
    this._rebuildAssemblies();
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
      const free = sel.ports.find((sp) => !this.isPortConnected(sel.uid, sp.id));
      if (free && !this.compatiblePorts(free, p)) {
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
        startPoint: this._planePoint(ndc),
        origins: new Map([...members].map((m) => [m, this.nodes.get(m).group.position.clone()])),
      };
      this.lab.renderer.domElement.style.cursor = 'grabbing';
    } else {
      this._emptyDown = { x: e.clientX, y: e.clientY };
    }
  }

  _planePoint(ndc) {
    this.raycaster.setFromCamera(ndc, this.lab.camera);
    const hit = this.raycaster.ray.intersectPlane(this._dragPlane, this._planeHit);
    return hit ? hit.clone() : null;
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
      drag.startPoint = this._planePoint(this.lab.ndcFromEvent(e));
    }
    if (!drag.startPoint) return;
    const cur = this._planePoint(this.lab.ndcFromEvent(e));
    if (!cur) return;
    const delta = cur.clone().sub(drag.startPoint);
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
        } else if (n.kind === 'mantle' || n.kind === 'jack') {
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

  _vesselSeatedOn(v, s) {
    const dx = s.group.position.x - v.group.position.x;
    const dz = s.group.position.z - v.group.position.z;
    const dy = v.group.position.y - s.group.position.y;
    return Math.hypot(dx, dz) < 0.42 && Math.abs(dy - SUPPORT_TOP[s.kind]) < 0.05;
  }

  _supportUnder(v) {
    for (const s of this.nodes.values()) {
      if (s.kind !== 'mantle' && s.kind !== 'jack') continue;
      if (this._vesselSeatedOn(v, s)) return s;
    }
    return null;
  }

  /** After a drag, seat loose vessels on a mantle / lab jack or set apparatus down on the bench. */
  _settleAssembly(uidValue) {
    const node = this.nodes.get(uidValue);
    if (!node) return;
    const members = [...node.assembly].map((u) => this.nodes.get(u)).filter(Boolean);
    const vessels = members.filter((n) => n.kind === 'vessel');
    if (!vessels.length) {
      if (node.kind === 'mantle' || node.kind === 'jack' || node.kind === 'decor') node.group.position.y = 0;
      return;
    }
    if (node.assembly.size === 1 && node.kind === 'vessel') {
      // Loose vessel: snap onto a nearby mantle / jack, else rest on the bench.
      let seated = false;
      for (const s of this.nodes.values()) {
        if (s.kind !== 'mantle' && s.kind !== 'jack') continue;
        const dx = s.group.position.x - node.group.position.x;
        const dz = s.group.position.z - node.group.position.z;
        if (Math.hypot(dx, dz) < 0.34) {
          node.group.position.set(s.group.position.x, s.group.position.y + SUPPORT_TOP[s.kind], s.group.position.z);
          seated = true;
          break;
        }
      }
      if (!seated) node.group.position.y = 0;
      return;
    }
    // Connected apparatus: if no carried support holds it, set it down on the bench.
    if (vessels.some((v) => this._supportUnder(v))) return;
    const minY = Math.min(...vessels.map((v) => v.group.position.y));
    if (minY > 0.001) for (const m of members) m.group.position.y -= minY;
  }

  /* ---------------- helpers for UI ---------------- */

  vesselOnMantle(mantleNode) {
    for (const n of this.nodes.values()) {
      if (n.kind !== 'vessel') continue;
      const dx = mantleNode.group.position.x - n.group.position.x;
      const dz = mantleNode.group.position.z - n.group.position.z;
      const dy = n.group.position.y - mantleNode.group.position.y;
      if (Math.hypot(dx, dz) < 0.42 && dy > 0.02 && dy < 0.45) return n;
    }
    return null;
  }

  jackUnder(vesselNode) {
    for (const s of this.nodes.values()) {
      if (s.kind !== 'jack') continue;
      const dx = s.group.position.x - vesselNode.group.position.x;
      const dz = s.group.position.z - vesselNode.group.position.z;
      if (Math.hypot(dx, dz) < 0.42 && Math.abs(vesselNode.group.position.y - SUPPORT_TOP.jack) < 0.08) return s;
    }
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
