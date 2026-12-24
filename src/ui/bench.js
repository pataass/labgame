import { emptyVessel, analyzeContents } from '../sim/chemistry.js';
import { ITEMS } from '../data/catalog.js';

const esc = (s) =>
  String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const f1 = (n) => Number(n || 0).toFixed(1);
const f2 = (n) => Number(n || 0).toFixed(2);
const f3 = (n) => Number(n || 0).toFixed(3);
const f0 = (n) => Number(n || 0).toFixed(0);

function productLabel(node) {
  const a = node.analysis || analyzeContents(node.contents);
  if (!a) return { name: 'Empty', detail: '' };
  if (a.productKey === 'ethanol') return { name: 'Ethanol / water', detail: `${f1(a.purity)}% v/v` };
  if (a.productKey === 'cuso4') return { name: 'Copper(II) sulfate', detail: `${f3(a.cuso4Conc)} M` };
  if (a.productKey === 'hcl') return { name: 'Hydrochloric acid', detail: `${f3(a.hclConc)} M` };
  if (a.productKey === 'naoh') return { name: 'Sodium hydroxide', detail: `${f3(a.naohConc)} M` };
  if (a.productKey === 'nacl') return { name: 'Sodium chloride (aq)', detail: 'pH ' + f2(a.pH) };
  if (a.productKey === 'water') return { name: 'Distilled water', detail: 'pH 7.00' };
  return { name: 'Empty', detail: '' };
}

function kindTag(node) {
  switch (node.kind) {
    case 'vessel': return node.def.role === 'receiver' ? 'RECEIVER' : 'VESSEL';
    case 'stillHead': return 'STILL HEAD';
    case 'condenser': return 'CONDENSER';
    case 'adapter': return 'ADAPTER';
    case 'column': return 'COLUMN';
    case 'mantle': return 'HEATER';
    case 'burette': return 'TITRANT';
    case 'stopper': return 'STOPPER';
    default: return node.kind.toUpperCase();
  }
}

export class BenchPanel {
  constructor(ctx) {
    this.ctx = ctx;
    this.el = document.getElementById('bench-panel');
    this.hudStatus = document.getElementById('hud-status');
    this.hudDot = document.querySelector('#bench-hud .dot');
    this.refs = {};
    this.signature = '';
    this.tutSignature = '';
    this._tutTimer = 0;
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
      } else if (action === 'tutorial-toggle') {
        game.state.tutorialDismissed = !game.state.tutorialDismissed;
        game.save();
        this.refresh(true);
      }
    });

    this.el.addEventListener('input', (e) => {
      const el = e.target;
      if (el.dataset.ref === 'power') {
        const sel = this.ctx.apparatus.getSelected();
        if (!sel?.mantle) return;
        sel.mantle.power = Number(el.value) / 100;
        const lab = this.el.querySelector('[data-ref="power-label"]');
        if (lab) lab.textContent = `${Math.round(sel.mantle.power * 100)}%`;
      }
    });

    this.el.addEventListener('change', (e) => {
      const el = e.target;
      if (el.dataset.ref === 'power') {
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
    const nodes = [...apparatus.nodes.values()].map((n) => n.uid + (n.mantle?.on ? '1' : '0')).join(',');
    const conns = apparatus.connections.map((c) => c.id).join(',');
    const invAll = game.state.inventory.map((e) => e.itemId + ':' + e.qty).join(',');
    return [sel?.uid || '-', nodes, conns, invAll, game.state.tutorialDismissed ? '1' : '0'].join('|');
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
    const html = [];

    // --- Apparatus list ---
    const nodes = [...apparatus.nodes.values()];
    html.push(`<div class="panel-block">
      <div class="panel-head"><span class="panel-title">APPARATUS ON BENCH</span><span class="mono tiny dim">${nodes.length} pcs</span></div>
      <div class="panel-body tight">
        ${nodes.length ? `<div class="col" style="gap:4px">${nodes.map((n) => {
          const active = sel && sel.uid === n.uid;
          const a = n.analysis;
          const status = n.kind === 'vessel' ? (a && a.volume > 0.3 ? `${f0(a.volume)} mL · ${f1(a.temp)}°C` : 'empty') : n.kind === 'mantle' ? (n.mantle?.on ? 'ON' : 'off') : n.kind === 'burette' ? `${f1(n.burette?.volume || 0)} mL` : '';
          return `<button class="btn small block" data-action="select" data-uid="${esc(n.uid)}" style="justify-content:space-between;${active ? 'border-color:var(--amber);background:var(--amber-soft);color:var(--amber)' : ''}">
            <span style="overflow:hidden;text-overflow:ellipsis">${esc(n.def.name)}${n.def.brand ? ` · ${esc(n.def.brand)}` : ''}</span><span class="tiny dim">${esc(status)}</span>
          </button>`;
        }).join('')}</div>` : `<div class="empty-note">The bench is empty.</div>`}
      </div>
    </div>`);

    // --- Quick place from inventory ---
    const placeable = game.state.inventory.filter((e) => {
      const def = ITEMS[e.itemId];
      return def && ['glassware', 'hardware'].includes(def.category) && e.qty > 0;
    });
    if (placeable.length) {
      html.push(`<div class="panel-block">
        <div class="panel-head"><span class="panel-title">PLACE FROM INVENTORY</span></div>
        <div class="panel-body tight"><div class="btn-row">${placeable.map((e) => {
          const def = ITEMS[e.itemId];
          return `<button class="btn small" data-action="place" data-item="${esc(e.itemId)}" title="${esc(def.nameCs)}">+ ${esc(def.name)}${def.brand ? ` · ${esc(def.brand)}` : ''} ×${e.qty}</button>`;
        }).join('')}</div></div>
      </div>`);
    }

    // --- Selection detail ---
    if (!sel) {
      html.push(`<div class="panel-block"><div class="panel-head"><span class="panel-title">SELECTION</span></div>
        <div class="panel-body"><div class="small muted" style="line-height:1.6">Click a piece of glassware to select it. Its free NS joints light up <span class="amber">amber</span>; compatible ports on other pieces light up <span class="cyan">cyan</span>. Click a cyan port to snap the joint.</div></div></div>`);
    } else if (sel.kind === 'vessel') {
      html.push(this._vesselHTML(sel));
    } else if (sel.kind === 'mantle') {
      html.push(this._mantleHTML(sel));
    } else if (sel.kind === 'burette') {
      html.push(this._buretteHTML(sel));
    } else {
      html.push(this._partHTML(sel));
    }

    // --- Connections ---
    if (apparatus.connections.length) {
      html.push(`<div class="panel-block">
        <div class="panel-head"><span class="panel-title">SNAPPED JOINTS</span><span class="mono tiny dim">${apparatus.connections.length}</span></div>
        <div class="panel-body tight"><div class="col" style="gap:5px">${apparatus.connections.map((c) => {
          const A = apparatus.nodes.get(c.a.uid);
          const B = apparatus.nodes.get(c.b.uid);
          const pa = A?.ports.find((p) => p.id === c.a.port);
          return `<div class="row" style="gap:6px">
            <span class="mono tiny muted" style="flex:1;line-height:1.35">${esc(A?.def.name || '?')} <span class="cyan">${esc(pa?.size || '')}</span> ↔ ${esc(B?.def.name || '?')}</span>
            <button class="btn tiny danger" data-action="disconnect" data-conn="${esc(c.id)}">UNSNAP</button>
          </div>`;
        }).join('')}</div></div>
      </div>`);
    }

    // --- Tutorial ---
    html.push(`<div class="tutorial" id="tutorial-block"></div>`);

    this.el.innerHTML = html.join('');
    this._cacheRefs();
    this._tutTimer = 999; // force tutorial render on next update
    this.tutSignature = '';
  }

  _vesselHTML(node) {
    const a = node.analysis || analyzeContents(node.contents);
    const p = productLabel(node);
    const fourthLabel = a.productKey === 'ethanol' ? 'PURITY' : ['hcl', 'cuso4', 'naoh'].includes(a.productKey) ? 'CONC.' : 'SALT';
    const fourthValue = a.productKey === 'ethanol' ? `${f1(a.purity)}<small>% v/v</small>` : a.productKey === 'cuso4' ? `${f3(a.cuso4Conc)}<small>M</small>` : a.productKey === 'hcl' ? `${f3(a.hclConc)}<small>M</small>` : a.productKey === 'naoh' ? `${f3(a.naohConc)}<small>M</small>` : `${f1(a.salt * 1000)}<small>mmol</small>`;
    return `<div class="panel-block">
      <div class="panel-head"><span class="panel-title">SELECTED VESSEL</span><span class="sel-tag ${node.def.role === 'receiver' ? '' : 'amber'}">${esc(kindTag(node))}</span></div>
      <div class="panel-body">
        <div class="sel-title">${esc(node.def.name)}</div>
        <div class="sel-cs">${esc(node.def.nameCs)}${node.def.brand ? ` · ${esc(node.def.brand)}` : ''}</div>
        <div class="row" style="margin-top:9px;gap:5px;flex-wrap:wrap">
          ${node.def.joints?.length ? node.def.joints.map((j) => `<span class="spec joint">${esc(j)}</span>`).join('') : '<span class="spec">open vessel</span>'}
          <span class="spec">cap. ${node.capacity} mL</span>
        </div>
        <div class="readout-grid" style="margin-top:11px">
          <div class="readout"><div class="rl">TEMPERATURE</div><div class="rv amber" data-ref="temp">${f1(a.temp)}<small>°C</small></div></div>
          <div class="readout"><div class="rl">VOLUME</div><div class="rv" data-ref="volume">${f1(a.volume)}<small>mL</small></div></div>
          <div class="readout"><div class="rl">pH</div><div class="rv cyan" data-ref="ph">${f2(a.pH)}</div></div>
          <div class="readout"><div class="rl">${fourthLabel}</div><div class="rv" data-ref="fourth">${fourthValue}</div></div>
        </div>
        <div class="meter"><i data-ref="fill" style="width:${Math.min(100, (a.volume / node.capacity) * 100)}%"></i></div>
        <div class="row" style="justify-content:space-between;margin-top:6px">
          <span class="mono tiny dim" data-ref="product">${esc(p.name)} ${p.detail ? '· ' + esc(p.detail) : ''}</span>
          <span class="mono tiny" data-ref="pressure" style="color:var(--red)"></span>
        </div>
        <div style="margin-top:10px" data-ref="composition"></div>
        <div class="btn-row" style="margin-top:11px">
          <button class="btn small danger" data-action="empty" data-ref="empty-btn">EMPTY TO WASTE</button>
          <button class="btn small" data-action="remove">REMOVE TO INVENTORY</button>
        </div>
        <div class="mono tiny dim" style="margin-top:9px;line-height:1.5" data-ref="vessel-hint"></div>
      </div>
    </div>`;
  }

  _mantleHTML(node) {
    const v = this.ctx.apparatus.vesselOnMantle(node);
    const power = Math.round((node.mantle?.power ?? 0.7) * 100);
    return `<div class="panel-block">
      <div class="panel-head"><span class="panel-title">HEATING MANTLE</span><span class="sel-tag ${node.mantle?.on ? 'amber' : ''}" data-ref="heater-state">${node.mantle?.on ? 'ON' : 'OFF'}</span></div>
      <div class="panel-body">
        <div class="sel-title">${esc(node.def.name)}</div>
        <div class="sel-cs">${esc(node.def.nameCs)}${node.def.brand ? ` · ${esc(node.def.brand)}` : ''}</div>
        <div class="readout-grid" style="margin-top:11px">
          <div class="readout"><div class="rl">POWER</div><div class="rv amber" data-ref="power-label">${power}<small>%</small></div></div>
          <div class="readout"><div class="rl">VESSEL IN NEST</div><div class="rv" style="font-size:12px;line-height:1.35" data-ref="mantle-vessel">${v ? esc(v.def.name.split(',')[0]) : '—'}</div></div>
        </div>
        <div style="margin-top:12px">
          <label class="field">POWER DIAL <span class="dim">(target ≈ ${Math.round(22 + 150 * (node.mantle?.power ?? 0.7))} °C)</span></label>
          <input type="range" min="0" max="100" step="5" value="${power}" data-ref="power" style="margin-top:8px" />
        </div>
        <div class="btn-row" style="margin-top:12px">
          <button class="btn ${node.mantle?.on ? 'danger' : 'primary'} small" data-action="heater-toggle" data-ref="heater-btn">${node.mantle?.on ? 'HEATER OFF' : 'HEATER ON'}</button>
          <button class="btn small" data-action="remove">REMOVE</button>
        </div>
        <div class="mono tiny dim" style="margin-top:10px;line-height:1.55">Heats whatever flask sits in the nest. 75% boils water; lower power is safer for ethanol. Never heat a stoppered flask.</div>
      </div>
    </div>`;
  }

  _buretteHTML(node) {
    const v = this._vesselNearBurette(node);
    const vol = node.burette?.volume || 0;
    return `<div class="panel-block">
      <div class="panel-head"><span class="panel-title">BURETTE · TITRATION</span><span class="sel-tag">0.1 mL</span></div>
      <div class="panel-body">
        <div class="sel-title">${esc(node.def.name)}</div>
        <div class="sel-cs">${esc(node.def.nameCs)}${node.def.brand ? ` · ${esc(node.def.brand)}` : ''}</div>
        <div class="readout-grid" style="margin-top:11px">
          <div class="readout"><div class="rl">TITRANT (1.0 M NaOH)</div><div class="rv cyan" data-ref="burette-vol">${f1(vol)}<small>mL</small></div></div>
          <div class="readout"><div class="rl">VESSEL IN REACH</div><div class="rv" style="font-size:12px;line-height:1.35" data-ref="burette-vessel">${v ? esc(v.def.name.split(',')[0]) : '—'}</div></div>
        </div>
        <div class="btn-row" style="margin-top:11px">
          <button class="btn cyan small" data-action="titrate" data-ml="0.5" data-ref="titrate-btn">+0.5 mL</button>
          <button class="btn cyan small" data-action="titrate" data-ml="1" data-ref="titrate-btn">+1.0 mL</button>
          <button class="btn cyan small" data-action="titrate" data-ml="2" data-ref="titrate-btn">+2.0 mL</button>
        </div>
        <div class="btn-row" style="margin-top:8px">
          <button class="btn small" data-action="burette-fill" data-ref="fill-btn">FILL FROM NaOH STOCK (50 mL)</button>
          <button class="btn small" data-action="remove">REMOVE</button>
        </div>
        <div class="mono tiny dim" style="margin-top:10px;line-height:1.55">Each 1.0 mL delivers 0.001 mol NaOH. Stand the burette next to a beaker or flask to titrate into it. With phenolphthalein in the vessel, the endpoint turns pink.</div>
      </div>
    </div>`;
  }

  _partHTML(node) {
    const joints = node.def.joints?.length ? node.def.joints.map((j) => `<span class="spec joint">${esc(j)}</span>`).join('') : '<span class="spec">no joints</span>';
    return `<div class="panel-block">
      <div class="panel-head"><span class="panel-title">SELECTED PART</span><span class="sel-tag">${esc(kindTag(node))}</span></div>
      <div class="panel-body">
        <div class="sel-title">${esc(node.def.name)}</div>
        <div class="sel-cs">${esc(node.def.nameCs)}${node.def.brand ? ` · ${esc(node.def.brand)}` : ''}</div>
        <div class="row" style="margin-top:9px;gap:5px;flex-wrap:wrap">${joints}</div>
        <div class="small muted" style="margin-top:10px;line-height:1.55">${esc(node.def.desc)}</div>
        <div class="btn-row" style="margin-top:12px">
          <button class="btn small danger" data-action="remove">REMOVE TO INVENTORY</button>
          ${node.ports.length ? '<button class="btn small" data-action="disconnect-all">UNSNAP ALL JOINTS</button>' : ''}
        </div>
      </div>
    </div>`;
  }

  _cacheRefs() {
    const q = (name) => this.el.querySelector(`[data-ref="${name}"]`);
    this.refs = {
      temp: q('temp'), volume: q('volume'), ph: q('ph'), fourth: q('fourth'), fill: q('fill'),
      product: q('product'), pressure: q('pressure'), composition: q('composition'), vesselHint: q('vessel-hint'),
      emptyBtn: q('empty-btn'), powerLabel: q('power-label'), power: q('power'), heaterState: q('heater-state'),
      heaterBtn: q('heater-btn'), mantleVessel: q('mantle-vessel'), buretteVol: q('burette-vol'),
      buretteVessel: q('burette-vessel'), titrateBtns: [...this.el.querySelectorAll('[data-ref="titrate-btn"]')],
      fillBtn: q('fill-btn'), tutorial: document.getElementById('tutorial-block'),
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
      r.ph.className = 'rv ' + (a.pH < 4 ? 'red' : a.pH > 10 ? 'amber' : 'cyan');
      if (a.productKey === 'ethanol') r.fourth.innerHTML = `${f1(a.purity)}<small>% v/v</small>`;
      else if (a.productKey === 'cuso4') r.fourth.innerHTML = `${f3(a.cuso4Conc)}<small>M</small>`;
      else if (a.productKey === 'hcl') r.fourth.innerHTML = `${f3(a.hclConc)}<small>M</small>`;
      else if (a.productKey === 'naoh') r.fourth.innerHTML = `${f3(a.naohConc)}<small>M</small>`;
      else r.fourth.innerHTML = `${f1(a.salt * 1000)}<small>mmol</small>`;
      r.fill.style.width = `${Math.min(100, (a.volume / sel.capacity) * 100)}%`;
      const p = productLabel(sel);
      r.product.textContent = `${p.name}${p.detail ? ' · ' + p.detail : ''}`;
      r.pressure.textContent = a.pressure > 0.05 ? `⚠ ${f2(a.pressure)} bar` : '';
      r.pressure.style.color = a.pressure > 0.5 ? 'var(--red)' : 'var(--amber)';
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
      if (a.pressure > 0.5) hint = 'Sealed vessel, pressure rising. Remove the stopper or open a port.';
      r.vesselHint.textContent = hint;
      r.vesselHint.style.color = a.pressure > 0.5 || sel.boiling ? 'var(--amber)' : '';
    }

    if (sel && sel.kind === 'mantle') {
      const v = apparatus.vesselOnMantle(sel);
      const power = Math.round((sel.mantle?.power ?? 0.7) * 100);
      if (r.powerLabel) r.powerLabel.innerHTML = `${power}<small>%</small>`;
      if (r.heaterState) {
        r.heaterState.textContent = sel.mantle?.on ? 'ON' : 'OFF';
        r.heaterState.className = 'sel-tag ' + (sel.mantle?.on ? 'amber' : '');
      }
      if (r.heaterBtn) {
        r.heaterBtn.textContent = sel.mantle?.on ? 'HEATER OFF' : 'HEATER ON';
        r.heaterBtn.className = 'btn small ' + (sel.mantle?.on ? 'danger' : 'primary');
      }
      if (r.mantleVessel) r.mantleVessel.textContent = v ? `${v.def.name.split(',')[0]} · ${f1(v.contents.temp)} °C` : '—';
    }

    if (sel && sel.kind === 'burette') {
      const v = this._vesselNearBurette(sel);
      const vol = sel.burette?.volume || 0;
      if (r.buretteVol) r.buretteVol.innerHTML = `${f1(vol)}<small>mL</small>`;
      if (r.buretteVessel) r.buretteVessel.textContent = v ? `${v.def.name.split(',')[0]} · pH ${f2(v.analysis?.pH ?? 7)}` : '—';
      for (const b of r.titrateBtns) b.disabled = !v || vol <= 0;
      if (r.fillBtn) r.fillBtn.disabled = vol > 1 || game.inventoryQty('naoh1m') < 50;
    }

    // tutorial (re-render twice a second or when state changes)
    this._tutTimer += dt;
    if (this._tutTimer > 0.4 && r.tutorial) {
      this._tutTimer = 0;
      const steps = this.ctx.getTutorialSteps();
      const sig = steps.map((s) => (s.done ? '1' : '0') + s.label).join('|') + (game.state.tutorialDismissed ? 'D' : '');
      if (sig !== this.tutSignature) {
        this.tutSignature = sig;
        this._renderTutorial(steps);
      }
    }

    // HUD
    if (this.hudStatus) {
      let text = 'BENCH IDLE';
      let cls = 'dot';
      const vessels = [...apparatus.nodes.values()].filter((n) => n.kind === 'vessel');
      const danger = vessels.find((n) => (n.contents?.pressure || 0) > 0.5);
      const boiling = vessels.find((n) => n.boiling);
      const heating = [...apparatus.nodes.values()].find((n) => n.kind === 'mantle' && n.mantle?.on);
      if (danger) {
        text = `OVERPRESSURE · ${f2(danger.contents.pressure)} bar`;
        cls = 'dot amber';
      } else if (boiling) {
        text = `DISTILLING · ${f1(boiling.contents.temp)} °C`;
        cls = 'dot amber';
      } else if (heating) {
        text = `HEATING · ${Math.round(heating.mantle.power * 100)}%`;
        cls = 'dot amber';
      } else {
        text = 'BENCH IDLE';
        cls = 'dot cyan';
      }
      this.hudStatus.textContent = text;
      if (this.hudDot) this.hudDot.className = cls;
    }
  }

  _renderTutorial(steps) {
    const block = this.refs.tutorial;
    if (!block) return;
    const done = steps.filter((s) => s.done).length;
    const collapsed = this.ctx.game.state.tutorialDismissed;
    const pct = steps.length ? Math.round((done / steps.length) * 100) : 0;
    block.innerHTML = `
      <div class="tut-head" data-action="tutorial-toggle">
        <span class="panel-title">LAB NOTEBOOK · CONTRACT #1</span>
        <span class="mono tiny ${done === steps.length ? 'green' : 'amber'}">${done}/${steps.length} ${collapsed ? '▸' : '▾'}</span>
      </div>
      <div class="progress-line"><i style="width:${pct}%"></i></div>
      ${collapsed ? '' : `<div class="tut-list" style="padding-top:9px">${steps.map((s, i) => `
        <div class="tut-step ${s.done ? 'done' : ''}"><span class="ts ${s.done ? 'done' : ''}">${s.done ? '✓' : String(i + 1).padStart(2, '0')}</span><span>${esc(s.label)}</span></div>
      `).join('')}</div>`}
    `;
  }
}
