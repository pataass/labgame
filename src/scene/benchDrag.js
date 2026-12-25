/**
 * Dragging in bench mode: pieces already standing on one bench are moved with
 * the mouse, and near a matching joint they lift off and connect.
 *
 * Every mouse move starts again from the poses the drag began with, then really
 * connects or sets down the pieces. What the player sees while dragging is
 * therefore exactly what they get when they let go.
 */
import * as THREE from 'three';
import { needsAdapter } from './apparatus.js';
import { REACH } from './clamping.js';
import { isSupport } from './seating.js';
import { lowestPoint } from './rig.js';

const NEAR = 40; // pixels between cursor or joint and the joint it will connect to
const KEEP = 60; // a joint that is already shown is kept a little longer, so it does not flicker

const shortTitle = (n) => n.def.name.split(',')[0];

export class BenchDrag {
  constructor(apparatus) {
    this.app = apparatus;
  }

  /** Poses, joints and clamps of everything, to go back to. */
  snapshot() {
    return {
      nodes: [...this.app.nodes.values()].map((n) => ({
        uid: n.uid,
        position: n.group.position.clone(),
        quaternion: n.group.quaternion.clone(),
        jack: n.jack?.height,
        clamp: n.clamp && { ...n.clamp },
      })),
      connections: [...this.app.connections],
    };
  }

  restore(snap) {
    const { app } = this;
    for (const s of snap.nodes) {
      const n = app.nodes.get(s.uid);
      if (!n) continue;
      n.group.position.copy(s.position);
      n.group.quaternion.copy(s.quaternion);
      if (n.jack && n.jack.height !== s.jack) {
        n.jack.height = s.jack;
        n.setJackHeight(s.jack);
      }
      if (n.clamp) Object.assign(n.clamp, s.clamp);
    }
    app.connections = snap.connections.filter((c) => app.nodes.has(c.a.uid) && app.nodes.has(c.b.uid));
    app._rebuildAssemblies();
  }

  /** The mouse has moved far enough to count as a drag. */
  begin(drag) {
    const { app } = this;
    const node = app.nodes.get(drag.uid);
    drag.start = this.snapshot();
    const local = drag.grab.clone().sub(node.group.position).applyQuaternion(node.group.quaternion.clone().invert());
    drag.left = [];
    let members;
    if (drag.detach) {
      members = this._detach(node, drag);
    } else {
      members = app._dragMembers(node);
      // parts that were taken apart in the air come down to the bench first
      const loose = ![...members].some((u) => ['vessel', 'stand', 'clamp'].includes(app.nodes.get(u).kind)) && !isSupport(node.kind);
      if (loose) this._setDown(node.assembly);
    }
    drag.grab.copy(local.applyQuaternion(node.group.quaternion).add(node.group.position));
    drag.base = this.snapshot();
    drag.origins = new Map([...members].map((u) => [u, app.nodes.get(u).group.position.clone()]));
    app.select(node.uid);
  }

  /** Pull one piece off its joints, clamps and support. A stand keeps its clamps. */
  _detach(node, drag) {
    const { app } = this;
    const members = new Set([node.uid]);
    if (node.kind === 'stand') for (const c of app._clampsOn(node)) members.add(c.uid);
    const freed = new Set([...node.assembly].filter((u) => u !== node.uid));
    for (const c of app._clamps()) {
      if (!c.clamp.grip || (c.clamp.grip !== node.uid && !members.has(c.uid))) continue;
      if (c.clamp.grip !== node.uid) freed.add(c.clamp.grip);
      Object.assign(c.clamp, { grip: null, reach: REACH.rest });
    }
    if (isSupport(node.kind)) {
      const on = app._vesselOn(node);
      if (on) drag.left.push(on.uid);
    }
    app.connections = app.connections.filter((c) => c.a.uid !== node.uid && c.b.uid !== node.uid);
    app._rebuildAssemblies();
    if (node.kind !== 'stand' && !isSupport(node.kind)) this._setDown(node.assembly);
    app._settleFreed([...freed]);
    for (const asm of new Set([...freed].map((u) => app.nodes.get(u).assembly))) {
      const hasVessel = [...asm].some((u) => app.nodes.get(u).kind === 'vessel');
      if (hasVessel || app._clampsHolding(asm).length) continue;
      this._setDown(asm);
      this._makeRoom(asm, members);
    }
    return members;
  }

  /** Stand loose parts upright on the bench top. */
  _setDown(asm) {
    const { app } = this;
    app._poseAssembly(asm);
    const members = [...asm].map((u) => app.nodes.get(u));
    const low = Math.min(...members.map((m) => lowestPoint(m.group, m.bounds)));
    for (const m of members) m.group.position.y -= low;
  }

  /** Move parts that were left over to the nearest free spot on the bench. */
  _makeRoom(asm, ignore) {
    const { app } = this;
    const members = [...asm].map((u) => app.nodes.get(u));
    const box = new THREE.Box3();
    for (const m of members) box.union(app._footprint(m));
    const taken = [...app.nodes.values()]
      .filter((n) => !asm.has(n.uid) && !ignore.has(n.uid) && !n.clamp?.stand)
      .map((n) => app._footprint(n));
    const b = app.bench.bounds;
    const gap = 0.03;
    const spots = [];
    for (let dx = -2.7; dx <= 2.7; dx += 0.09) for (let dz = -1.4; dz <= 1.4; dz += 0.09) spots.push([dx, dz]);
    spots.push([0, 0]);
    spots.sort((p, q) => Math.hypot(...p) - Math.hypot(...q));
    const spot = spots.find(([dx, dz]) => {
      const [x0, x1, z0, z1] = [box.min.x + dx, box.max.x + dx, box.min.z + dz, box.max.z + dz];
      if (x0 < b.minX || x1 > b.maxX || z0 < b.minZ || z1 > b.maxZ) return false;
      return taken.every((t) => x1 + gap < t.min.x || x0 - gap > t.max.x || z1 + gap < t.min.z || z0 - gap > t.max.z);
    });
    if (spot) for (const m of members) m.group.position.add(new THREE.Vector3(spot[0], 0, spot[1]));
  }

  move(drag, e) {
    const { app } = this;
    if (!drag.base) this.begin(drag);
    this.restore(drag.base);
    drag.delta = app._dragDelta(drag, e) || drag.delta || new THREE.Vector3();
    app._slide(drag, drag.delta);

    const near = this._jointNear(drag, e);
    // the target goes first: with equal support it stays where it is and the dragged piece comes to it
    drag.joint = near?.ok && app.connect(near.target.uid, near.targetPort.id, near.node.uid, near.port.id, { commit: false, preview: true }) ? near : null;
    drag.hint = drag.joint
      ? `Let go to connect ${shortTitle(near.node)} to ${shortTitle(near.target)} (${near.port.size})`
      : near?.text || '';
    if (!drag.joint) {
      for (const u of drag.left) app._dropToRest(app.nodes.get(u).assembly);
      app._settleAssembly(drag.uid);
      app.updatePortHighlights();
    }
    // whatever lost its support in the move comes down
    for (const asm of new Set([...app.nodes.values()].map((n) => n.assembly))) app._dropToRest(asm);
    app._refitClamps();
  }

  /**
   * The free joint the dragged pieces should connect to: one under the cursor,
   * one a dragged joint covers on screen, or one hanging right above a flask.
   */
  _jointNear(drag, e) {
    const { app } = this;
    const cam = app.lab.camera;
    const rect = app.lab.renderer.domElement.getBoundingClientRect();
    cam.updateMatrixWorld();
    const toScreen = (v) => {
      const p = v.clone().project(cam);
      return new THREE.Vector2(rect.left + (p.x / 2 + 0.5) * rect.width, rect.top + (0.5 - p.y / 2) * rect.height);
    };
    const cursor = new THREE.Vector2(e.clientX, e.clientY);
    const free = (n) => n.ports.filter((p) => !app.isPortConnected(n.uid, p.id)).map((p) => {
      const world = app.portWorldPos(n, p);
      return { n, p, world, screen: toScreen(world) };
    });
    const mine = [...drag.origins.keys()].map((u) => app.nodes.get(u)).filter(Boolean).flatMap(free);
    const others = [...app.nodes.values()].filter((n) => !drag.origins.has(n.uid) && app.onBench(n)).flatMap(free);
    const pairs = [];
    for (const a of mine) {
      for (const b of others) {
        if (a.p.type === b.p.type || a.p.size !== b.p.size) continue;
        const apart = a.screen.distanceTo(b.screen);
        const under = a.p.type === 'socket' && b.world.y > a.world.y ? Math.hypot(a.world.x - b.world.x, a.world.z - b.world.z) * 1000 : Infinity;
        const score = Math.min(cursor.distanceTo(b.screen), apart, under);
        const shown = drag.joint?.target === b.n && drag.joint.targetPort === b.p && drag.joint.node === a.n;
        if (score < (shown ? KEEP : NEAR)) pairs.push({ a, b, score: score + apart * 0.01 - (shown ? 25 : 0) });
      }
    }
    pairs.sort((p, q) => p.score - q.score);
    let text = null;
    for (const { a, b } of pairs) {
      if (app.canConnect(a.n, a.p, b.n, b.p)) return { ok: true, node: a.n, port: a.p, target: b.n, targetPort: b.p };
      text ||= needsAdapter(a.n.kind, a.p, b.n.kind, b.p)
        ? 'Fit a receiving adapter between them first, so the flask hangs straight down'
        : 'A flask would hang at an angle on this joint';
    }
    return text ? { ok: false, text } : null;
  }

  drop(drag) {
    const { app } = this;
    if (drag.joint) app.game.notify(`${drag.joint.node.def.name} connected to ${drag.joint.target.def.name}.`, 'cyan', 'JOINT');
    app.updatePortHighlights();
    app._refreshPortHits();
    app.hooks.onChange?.();
  }

  /** Put everything back where it was when the drag began. */
  cancel(drag) {
    if (!drag.start) return;
    this.restore(drag.start);
    this.app._refitClamps();
    this.app.updatePortHighlights();
    this.app.hooks.onChange?.();
  }
}
