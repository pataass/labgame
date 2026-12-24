import { emptyVessel, analyzeContents, solutionColor } from '../sim/chemistry.js';
import { ITEMS } from '../data/catalog.js';
import { MM } from '../data/glassDims.js';
import { STAND } from '../scene/clamping.js';

const esc = (s) =>
  String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const f1 = (n) => Number(n || 0).toFixed(1);
const f2 = (n) => Number(n || 0).toFixed(2);
const f3 = (n) => Number(n || 0).toFixed(3);
const f0 = (n) => Number(n || 0).toFixed(0);

const PRODUCT_NAMES = {
  ethanol: 'Ethanol and water', cuso4: 'Copper(II) sulfate', hcl: 'Hydrochloric acid',
  naoh: 'Sodium hydroxide', nacl: 'Sodium chloride solution', water: 'Distilled water',
};

const shortTitle = (node) => node.def.name.split(',')[0];
const cm = (units) => Math.round(units / MM / 10);

/** The fourth reading of a vessel: what matters depends on what is in it. */
function strength(a) {
  if (a.productKey === 'ethanol') return ['Purity', f1(a.purity), '% v/v'];
  if (a.productKey === 'cuso4') return ['Concentration', f3(a.cuso4Conc), 'M'];
  if (a.productKey === 'hcl') return ['Concentration', f3(a.hclConc), 'M'];
  if (a.productKey === 'naoh') return ['Concentration', f3(a.naohConc), 'M'];
  return ['Salt', f1(a.salt * 1000), 'mmol'];
}

const reading = (label, ref, value, unit = '', cls = '') =>
  `<div class="reading ${cls}"><dt>${label}</dt><dd data-ref="${ref}">${value}${unit && `<small>${unit}</small>`}</dd></div>`;

/** A graduated tube filled to `volume`. */
function tubeHTML(capacity, volume, color) {
  const marks = [];
  for (let i = 1; i <= 25; i++) {
    const major = i % 5 === 0;
    marks.push(`<div class="tube-mark ${major ? '' : 'minor'}" style="bottom:${tubeLevel(i / 25)}%">${major ? `<span>${f0((capacity * i) / 25)}</span>` : ''}</div>`);
  }
  return `<div class="tube" aria-hidden="true"><div class="tube-glass"><i class="tube-liquid" data-ref="fill" style="height:${tubeLevel(volume / capacity)}%;background:${color}"></i></div>${marks.join('')}</div>`;
}
/** Height in the tube, in percent; the space above the top mark stays free. */
const tubeLevel = (part) => Math.min(1, Math.max(0, part)) * 92;

const headHTML = (node) => `<h2 class="sel-title">${esc(node.def.name)}</h2>
  <div class="sel-cs">${esc(node.def.nameCs)}${node.def.brand ? `, ${esc(node.def.brand)}` : ''}</div>`;

export class BenchPanel {
  constructor(ctx) {
    this.ctx = ctx;
    this.el = document.getElementById('bench-panel');
    this.hudStatus = document.getElementById('hud-status');
    this.hudDot = document.querySelector('#bench-hud .dot');
    this.refs = {};
    this.signature = '';
    this.guide = document.getElementById('lab-guide');
    this.guideOpen = false;
    this.guideKey = '';
    this._guideTimer = 999;
    this._compKey = '';
    this._bind();
    this.refresh(true);
  }

  _bind() {
    this.el.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-action]');
      if (!btn) return;
      const { game, apparatus, sim } = this.ctx;
      const action = btn.dataset.action;
      const sel = apparatus.getSelected();
      if (action === 'select') {
        apparatus.select(btn.dataset.uid);
      } else if (action === 'place') {
        apparatus.placeFromInventory(btn.dataset.item);
      } else if (action === 'empty' && sel?.contents) {
        const vol = emptyVessel(sel.contents);
        sel.analysis = analyzeContents(sel.contents);
        game.notify(`${vol.toFixed(0)} mL emptied to waste.`, 'amber', 'BENCH');
        apparatus.syncToState(true);
        game.commit();
      } else if (action === 'remove' && sel) {
        apparatus.removeNode(sel.uid);
      } else if (action === 'disconnect-all' && sel) {
        apparatus.disconnectNode(sel.uid);
      } else if (action === 'disconnect') {
        apparatus.disconnect(btn.dataset.conn);
      } else if (action === 'heater-toggle' && sel?.mantle) {
        sel.mantle.on = !sel.mantle.on;
        apparatus.syncToState(true);
        game.commit();
        if (sel.mantle.on) {
          const v = apparatus.vesselOnMantle(sel);
          if (v) game.notify(`Mantle ON at ${Math.round(sel.mantle.power * 100)}% power.`, 'amber', 'HEATING');
          else game.notify('The mantle is on. Place a flask in the nest.', 'amber', 'HEATING');
        }
      } else if (action === 'burette-fill' && sel) {
        sim.fillBurette(sel);
      } else if (action === 'titrate' && sel) {
        const vessel = this._vesselNearBurette(sel);
        if (!vessel) {
          game.notify('Place a beaker or flask within reach of the burette tip.', 'amber', 'TITRATION');
        } else {
          sim.titrate(sel, vessel, Number(btn.dataset.ml));
        }
      } else if (action === 'release' && sel) {
        apparatus.releaseClamp(sel.uid);
        apparatus.syncToState(true);
        game.commit();
        this.refresh(true);
      }
    });

    this.guide.addEventListener('click', () => {
      this.guideOpen = !this.guideOpen;
      this._renderGuide();
      this.guide.querySelector('button')?.focus();
    });

    // Items can also be dragged from the list straight into the lab.
    let from = null;
    this.el.addEventListener('pointerdown', (e) => {
      const btn = e.button === 0 && e.target.closest('[data-action="place"]');
      from = btn ? btn.dataset.item : null;
      if (btn) e.preventDefault(); // no text selection while dragging
    });
    window.addEventListener('pointerup', () => (from = null));
    window.addEventListener('pointermove', (e) => {
      if (!from || e.clientX >= this.el.getBoundingClientRect().left) return;
      const item = from;
      from = null;
      this.ctx.apparatus.startPlaceDrag(item, e);
    });

    this.el.addEventListener('input', (e) => {
      const el = e.target;
      if (el.dataset.ref === 'power') {
        const sel = this.ctx.apparatus.getSelected();
        if (!sel?.mantle) return;
        sel.mantle.power = Number(el.value) / 100;
        const lab = this.el.querySelector('[data-ref="power-label"]');
        if (lab) lab.textContent = `${Math.round(sel.mantle.power * 100)}%`;
      } else if (el.dataset.ref === 'clamp-height' || el.dataset.ref === 'clamp-swing') {
        const { apparatus } = this.ctx;
        const sel = apparatus.getSelected();
        if (!sel?.clamp) return;
        if (el.dataset.ref === 'clamp-swing') apparatus.swingClamp(sel.uid, (Number(el.value) * Math.PI) / 180);
        else apparatus.slideClamp(sel.uid, Number(el.value));
      }
    });

    this.el.addEventListener('change', (e) => {
      const el = e.target;
      if (['power', 'clamp-height', 'clamp-swing'].includes(el.dataset.ref)) {
        this.ctx.apparatus.syncToState(true);
        this.ctx.game.emit('change');
      }
    });
  }

  _vesselNearBurette(burette) {
    let best = null;
    let bestD = Infinity;
    for (const n of this.ctx.apparatus.nodes.values()) {
      if (n.kind !== 'vessel') continue;
      const d = Math.hypot(
        n.group.position.x - burette.group.position.x,
        n.group.position.z - burette.group.position.z
      );
      if (d < 0.78 && d < bestD) {
        best = n;
        bestD = d;
      }
    }
    return best;
  }

  _signature() {
    const { apparatus, game } = this.ctx;
    const sel = apparatus.getSelected();
    const nodes = [...apparatus.nodes.values()].map((n) => n.uid + (n.mantle?.on ? '1' : '0') + (n.clamp ? `${n.clamp.stand}${n.clamp.grip}` : '')).join(',');
    const conns = apparatus.connections.map((c) => c.id).join(',');
    const invAll = game.state.inventory.map((e) => e.itemId + ':' + e.qty).join(',');
    return [sel?.uid || '-', nodes, conns, invAll, apparatus.bench?.id || ''].join('|');
  }

  refresh(force = false) {
    const sig = this._signature();
    if (!force && sig === this.signature) return;
    this.signature = sig;
    this._compKey = '';
    this._render();
  }

  _render() {
    const { apparatus, game } = this.ctx;
    const sel = apparatus.getSelected();
    const nodes = [...apparatus.nodes.values()].filter((n) => apparatus.onBench(n));
    const stock = apparatus.bench ? [] : game.state.inventory.filter((e) => ['glassware', 'hardware'].includes(ITEMS[e.itemId]?.category) && e.qty > 0);
    const byKind = { vessel: '_vesselHTML', mantle: '_mantleHTML', burette: '_buretteHTML', clamp: '_clampHTML' };
    const html = [];

    html.push(`<section class="bench-part">${sel
      ? this[byKind[sel.kind] || '_partHTML'](sel)
      : `<h2 class="sel-title">Nothing selected</h2>
        <p class="sel-note">Click a piece to select it. Its free joints light up. Click a lit joint on another piece to connect the two${apparatus.bench ? ', or drag it there' : ''}.</p>`}</section>`);

    if (stock.length) {
      html.push(`<section class="bench-part"><h2>In stock</h2>
        <p class="sel-note" style="margin-top:2px">Drag a piece onto the bench, or click to place it.</p>
        <div class="list" style="margin-top:8px">${stock.map((e) => {
          const def = ITEMS[e.itemId];
          return `<button class="list-row" data-action="place" data-item="${esc(e.itemId)}"><span>${esc(def.name)}${def.brand ? `, ${esc(def.brand)}` : ''}</span><span class="aside">×${e.qty}</span></button>`;
        }).join('')}</div></section>`);
    }

    html.push(`<section class="bench-part"><h2>On the bench</h2>${nodes.length
      ? `<div class="list">${nodes.map((n) => `<button class="list-row" data-action="select" data-uid="${esc(n.uid)}" aria-pressed="${sel?.uid === n.uid}"><span>${esc(n.def.name)}${n.def.brand ? `, ${esc(n.def.brand)}` : ''}</span><span class="aside" data-status="${esc(n.uid)}">${esc(this._statusOf(n))}</span></button>`).join('')}</div>`
      : '<p class="sel-note">The bench is empty.</p>'}</section>`);

    const joints = apparatus.connections.filter((c) => nodes.some((n) => n.uid === c.a.uid));
    if (joints.length) {
      html.push(`<section class="bench-part"><h2>Joints</h2><div class="list">${joints.map((c) => {
        const A = apparatus.nodes.get(c.a.uid);
        const B = apparatus.nodes.get(c.b.uid);
        const size = A?.ports.find((p) => p.id === c.a.port)?.size || '';
        return `<div class="list-row"><span>${esc(A ? shortTitle(A) : '?')} to ${esc(B ? shortTitle(B) : '?')}<br/><span class="muted">${esc(size)}</span></span>
          <button class="btn small" data-action="disconnect" data-conn="${esc(c.id)}">Detach</button></div>`;
      }).join('')}</div></section>`);
    }

    this.el.innerHTML = html.join('');
    this._cacheRefs();
  }

  _statusOf(n) {
    if (n.kind === 'vessel') return n.analysis?.volume > 0.3 ? `${f0(n.analysis.volume)} mL, ${f0(n.analysis.temp)} °C` : 'empty';
    if (n.kind === 'mantle') return n.mantle?.on ? 'on' : 'off';
    if (n.kind === 'burette') return `${f1(n.burette?.volume)} mL`;
    if (n.kind === 'clamp') {
      const glass = this.ctx.apparatus.nodes.get(n.clamp.grip);
      return glass ? `holds ${shortTitle(glass).toLowerCase()}` : n.clamp.stand ? 'free' : 'loose';
    }
    return '';
  }

  _vesselHTML(node) {
    const a = node.analysis || analyzeContents(node.contents);
    const [label, value, unit] = strength(a);
    return `${headHTML(node)}
      <div class="vessel-view">
        ${tubeHTML(node.capacity, a.volume, solutionColor(node.contents, a.pH))}
        <dl class="readings">
          ${reading('Volume', 'volume', f1(a.volume), 'mL', 'lead')}
          ${reading('Temperature', 'temp', f1(a.temp), '°C')}
          ${reading('pH', 'ph', f2(a.pH))}
          <div class="reading"><dt data-ref="fourth-label">${label}</dt><dd data-ref="fourth">${value}<small>${unit}</small></dd></div>
        </dl>
      </div>
      <div data-ref="composition"></div>
      <p class="sel-note" data-ref="vessel-hint"></p>
      <div class="btn-row">
        <button class="btn" data-action="remove">Put away</button>
        <button class="btn danger" data-action="empty" data-ref="empty-btn">Empty to waste</button>
      </div>`;
  }

  _mantleHTML(node) {
    const v = this.ctx.apparatus.vesselOnMantle(node);
    const power = Math.round((node.mantle?.power ?? 0.7) * 100);
    return `${headHTML(node)}
      <dl class="readings pair">
        ${reading('Power', 'power-label', power, '%', 'lead')}
        <div class="reading"><dt>Flask in the nest</dt><dd class="name" data-ref="mantle-vessel">${v ? esc(shortTitle(v)) : 'none'}</dd></div>
      </dl>
      <input type="range" min="0" max="100" step="5" value="${power}" data-ref="power" aria-label="Heating power" />
      <p class="sel-note">Settles near <span data-ref="target">${f0(22 + 1.5 * power)}</span> °C. 75% boils water, and ethanol needs less. Never heat a stoppered flask.</p>
      <div class="btn-row">
        <button class="btn ${node.mantle?.on ? '' : 'primary'}" data-action="heater-toggle" data-ref="heater-btn">${node.mantle?.on ? 'Turn heater off' : 'Turn heater on'}</button>
        <button class="btn" data-action="remove">Put away</button>
      </div>`;
  }

  _buretteHTML(node) {
    const v = this._vesselNearBurette(node);
    const vol = node.burette?.volume || 0;
    const add = (ml) => `<button class="btn" data-action="titrate" data-ml="${ml}" data-ref="titrate-btn">Add ${f1(ml)} mL</button>`;
    return `${headHTML(node)}
      <div class="vessel-view">
        ${tubeHTML(50, vol, '#cfe9ff')}
        <dl class="readings">
          ${reading('1.0 M NaOH', 'burette-vol', f1(vol), 'mL', 'lead')}
          <div class="reading"><dt>Vessel in reach</dt><dd class="name" data-ref="burette-vessel">${v ? esc(shortTitle(v)) : 'none'}</dd></div>
        </dl>
      </div>
      <div class="btn-row">${add(0.5)}${add(1)}${add(2)}</div>
      <p class="sel-note">1.0 mL delivers 0.001 mol NaOH. Phenolphthalein in the vessel turns pink at the endpoint.</p>
      <div class="btn-row">
        <button class="btn primary" data-action="burette-fill" data-ref="fill-btn">Fill with 50 mL NaOH</button>
        <button class="btn" data-action="remove">Put away</button>
      </div>`;
  }

  _clampHTML(node) {
    const { apparatus } = this.ctx;
    const c = node.clamp;
    const glass = apparatus.nodes.get(c.grip);
    if (!c.stand) {
      return `${headHTML(node)}
        <p class="sel-note">Drag it onto the rod of a retort stand, or onto a flask neck, condenser or column next to one.</p>
        <div class="btn-row"><button class="btn" data-action="remove">Put away</button></div>`;
    }
    const swing = Math.round((c.yaw * 180) / Math.PI);
    return `${headHTML(node)}
      <dl class="readings pair">
        ${reading('Height on the rod', 'clamp-cm', cm(c.height), 'cm', 'lead')}
        <div class="reading"><dt>Holds</dt><dd class="name">${glass ? esc(shortTitle(glass)) : 'nothing'}</dd></div>
      </dl>
      <input type="range" min="${STAND.low}" max="${STAND.high}" step="0.01" value="${c.height}" data-ref="clamp-height" aria-label="Height on the rod" />
      ${glass ? '' : `<label class="field" style="margin-top:14px">Swing the arm<input type="range" min="-180" max="180" step="5" value="${swing}" data-ref="clamp-swing" /></label>`}
      <p class="sel-note">${glass ? 'The glassware moves up and down with the clamp.' : 'Drag the clamp onto a flask neck, condenser or column to hold it.'}</p>
      <div class="btn-row">
        ${glass ? '<button class="btn primary" data-action="release">Let go</button>' : ''}
        <button class="btn" data-action="remove">Put away</button>
      </div>`;
  }

  _partHTML(node) {
    return `${headHTML(node)}
      ${node.def.joints?.length ? `<div class="item-specs" style="margin-top:12px">${node.def.joints.map((j) => `<span class="spec joint">${esc(j.replace(' · ', ' '))}</span>`).join('')}</div>` : ''}
      <p class="sel-note">${esc(node.def.desc)}</p>
      <div class="btn-row">
        <button class="btn" data-action="remove">Put away</button>
        ${this.ctx.apparatus.connections.some((c) => c.a.uid === node.uid || c.b.uid === node.uid) ? '<button class="btn" data-action="disconnect-all">Detach all joints</button>' : ''}
      </div>`;
  }

  _cacheRefs() {
    const q = (name) => this.el.querySelector(`[data-ref="${name}"]`);
    this.refs = {
      temp: q('temp'), volume: q('volume'), ph: q('ph'), fourth: q('fourth'), fourthLabel: q('fourth-label'), fill: q('fill'),
      composition: q('composition'), vesselHint: q('vessel-hint'), emptyBtn: q('empty-btn'),
      powerLabel: q('power-label'), target: q('target'), heaterBtn: q('heater-btn'), mantleVessel: q('mantle-vessel'),
      buretteVol: q('burette-vol'), buretteVessel: q('burette-vessel'), fillBtn: q('fill-btn'),
      titrateBtns: [...this.el.querySelectorAll('[data-ref="titrate-btn"]')],
      clampCm: q('clamp-cm'), clampHeight: q('clamp-height'),
    };
  }

  update(dt) {
    const { apparatus, sim, game } = this.ctx;
    const sel = apparatus.getSelected();
    const r = this.refs;

    if (sel && sel.kind === 'vessel' && sel.contents && r.temp) {
      const a = (sel.analysis = analyzeContents(sel.contents));
      r.temp.innerHTML = `${f1(a.temp)}<small>°C</small>`;
      r.volume.innerHTML = `${f1(a.volume)}<small>mL</small>`;
      r.ph.textContent = f2(a.pH);
      const [label, value, unit] = strength(a);
      r.fourthLabel.textContent = label;
      r.fourth.innerHTML = `${value}<small>${unit}</small>`;
      r.fill.style.height = `${tubeLevel(a.volume / sel.capacity)}%`;
      r.fill.style.background = solutionColor(sel.contents, a.pH);
      r.emptyBtn.disabled = a.volume <= 0.01;

      const compKey = [
        Math.round(a.volume), Math.round(sel.contents.ethanol), Math.round((sel.contents.denaturant || 0) * 10), Math.round(sel.contents.water),
        Math.round(sel.contents.hcl * 1e5), Math.round(sel.contents.naoh * 1e5),
        Math.round(sel.contents.cuso4 * 1e5), Math.round(sel.contents.salt * 1e5),
        sel.contents.indicator ? 1 : 0,
      ].join(',');
      if (compKey !== this._compKey) {
        this._compKey = compKey;
        const c = sel.contents;
        const lines = [];
        lines.push(`<div class="analysis-line"><span>Contents</span><b>${PRODUCT_NAMES[a.productKey] || 'Empty'}</b></div>`);
        if (c.ethanol > 0.05) lines.push(`<div class="analysis-line"><span>Ethanol</span><b>${f1(c.ethanol)} mL</b></div>`);
        if (c.denaturant > 0.05) lines.push(`<div class="analysis-line"><span>Methanol (denaturant)</span><b>${f1(c.denaturant)} mL</b></div>`);
        if (c.water > 0.05) lines.push(`<div class="analysis-line"><span>Water</span><b>${f1(c.water)} mL</b></div>`);
        if (c.hcl > 1e-7) lines.push(`<div class="analysis-line"><span>HCl</span><b>${f2(c.hcl * 1000)} mmol</b></div>`);
        if (c.naoh > 1e-7) lines.push(`<div class="analysis-line"><span>NaOH</span><b>${f2(c.naoh * 1000)} mmol</b></div>`);
        if (c.cuso4 > 1e-7) lines.push(`<div class="analysis-line"><span>CuSO₄</span><b>${f2(c.cuso4 * 1000)} mmol</b></div>`);
        if (c.salt > 1e-7) lines.push(`<div class="analysis-line"><span>NaCl (formed)</span><b>${f2(c.salt * 1000)} mmol</b></div>`);
        if (c.indicator) lines.push(`<div class="analysis-line"><span>Phenolphthalein</span><b>${a.pH > 8.2 ? 'pink' : 'colourless'}</b></div>`);
        lines.push(`<div class="analysis-line"><span>Boiling point</span><b>${f1(a.boilingPoint)} °C</b></div>`);
        r.composition.innerHTML = lines.join('');
      }

      // contextual hint
      const mantle = sim.mantleUnder(sel);
      let hint = '';
      if (sel.boiling) hint = 'Boiling. The vapour goes to the receiver.';
      else if (mantle && mantle.mantle.on) hint = `Heating at ${Math.round(mantle.mantle.power * 100)}% power.`;
      else if (mantle) hint = 'On the mantle. Select the mantle to switch the heater on.';
      else hint = 'Drag it onto a heating mantle to heat it.';
      if (a.pressure > 0.05) hint = `Pressure ${f2(a.pressure)} bar. ${a.pressure > 0.5 ? 'The vessel is sealed. Remove the stopper or open a joint.' : hint}`;
      r.vesselHint.textContent = hint;
      r.vesselHint.classList.toggle('hot', a.pressure > 0.5 || sel.boiling);
    }

    if (sel && sel.kind === 'mantle') {
      const v = apparatus.vesselOnMantle(sel);
      const power = Math.round((sel.mantle?.power ?? 0.7) * 100);
      if (r.powerLabel) r.powerLabel.innerHTML = `${power}<small>%</small>`;
      if (r.target) r.target.textContent = f0(22 + 1.5 * power);
      if (r.heaterBtn) {
        r.heaterBtn.textContent = sel.mantle?.on ? 'Turn heater off' : 'Turn heater on';
        r.heaterBtn.classList.toggle('primary', !sel.mantle?.on);
      }
      if (r.mantleVessel) r.mantleVessel.textContent = v ? `${shortTitle(v)}, ${f1(v.contents.temp)} °C` : 'none';
    }

    if (sel && sel.kind === 'burette') {
      const v = this._vesselNearBurette(sel);
      const vol = sel.burette?.volume || 0;
      if (r.buretteVol) r.buretteVol.innerHTML = `${f1(vol)}<small>mL</small>`;
      if (r.buretteVessel) r.buretteVessel.textContent = v ? `${shortTitle(v)}, pH ${f2(v.analysis?.pH ?? 7)}` : 'none';
      if (r.fill) r.fill.style.height = `${tubeLevel(vol / 50)}%`;
      for (const b of r.titrateBtns) b.disabled = !v || vol <= 0;
      if (r.fillBtn) r.fillBtn.disabled = vol > 1 || game.inventoryQty('naoh1m') < 50;
    }

    if (sel?.clamp && r.clampCm) {
      r.clampCm.innerHTML = `${cm(sel.clamp.height)}<small>cm</small>`;
      if (document.activeElement !== r.clampHeight) r.clampHeight.value = sel.clamp.height;
    }

    this._guideTimer += dt;
    if (this._guideTimer > 0.4) {
      this._guideTimer = 0;
      this._renderGuide();
      for (const el of this.el.querySelectorAll('[data-status]')) {
        const node = apparatus.nodes.get(el.dataset.status);
        const text = node ? this._statusOf(node) : '';
        if (el.textContent !== text) el.textContent = text;
      }
    }

    // HUD
    if (this.hudStatus) {
      let text = 'Nothing is heating';
      let hot = true;
      const vessels = [...apparatus.nodes.values()].filter((n) => n.kind === 'vessel');
      const danger = vessels.find((n) => (n.contents?.pressure || 0) > 0.5);
      const boiling = vessels.find((n) => n.boiling);
      const heating = [...apparatus.nodes.values()].find((n) => n.kind === 'mantle' && n.mantle?.on);
      if (danger) text = `Overpressure, ${f2(danger.contents.pressure)} bar`;
      else if (boiling) text = `Boiling at ${f1(boiling.contents.temp)} °C`;
      else if (heating) text = `Heating at ${Math.round(heating.mantle.power * 100)}%`;
      else hot = false;
      this.hudStatus.textContent = text;
      this.hudDot?.classList.toggle('hot', hot);
    }
  }

  /** First-contract guide over the lab: the next step, and all of them when opened. */
  _renderGuide() {
    const steps = this.ctx.getTutorialSteps();
    const done = steps.filter((s) => s.done).length;
    const key = `${this.guideOpen}|${steps.map((s) => (s.done ? 1 : 0)).join('')}`;
    if (key === this.guideKey) return;
    this.guideKey = key;
    const next = steps.find((s) => !s.done);
    this.guide.innerHTML = !next ? '' : `<div class="guide-bar"><i style="width:${(done / steps.length) * 100}%"></i></div>
      <button class="guide-head" type="button" aria-expanded="${this.guideOpen}">
        <span class="guide-top"><span>First contract, ${done} of ${steps.length} done</span><span>${this.guideOpen ? 'Hide steps' : 'All steps'}</span></span>
        ${this.guideOpen ? '' : `<span class="guide-next">${esc(next.label)}</span>`}
      </button>
      ${this.guideOpen ? `<ol class="guide-steps">${steps.map((s) => `<li class="${s.done ? 'done' : ''}">${esc(s.label)}</li>`).join('')}</ol>` : ''}`;
  }
}
