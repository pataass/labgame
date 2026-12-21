import { GHS, PRODUCTS } from '../data/catalog.js';
import { CONTRACTS, CONTRACT_ORDER } from '../data/contracts.js';
import { analyzeContents } from '../sim/chemistry.js';

const esc = (s) =>
  String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const f1 = (n) => Number(n || 0).toFixed(1);
const f2 = (n) => Number(n || 0).toFixed(2);
const f3 = (n) => Number(n || 0).toFixed(3);

function valueSpecFor(analysis) {
  switch (analysis?.productKey) {
    case 'ethanol':
      return { field: 'Purity (% v/v)', unit: '% v/v', measured: analysis.purity, decimals: 1 };
    case 'hcl':
      return { field: 'Concentration (M)', unit: 'M', measured: analysis.hclConc, decimals: 3 };
    case 'cuso4':
      return { field: 'Concentration (M)', unit: 'M', measured: analysis.cuso4Conc, decimals: 3 };
    case 'naoh':
      return { field: 'Concentration (M)', unit: 'M', measured: analysis.naohConc, decimals: 3 };
    case 'nacl':
      return { field: 'pH', unit: 'pH', measured: analysis.pH, decimals: 2 };
    default:
      return { field: 'pH', unit: 'pH', measured: analysis?.pH ?? 7, decimals: 2 };
  }
}

function diamondHTML(code) {
  const g = GHS[code];
  if (!g) return '';
  return `<span class="ghs-diamond"><span>${g.icon}</span></span>`;
}

function dateLabel() {
  return new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }).toUpperCase();
}

export function createLabelerUI(game, ctx) {
  const root = document.getElementById('view-labeler');

  const state = {
    bottleUid: null,
    name: '',
    formula: '',
    value: '',
    batchId: '',
    hazards: new Set(),
    loadedKey: null,
  };

  function filledBottles() {
    return game.state.bottles.filter((b) => b.contents && b.contents.volume > 0.01);
  }

  function currentBottle() {
    return game.getBottle(state.bottleUid);
  }

  function nextBatchId() {
    const d = new Date();
    const code = `${String(d.getFullYear()).slice(-2)}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`;
    const existing = new Set(game.state.bottles.map((b) => b.label?.batchId).filter(Boolean));
    let n = existing.size + 1;
    let id = `CW-${code}-${String(n).padStart(2, '0')}`;
    while (existing.has(id)) {
      n += 1;
      id = `CW-${code}-${String(n).padStart(2, '0')}`;
    }
    return id;
  }

  function loadForm(bottle) {
    if (bottle.label) {
      state.name = bottle.label.name;
      state.formula = bottle.label.formula;
      state.value = String(bottle.label.value);
      state.batchId = bottle.label.batchId;
      state.hazards = new Set(bottle.label.hazards || []);
    } else {
      state.name = '';
      state.formula = '';
      state.value = '';
      state.batchId = nextBatchId();
      state.hazards = new Set();
    }
  }

  function ensureBottle() {
    const list = filledBottles();
    if (!list.length) {
      state.bottleUid = null;
      state.loadedKey = null;
      return null;
    }
    let bottle = list.find((b) => b.uid === state.bottleUid);
    if (!bottle) {
      bottle = list[0];
      state.bottleUid = bottle.uid;
      state.loadedKey = null;
    }
    const key = bottle.uid + '|' + (bottle.label ? JSON.stringify(bottle.label) : 'empty');
    if (key !== state.loadedKey) {
      state.loadedKey = key;
      loadForm(bottle);
    }
    return bottle;
  }

  function previewHTML(analysis, spec) {
    const name = state.name.trim() || 'Chemical name';
    const formula = state.formula.trim() || 'Formula';
    const value = state.value !== '' ? state.value : '—';
    const batch = state.batchId.trim() || '—';
    const codes = [...state.hazards].sort();
    const product = analysis.product || null;
    const statement = codes.length
      ? product?.hazardStatement || 'Hazard pictograms as selected. Read the safety data sheet before use.'
      : 'No GHS hazard pictograms required.';
    const hazHtml = codes.length
      ? codes.map((c) => `<div class="lab-hazard">${diamondHTML(c)}<small>${esc(GHS[c].name)}</small></div>`).join('')
      : '<span class="lab-none">No GHS hazard pictograms.</span>';
    return `<div class="ghs-label">
      <div class="lab-top">
        <div><div class="lab-brand">CHEMWORKS LABS</div><div style="font-family:var(--mono);font-size:7px;color:#64748b;letter-spacing:.08em;margin-top:2px">CERTIFIED REAGENT · GHS / CLP</div></div>
        <div class="lab-batch">BATCH ${esc(batch)}<br/>${esc(dateLabel())}</div>
      </div>
      <div>
        <div class="lab-name">${esc(name)}</div>
        <div class="lab-formula">${esc(formula)}</div>
      </div>
      <div class="lab-grid">
        <div><div class="k">${esc(spec.field.toUpperCase())}</div><div class="v">${esc(value)} ${esc(spec.unit === 'pH' ? '' : spec.unit)}</div></div>
        <div><div class="k">NET VOLUME</div><div class="v">${f1(analysis.volume)} mL</div></div>
        <div><div class="k">BATCH ID</div><div class="v">${esc(batch)}</div></div>
        <div><div class="k">BATCH DATE</div><div class="v">${esc(dateLabel())}</div></div>
      </div>
      <div class="lab-hazards">${hazHtml}</div>
      <div class="lab-warn">${esc(statement)}</div>
      <div class="lab-foot"><span>CHEMWORKS CONTRACT LABORATORY</span><span>KEEP OUT OF REACH OF CHILDREN</span></div>
    </div>`;
  }

  function updatePreview() {
    const bottle = currentBottle();
    if (!bottle || !bottle.contents) return;
    const analysis = analyzeContents(bottle.contents);
    const spec = valueSpecFor(analysis);
    const wrap = root.querySelector('#label-preview');
    if (wrap) wrap.innerHTML = previewHTML(analysis, spec);
  }

  function applyLabel() {
    const bottle = currentBottle();
    if (!bottle || !bottle.contents) {
      game.notify('Select a filled bottle first.', 'amber', 'LABEL PRINTER');
      return;
    }
    const analysis = analyzeContents(bottle.contents);
    const spec = valueSpecFor(analysis);
    const problems = [];
    if (!state.name.trim()) problems.push('chemical name');
    if (!state.formula.trim()) problems.push('formula');
    const num = Number(String(state.value).replace(',', '.'));
    if (!Number.isFinite(num) || String(state.value).trim() === '') problems.push(spec.field.toLowerCase());
    if (!state.batchId.trim()) problems.push('batch ID');
    if (problems.length) {
      game.notify(`Label incomplete — fill in: ${problems.join(', ')}.`, 'amber', 'LABEL PRINTER');
      return;
    }
    bottle.label = {
      name: state.name.trim(),
      formula: state.formula.trim(),
      value: num,
      valueUnit: spec.unit,
      valueLabel: spec.field,
      hazards: [...state.hazards].sort(),
      batchId: state.batchId.trim(),
      date: dateLabel(),
      appliedAt: game.state.clock,
    };
    game.notify(`GHS label applied to bottle (${bottle.label.batchId}).`, 'green', 'LABEL PRINTER');
    game.commit();
  }

  root.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-label-action]');
    if (!btn) return;
    const action = btn.dataset.labelAction;
    if (action === 'hazard') {
      const code = btn.dataset.code;
      if (state.hazards.has(code)) state.hazards.delete(code);
      else state.hazards.add(code);
      btn.classList.toggle('on', state.hazards.has(code));
      updatePreview();
    } else if (action === 'use-measured') {
      const bottle = currentBottle();
      if (!bottle) return;
      const analysis = analyzeContents(bottle.contents);
      const spec = valueSpecFor(analysis);
      state.value = spec.measured.toFixed(spec.decimals);
      const input = root.querySelector('[data-field="value"]');
      if (input) input.value = state.value;
      updatePreview();
    } else if (action === 'apply') {
      applyLabel();
    } else if (action === 'remove-label') {
      const bottle = currentBottle();
      if (bottle?.label) {
        bottle.label = null;
        game.notify('Label removed from bottle.', 'amber', 'LABEL PRINTER');
        game.commit();
      }
    } else if (action === 'go-bench') {
      ctx.switchTab('bench');
    } else if (action === 'go-inventory') {
      ctx.switchTab('inventory');
    }
  });

  root.addEventListener('input', (e) => {
    const el = e.target;
    const field = el.dataset?.field;
    if (field) {
      state[field] = el.value;
      updatePreview();
    }
  });

  root.addEventListener('change', (e) => {
    const sel = e.target.closest('[data-label-select]');
    if (sel) {
      state.bottleUid = sel.value;
      state.loadedKey = null;
      render();
    }
  });

  function render() {
    const bottle = ensureBottle();
    if (!bottle) {
      root.innerHTML = `<div class="scroll-view">
        <div class="page-head"><div><h1 class="page-title">GHS LABEL <em>PRINTER</em></h1><div class="page-sub">Compose the label, verify it, then apply it.</div></div></div>
        <div class="panel-block" style="max-width:620px"><div class="panel-body" style="padding:28px;text-align:center">
          <div class="mono amber" style="font-size:13px;letter-spacing:.1em;margin-bottom:8px">NO FILLED BOTTLES</div>
          <div class="small muted" style="line-height:1.7">Fill a shipping bottle from a vessel on the bench, then come back here to print its GHS label.<br/>1. Select a vessel with product on the 3D Bench.<br/>2. Fill an amber bottle in Inventory.<br/>3. Compose and apply the label.</div>
          <div class="btn-row" style="justify-content:center;margin-top:16px"><button class="btn cyan" data-label-action="go-bench">OPEN 3D BENCH</button><button class="btn" data-label-action="go-inventory">OPEN INVENTORY</button></div>
        </div></div>
      </div>`;
      return;
    }

    const list = filledBottles();
    const analysis = analyzeContents(bottle.contents);
    const spec = valueSpecFor(analysis);
    const product = analysis.product;
    const matchingOrders = CONTRACT_ORDER.map((id) => CONTRACTS[id]).filter(
      (c) => c.product.key === analysis.productKey && game.state.contracts.active.some((a) => a.id === c.id)
    );

    root.innerHTML = `<div class="scroll-view">
      <div class="page-head">
        <div>
          <h1 class="page-title">GHS LABEL <em>PRINTER</em></h1>
          <div class="page-sub">Compose the label, verify it against the contents, then apply it.</div>
        </div>
        <div class="mono tiny dim">Shipping validates name, formula, value, hazards and batch ID.</div>
      </div>

      <div class="label-layout">
        <!-- LEFT: FORM -->
        <div class="col" style="gap:12px">
          <div class="panel-block">
            <div class="panel-head"><span class="panel-title">BOTTLE</span><span class="mono tiny cyan">${list.length} FILLED</span></div>
            <div class="panel-body">
              <select data-label-select aria-label="Choose bottle">
                ${list.map((b) => {
                  const a = analyzeContents(b.contents);
                  return `<option value="${esc(b.uid)}" ${b.uid === bottle.uid ? 'selected' : ''}>${esc(a.product?.name || 'Solution')} · ${f1(a.volume)} mL · ${b.label ? 'labelled ' + esc(b.label.batchId) : 'unlabelled'}</option>`;
                }).join('')}
              </select>
              <div class="readout-grid" style="margin-top:11px">
                <div class="readout"><div class="rl">MEASURED ${esc(spec.field.toUpperCase())}</div><div class="rv amber">${spec.measured.toFixed(spec.decimals)}<small>${esc(spec.unit === 'pH' ? '' : spec.unit)}</small></div></div>
                <div class="readout"><div class="rl">NET VOLUME</div><div class="rv">${f1(analysis.volume)}<small>mL</small></div></div>
                <div class="readout"><div class="rl">pH</div><div class="rv cyan">${f2(analysis.pH)}</div></div>
                <div class="readout"><div class="rl">IDENTIFIED AS</div><div class="rv" style="font-size:12px;line-height:1.3">${esc(product?.name || 'Unknown')}</div></div>
              </div>
            </div>
          </div>

          <div class="panel-block">
            <div class="panel-head"><span class="panel-title">LABEL FIELDS</span></div>
            <div class="panel-body col" style="gap:10px">
              <label class="field">CHEMICAL NAME
                <input type="text" data-field="name" value="${esc(state.name)}" placeholder="e.g. Ethanol" autocomplete="off" />
              </label>
              <label class="field">FORMULA
                <input type="text" data-field="formula" value="${esc(state.formula)}" placeholder="e.g. C2H5OH" autocomplete="off" />
              </label>
              <label class="field">${esc(spec.field.toUpperCase())}
                <div class="row" style="gap:6px">
                  <input type="text" inputmode="decimal" data-field="value" value="${esc(state.value)}" placeholder="measured ${spec.measured.toFixed(spec.decimals)}" autocomplete="off" />
                  <button class="btn tiny cyan" data-label-action="use-measured" title="Copy the measured value from the bottle analysis">USE MEASURED</button>
                </div>
              </label>
              <label class="field">BATCH ID
                <input type="text" data-field="batchId" value="${esc(state.batchId)}" placeholder="CW-000000-01" autocomplete="off" />
              </label>
            </div>
          </div>

          <div class="panel-block">
            <div class="panel-head"><span class="panel-title">GHS HAZARD PICTOGRAMS</span><span class="mono tiny dim">select all that apply</span></div>
            <div class="panel-body">
              <div class="hazard-grid">
                ${Object.values(GHS).map((g) => `<button class="hazard-btn ${state.hazards.has(g.code) ? 'on' : ''}" data-label-action="hazard" data-code="${g.code}" title="${esc(g.name)} · ${esc(g.cs)}">
                  ${diamondHTML(g.code)}<span class="hazard-name">${esc(g.name)}</span>
                </button>`).join('')}
              </div>
              <div class="mono tiny dim" style="margin-top:10px;line-height:1.55">Supplier catalog cards list the hazards of each reagent. Only pictograms that truly apply belong on the label — extra diamonds fail inspection just like missing ones.</div>
            </div>
          </div>
        </div>

        <!-- MIDDLE: PREVIEW -->
        <div>
          <div class="section-title">LABEL PREVIEW</div>
          <div class="label-preview-wrap" id="label-preview">${previewHTML(analysis, spec)}</div>
        </div>

        <!-- RIGHT: ACTIONS / CRITERIA -->
        <div class="col" style="gap:12px">
          <div class="panel-block">
            <div class="panel-head"><span class="panel-title">APPLY TO BOTTLE</span><span class="bottle-status ${bottle.label ? 'labeled' : 'filled'}">${bottle.label ? 'LABELLED' : 'NOT LABELLED'}</span></div>
            <div class="panel-body">
              ${bottle.label
                ? `<div class="analysis-line"><span>Applied name</span><b>${esc(bottle.label.name)}</b></div>
                   <div class="analysis-line"><span>Formula</span><b>${esc(bottle.label.formula)}</b></div>
                   <div class="analysis-line"><span>${esc(bottle.label.valueLabel || 'Value')}</span><b>${esc(bottle.label.value)} ${esc(bottle.label.valueUnit === 'pH' ? '' : bottle.label.valueUnit || '')}</b></div>
                   <div class="analysis-line"><span>Hazards</span><b>${bottle.label.hazards.length ? esc(bottle.label.hazards.join(' + ')) : 'none'}</b></div>
                   <div class="analysis-line"><span>Batch</span><b>${esc(bottle.label.batchId)}</b></div>`
                : `<div class="small muted" style="line-height:1.6">This bottle has no label yet. Complete the fields on the left, then apply the label.</div>`}
              <button class="btn primary block" style="margin-top:12px" data-label-action="apply">APPLY LABEL TO BOTTLE</button>
              ${bottle.label ? '<button class="btn danger block small" style="margin-top:7px" data-label-action="remove-label">REMOVE LABEL</button>' : ''}
            </div>
          </div>

          <div class="panel-block">
            <div class="panel-head"><span class="panel-title">INSPECTION CRITERIA</span></div>
            <div class="panel-body">
              <div class="check-list">
                <div class="check"><span class="ck">✓</span><span><b>Identity</b> — name and formula must match the product ordered.</span></div>
                <div class="check"><span class="ck">✓</span><span><b>Declared value</b> — must match the bottle's measured ${esc(spec.field.toLowerCase())} (${esc(spec.unit)}).</span></div>
                <div class="check"><span class="ck">✓</span><span><b>Hazard pictograms</b> — must be exactly the set required for this product.</span></div>
                <div class="check"><span class="ck">✓</span><span><b>Batch ID</b> — present and legible.</span></div>
              </div>
              ${matchingOrders.length ? `<div style="margin-top:12px"><div class="mono tiny amber" style="letter-spacing:.1em;margin-bottom:5px">ACTIVE ORDERS FOR THIS PRODUCT</div>${matchingOrders.map((c) => {
                const p = c.product;
                const req = p.minPurity != null ? `≥ ${p.minPurity}%` : p.concentration != null ? `${p.concentration.toFixed(2)} M` : p.pHRange ? `pH ${p.pHRange[0]}–${p.pHRange[1]}` : '';
                return `<div class="mono tiny muted" style="line-height:1.6">#${c.id.slice(1)} ${esc(c.company)} · ${esc(p.name)} · ${req} · ${p.hazards.length ? p.hazards.join(' + ') : 'no hazard diamonds'}</div>`;
              }).join('')}</div>` : ''}
            </div>
          </div>

          <div class="panel-block">
            <div class="panel-head"><span class="panel-title">NEXT STEP</span></div>
            <div class="panel-body">
              <div class="small muted" style="line-height:1.6">After applying the label, open <b>Contracts</b>, accept the matching work order and run <b>Validate &amp; Ship</b> on this bottle.</div>
              <div class="btn-row" style="margin-top:10px"><button class="btn small" data-label-action="go-inventory">INVENTORY</button><button class="btn small" data-label-action="go-bench">3D BENCH</button></div>
            </div>
          </div>
        </div>
      </div>
    </div>`;
  }

  function selectBottle(uidValue) {
    if (uidValue) {
      state.bottleUid = uidValue;
      state.loadedKey = null;
    }
  }

  return { render, selectBottle };
}
