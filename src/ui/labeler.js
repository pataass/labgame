import { GHS, PRODUCTS } from '../data/catalog.js';
import { ghsUrl } from '../scene/ghsSymbols.js';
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

// "purity", "concentration" or "pH", for use inside a sentence
const fieldWord = (spec) => (spec.unit === 'pH' ? 'pH' : spec.field.replace(/ \(.*/, '').toLowerCase());

function diamondHTML(code) {
  return GHS[code] ? `<img class="ghs-diamond" src="${ghsUrl(code)}" alt="" />` : '';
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
        <div><div class="lab-brand">Chemworks Labs</div></div>
        <div class="lab-batch">Batch ${esc(batch)}<br/>${esc(dateLabel())}</div>
      </div>
      <div>
        <div class="lab-name">${esc(name)}</div>
        <div class="lab-formula">${esc(formula)}</div>
      </div>
      <div class="lab-grid">
        <div><div class="k">${esc(spec.field.replace(/ \(.*/, ''))}</div><div class="v">${esc(value)} ${esc(spec.unit === 'pH' ? '' : spec.unit)}</div></div>
        <div><div class="k">Net volume</div><div class="v">${f1(analysis.volume)} mL</div></div>
      </div>
      <div class="lab-hazards">${hazHtml}</div>
      <div class="lab-warn">${esc(statement)}</div>
      <div class="lab-foot"><span>Keep out of reach of children</span></div>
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
    if (!Number.isFinite(num) || String(state.value).trim() === '') problems.push(fieldWord(spec));
    if (!state.batchId.trim()) problems.push('batch ID');
    if (problems.length) {
      game.notify(`The label is incomplete. Fill in: ${problems.join(', ')}.`, 'amber', 'LABEL PRINTER');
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
      btn.setAttribute('aria-pressed', state.hazards.has(code));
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
    } else if (action === 'go-contracts') {
      ctx.switchTab('contracts');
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
        <div class="page-head"><div><h1 class="page-title">Label printer</h1>
          <div class="page-sub">There is no filled bottle to label yet. Select the vessel that holds your product on the bench, then fill a bottle from it in Inventory.</div></div></div>
        <div class="btn-row"><button class="btn primary" data-label-action="go-bench">Go to the bench</button><button class="btn" data-label-action="go-inventory">Open inventory</button></div>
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
          <h1 class="page-title">Label printer</h1>
          <div class="page-sub contracts-only">Shipping compares the label with what is measured in the bottle.</div>
        </div>
      </div>

      <div class="label-layout">
        <!-- LEFT: FORM -->
        <div class="stack">
          <div class="sheet">
            <h2>Bottle</h2>
            <div>
              <select data-label-select aria-label="Choose bottle">
                ${list.map((b) => {
                  const a = analyzeContents(b.contents);
                  return `<option value="${esc(b.uid)}" ${b.uid === bottle.uid ? 'selected' : ''}>${esc(a.product?.name || 'Solution')}, ${f1(a.volume)} mL, ${b.label ? esc(b.label.batchId) : 'no label'}</option>`;
                }).join('')}
              </select>
              <dl class="readings pair">
                <div class="reading"><dt>Measured ${esc(fieldWord(spec))}</dt><dd>${spec.measured.toFixed(spec.decimals)}<small>${esc(spec.unit === 'pH' ? '' : spec.unit)}</small></dd></div>
                <div class="reading"><dt>Net volume</dt><dd>${f1(analysis.volume)}<small>mL</small></dd></div>
                ${spec.unit === 'pH' ? '' : `<div class="reading"><dt>pH</dt><dd>${f2(analysis.pH)}</dd></div>`}
                <div class="reading"><dt>Identified as</dt><dd class="name">${esc(product?.name || 'Unknown')}</dd></div>
              </dl>
            </div>
          </div>

          <div class="sheet">
            <h2>Label</h2>
            <div class="stack">
              <label class="field">Chemical name
                <input type="text" data-field="name" value="${esc(state.name)}" placeholder="e.g. Ethanol" autocomplete="off" />
              </label>
              <label class="field">Formula
                <input type="text" data-field="formula" value="${esc(state.formula)}" placeholder="e.g. C2H5OH" autocomplete="off" />
              </label>
              <label class="field">${esc(spec.field)}
                <div class="row" style="gap:6px">
                  <input type="text" inputmode="decimal" data-field="value" value="${esc(state.value)}" placeholder="measured ${spec.measured.toFixed(spec.decimals)}" autocomplete="off" />
                  <button class="btn" data-label-action="use-measured" title="Copy the measured value from the bottle analysis">Use measured</button>
                </div>
              </label>
              <label class="field">Batch ID
                <input type="text" data-field="batchId" value="${esc(state.batchId)}" placeholder="CW-000000-01" autocomplete="off" />
              </label>
            </div>
          </div>

          <div class="sheet">
            <h2>Hazard pictograms</h2>
            <div>
              <div class="hazard-grid">
                ${Object.values(GHS).map((g) => `<button class="hazard-btn ${state.hazards.has(g.code) ? 'on' : ''}" data-label-action="hazard" data-code="${g.code}" aria-pressed="${state.hazards.has(g.code)}" title="${esc(g.name)}, ${esc(g.cs)}">
                  ${diamondHTML(g.code)}<span class="hazard-name">${esc(g.name)}</span>
                </button>`).join('')}
              </div>
              <p class="sel-note contracts-only">Each contract lists the pictograms it requires. An extra pictogram fails the inspection, and so does a missing one.</p>
            </div>
          </div>
        </div>

        <!-- MIDDLE: PREVIEW -->
        <div class="label-preview-wrap" id="label-preview">${previewHTML(analysis, spec)}</div>

        <!-- RIGHT: ACTIONS / CRITERIA -->
        <div class="stack">
          <div class="sheet">
            <h2>${bottle.label ? 'On the bottle' : 'No label on the bottle yet'}</h2>
            <div>
              ${bottle.label
                ? `<div class="analysis-line"><span>Applied name</span><b>${esc(bottle.label.name)}</b></div>
                   <div class="analysis-line"><span>Formula</span><b>${esc(bottle.label.formula)}</b></div>
                   <div class="analysis-line"><span>${esc(bottle.label.valueLabel || 'Value')}</span><b>${esc(bottle.label.value)} ${esc(bottle.label.valueUnit === 'pH' ? '' : bottle.label.valueUnit || '')}</b></div>
                   <div class="analysis-line"><span>Hazards</span><b>${bottle.label.hazards.length ? esc(bottle.label.hazards.join(', ')) : 'none'}</b></div>
                   <div class="analysis-line"><span>Batch</span><b>${esc(bottle.label.batchId)}</b></div>`
                : ''}
              <div class="btn-row" style="margin-top:12px"><button class="btn primary" data-label-action="apply">${bottle.label ? 'Replace label' : 'Apply label'}</button>
              ${bottle.label ? '<button class="btn danger" data-label-action="remove-label">Remove label</button>' : ''}</div>
            </div>
          </div>

          <div class="sheet contracts-only">
            <h2>What the inspection checks</h2>
            <div>
              <div class="check-list">
                <div><span><b>Identity:</b> name and formula must match the product ordered.</span></div>
                <div><span><b>Declared value:</b> must match the bottle's measured ${esc(fieldWord(spec))}.</span></div>
                <div><span><b>Hazard pictograms:</b> must be exactly the set required for this product.</span></div>
                <div><span><b>Batch ID:</b> must be filled in.</span></div>
              </div>
              ${matchingOrders.length ? `<div class="small" style="margin-top:14px"><b>Active contracts for this product</b>${matchingOrders.map((c) => {
                const p = c.product;
                const req = p.minPurity != null ? `≥ ${p.minPurity}%` : p.concentration != null ? `${p.concentration.toFixed(2)} M` : p.pHRange ? `pH ${p.pHRange[0]}–${p.pHRange[1]}` : '';
                return `<div>#${c.id.slice(1)} for ${esc(c.company)}: ${[req, p.hazards.join(' and ') || 'no pictograms'].filter(Boolean).join(', ')}</div>`;
              }).join('')}</div>` : ''}
            </div>
          </div>

          ${bottle.label ? '<button class="btn block contracts-only" data-label-action="go-contracts">Ship it from Contracts</button>' : ''}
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
