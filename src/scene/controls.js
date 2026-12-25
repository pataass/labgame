/**
 * Knobs, switches and keys that are worked on the machine itself.
 *
 * A control is an invisible box around a moving part, with
 *   label()      what using it does, for the prompt
 *   press()      a click, or E while walking (optional)
 *   turn(steps)  the wheel, or dragging it with the mouse (optional)
 *   part         the piece that dips when pressed (optional)
 * Apparatus nodes keep theirs in node.controls, the stations in stations.controls.
 */
import * as THREE from 'three';

const HIT = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false, colorWrite: false });
const STEP_PX = 9; // mouse travel for one step of a knob
const DIP = 0.005;

export function makeControl(parent, { pos = [0, 0, 0], size, ...control }) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(...size), HIT);
  mesh.position.fromArray(pos);
  mesh.userData.control = control;
  control.mesh = mesh;
  control.dip = 0;
  if (control.part) control.rest = control.part.position.z;
  parent.add(mesh);
  return control;
}

export class Controls {
  constructor(lab, game, apparatus) {
    this.lab = lab;
    this.game = game;
    this.apparatus = apparatus;
    this.raycaster = new THREE.Raycaster();
    this.walking = null; // the control under the crosshair, set by the first-person controller
    this.held = null; // { control, x, y, used, moved } while the mouse button is down on one
    this.pressed = new Set(); // keys on their way back up
    this.wheel = 0;
    this.turned = null; // { control, x, y, t } of the last turn of the wheel
    this.tip = document.createElement('div');
    this.tip.className = 'control-tip';
    this.tip.hidden = true;
    document.body.append(this.tip);

    this.dom = lab.renderer.domElement;
    this._move = (e) => this._pointerMove(e);
    this._up = () => this._pointerUp();
    this._wheel = (e) => this._onWheel(e);
    this._leave = () => { if (!this.held) this._showTip(null); };
    window.addEventListener('pointermove', this._move);
    window.addEventListener('pointerup', this._up);
    window.addEventListener('pointercancel', this._up);
    this.dom.addEventListener('pointerleave', this._leave);
    // first in line, so that the wheel turns a knob instead of zooming the view
    this.dom.addEventListener('wheel', this._wheel, { capture: true, passive: false });
  }

  get all() {
    return [...[...this.apparatus.nodes.values()].flatMap((n) => n.controls), ...(this.lab.stations?.controls || [])];
  }

  /** The control a ray reaches first, unless something solid is in front of it. */
  pick(raycaster, maxDistance = Infinity) {
    const hit = raycaster.intersectObjects(this.all.map((c) => c.mesh), false)[0];
    if (!hit || hit.distance > maxDistance) return null;
    const roots = [this.apparatus.root, this.lab.stations?.root].filter(Boolean);
    for (const { object, distance } of raycaster.intersectObjects(roots, true)) {
      if (distance > hit.distance - 0.01) break;
      if (!object.isMesh || !object.visible || object.material.transparent) continue; // glass, outlines and hit boxes
      return null;
    }
    return hit.object.userData.control;
  }

  _pickAt(e) {
    this.raycaster.setFromCamera(this.lab.ndcFromEvent(e), this.lab.camera);
    return this.pick(this.raycaster);
  }

  press(control) {
    if (!control?.press) return;
    if (control.part) {
      control.dip = 1;
      this.pressed.add(control);
    }
    control.press();
  }

  /** Mouse button on the lab with a free cursor. True if a control took it. */
  pointerDown(e) {
    const control = this._pickAt(e);
    if (!control) return false;
    e.preventDefault();
    this.held = { control, x: e.clientX, y: e.clientY, used: 0, moved: false };
    this.lab.controls.enabled = false; // the view stays still
    return true;
  }

  _pointerMove(e) {
    if (this.lab.fp?.isLocked || !this.game.playing) return this._showTip(null);
    if (this.held) {
      const { control, x, y } = this.held;
      const travel = e.clientX - x + (y - e.clientY); // right or up turns it up
      if (Math.hypot(e.clientX - x, e.clientY - y) > 4) this.held.moved = true;
      const steps = Math.trunc(travel / STEP_PX) - this.held.used;
      if (control.turn && steps) {
        this.held.used += steps;
        control.turn(steps);
      }
      this._showTip(control, e);
      return undefined;
    }
    const idle = e.target === this.dom && e.buttons === 0 && !this.lab.fp?.hold;
    return this._showTip(idle ? this._pickAt(e) : null, e);
  }

  _pointerUp() {
    const { held } = this;
    if (!held) return;
    this.held = null;
    this.lab.controls.enabled = !this.lab.fp?.isLocked;
    if (!held.moved || !held.control.turn) this.press(held.control);
    this.apparatus.syncToState(true);
  }

  _onWheel(e) {
    if (!this.game.playing) return;
    // the knob of a jack moves away from a cursor that stays put, so keep turning the same one
    const same = this.turned && this.turned.x === e.clientX && this.turned.y === e.clientY && performance.now() - this.turned.t < 600;
    const control = this.lab.fp?.isLocked ? this.walking : this.held?.control || (same ? this.turned.control : this._pickAt(e));
    if (!control?.turn) return;
    e.preventDefault();
    e.stopImmediatePropagation();
    this.turned = { control, x: e.clientX, y: e.clientY, t: performance.now() };
    // one notch of a mouse wheel is a step; a touchpad sends many small moves that add up to one
    this.wheel += e.deltaMode ? -Math.sign(e.deltaY) * 100 : -e.deltaY;
    const steps = Math.abs(e.deltaY) >= 100 || e.deltaMode ? Math.sign(this.wheel) : Math.trunc(this.wheel / 40);
    if (!steps) return;
    this.wheel = 0;
    control.turn(steps);
    if (!this.lab.fp?.isLocked) this._showTip(control, e);
  }

  /** Prompt while walking. */
  prompt(control) {
    const keys = [control.press && 'E', control.turn && 'Scroll'].filter(Boolean).join(' / ');
    return { key: keys, text: control.label() };
  }

  _showTip(control, e) {
    this.tip.hidden = !control;
    if (this.cursor !== !!control) {
      this.cursor = !!control;
      if (!this.apparatus._drag) this.dom.style.cursor = control ? 'pointer' : '';
    }
    if (!control) return;
    this.tip.textContent = control.label() + (control.turn ? '. Drag or scroll to turn' : '');
    this.tip.style.left = `${e.clientX + 14}px`;
    this.tip.style.top = `${e.clientY + 18}px`;
  }

  update(dt) {
    for (const c of this.pressed) {
      c.dip = Math.max(0, c.dip - dt * 5);
      c.part.position.z = c.rest - DIP * Math.min(1, c.dip * 1.6);
      if (!c.dip) this.pressed.delete(c);
    }
  }
}
