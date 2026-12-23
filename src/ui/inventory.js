import { ITEMS, formatPack } from '../data/catalog.js';
import { analyzeContents } from '../sim/chemistry.js';
import { formatMoney } from '../state.js';

const esc = (s) =>
  String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const f1 = (n) => Number(n || 0).toFixed(1);
const f2 = (n) => Number(n || 0).toFixed(2);
const f3 = (n) => Number(n || 0).toFixed(3);

function measured(a) {
  if (!a || !a.productKey) return '—';
  if (a.productKey === 'ethanol') return `${f1(a.purity)}% v/v`;
  if (a.productKey === 'cuso4') return `${f3(a.cuso4Conc)} M`;
  if (a.productKey === 'hcl') return `${f3(a.hclConc)} M`;
  if (a.productKey === 'naoh') return `${f3(a.naohConc)} M`;
  if (a.productKey === 'nacl') return `pH ${f2(a.pH)}`;
  return `pH ${f2(a.pH)}`;
}

export function createInventoryUI(game, ctx) {
  const root = document.getElementById('view-inventory');
  const amounts = {
    water: 225, ethanol60: 200, ethanol96: 50, hcl1m: 25, naoh1m: 10, cuso4: 18.7, phenolphthalein: 2,
  };

  const amountOf = (id) => amounts[id] ?? amounts[ITEMS[id]?.family] ?? '';

  root.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-inv-action]');
    if (!btn) return;
    const action = btn.dataset.invAction;
    const id = btn.dataset.id;
    if (action === 'unpack') {
      game.unpackDelivery(id);
    } else if (action === 'place') {
      ctx.placeItem(id);
    } else if (action === 'add') {
      const amount = Number(amountOf(id));
      const res = ctx.addReagentToSelected(id, amount);
      if (res && !res.ok) game.notify(res.reason || 'Could not add reagent.', 'amber', 'REAGENT');
    } else if (action === 'fill') {
      const res = ctx.fillBottle(id);
      if (res && !res.ok) game.notify(res.reason || 'Could not fill bottle.', 'amber', 'BOTTLES');
    } else if (action === 'label') {
      ctx.openLabeler(id);
    } else if (action === 'discard') {
      ctx.discardBottle(id);
    } else if (action === 'go-bench') {
      ctx.switchTab('bench');
    }
  });

  root.addEventListener('input', (e) => {
    const el = e.target;
    if (el.dataset && el.dataset.amount) {
      amounts[el.dataset.amount] = el.value;
    }
  });

  function render() {
    const sel = ctx.getSelectedVessel();
    const selInfo = sel
      ? `<span class="cyan mono">${esc(sel.def.name)}</span> · <span class="mono">${f1(sel.contents.volume)} mL · ${f1(sel.contents.temp)} °C · pH ${f2(sel.analysis?.pH ?? 7)}</span>`
      : `<span class="muted">No vessel selected on the 3D bench.</span>`;

    const equipment = game.state.inventory.filter((e) => ['glassware', 'hardware'].includes(ITEMS[e.itemId]?.category));
    const reagents = game.state.inventory.filter((e) => ITEMS[e.itemId]?.kind === 'reagent');

    // ---- deliveries ----
    const deliveries = [...game.state.deliveries].sort((a, b) => a.eta - b.eta);
    const deliveryHTML = deliveries.length
      ? deliveries.map((d) => {
          const remaining = Math.max(0, d.eta - game.state.clock);
          const arrived = game.state.clock >= d.eta;
          const lines = d.items.map((l) => `${ITEMS[l.itemId]?.name || l.itemId} ×${l.qty}`).join(' · ');
          return `<div class="delivery-card ${arrived ? 'arrived' : ''}">
            <div>
              <div class="row" style="gap:8px"><span class="mono tiny ${arrived ? 'green' : 'amber'}">${arrived ? '● ARRIVED AT DOCK' : '◌ IN TRANSIT'}</span><span class="delivery-eta" data-eta="${d.eta}">${arrived ? 'ready to unpack' : `ETA ${Math.ceil(remaining)} lab min`}</span></div>
              <div class="delivery-items">${esc(lines)}</div>
            </div>
            <button class="btn small ${arrived ? 'primary' : ''}" data-inv-action="unpack" data-id="${esc(d.id)}" ${arrived ? '' : 'disabled'}>${arrived ? 'UNPACK' : 'IN TRANSIT'}</button>
          </div>`;
        }).join('')
      : `<div class="empty-note" style="text-align:left;padding:4px 0">No deliveries in transit. Place an order in the Supplier Store.</div>`;

    // ---- equipment ----
    const equipHTML = equipment.length
      ? `<div class="inv-grid">${equipment.map((e) => {
          const def = ITEMS[e.itemId];
          const canPlace = game.inventoryQty(e.itemId) > 0;
          return `<div class="inv-card">
            <div class="inv-name"><span>${esc(def.name)}</span><span class="inv-qty">×${e.qty}</span></div>
            <div class="inv-meta">${esc(def.nameCs)}</div>
            <div class="inv-meta">${(def.joints || []).map((j) => `<span class="spec joint">${esc(j)}</span>`).join(' ') || '<span class="spec">no ground joint</span>'}</div>
            <div class="inv-actions"><button class="btn small cyan" data-inv-action="place" data-id="${esc(e.itemId)}" ${canPlace ? '' : 'disabled'}>PLACE ON BENCH</button></div>
          </div>`;
        }).join('')}</div>`
      : `<div class="empty-note" style="text-align:left;padding:4px 0">No loose equipment. Everything you own is already on the bench.</div>`;

    // ---- reagents ----
    const reagentHTML = reagents.length
      ? `<div class="inv-grid">${reagents.map((e) => {
          const def = ITEMS[e.itemId];
          const unit = def.unit || 'mL';
          const ghs = (def.ghs || []).map((h) => `<span class="spec hazard">${esc(h)}</span>`).join(' ');
          return `<div class="inv-card">
            <div class="inv-name"><span>${esc(def.name)}</span><span class="inv-qty">${f1(e.qty)} ${esc(unit)}</span></div>
            <div class="inv-meta">${esc(def.nameCs)} · ${esc(def.formula || '')} ${ghs}</div>
            <div class="inv-actions">
              <input type="number" min="0" step="0.1" value="${esc(amountOf(e.itemId))}" data-amount="${esc(e.itemId)}" aria-label="Amount in ${esc(unit)}" />
              <span class="mono tiny dim">${esc(unit)}</span>
              <button class="btn small ${sel ? 'primary' : ''}" data-inv-action="add" data-id="${esc(e.itemId)}" ${sel && e.qty > 0 ? '' : 'disabled'}>ADD TO VESSEL</button>
            </div>
          </div>`;
        }).join('')}</div>`
      : `<div class="empty-note" style="text-align:left;padding:4px 0">No reagents in stock. Order them from the Supplier Store.</div>`;

    // ---- bottles ----
    const bottleHTML = game.state.bottles.length
      ? game.state.bottles.map((b, i) => {
          if (!b.contents) {
            const canFill = !!sel && sel.contents.volume > 0.3;
            return `<div class="bottle-row">
              <div><div class="mono" style="font-size:12px">Bottle #${String(i + 1).padStart(2, '0')}</div><div class="inv-meta">amber glass · 250 mL · empty</div></div>
              <div class="row"><span class="bottle-status">EMPTY</span><button class="btn small ${canFill ? 'cyan' : ''}" data-inv-action="fill" data-id="${esc(b.uid)}" ${canFill ? '' : 'disabled'}>FILL FROM SELECTED VESSEL</button></div>
            </div>`;
          }
          const a = analyzeContents(b.contents);
          const label = b.label;
          const haz = label ? (label.hazards.length ? label.hazards.join(' + ') : 'no GHS hazard') : '';
          return `<div class="bottle-row">
            <div>
              <div class="mono" style="font-size:12px">Bottle #${String(i + 1).padStart(2, '0')} · <span class="cyan">${esc(a.product?.name || 'Solution')}</span> · ${f1(a.volume)} mL · ${esc(measured(a))}</div>
              <div class="inv-meta">${label ? `Label: ${esc(label.name)} / ${esc(label.formula)} · ${esc(label.value)} ${esc(label.valueUnit || '')} · ${esc(label.batchId)} · ${esc(haz)}` : 'No label yet. Print a GHS label before shipping.'}</div>
            </div>
            <div class="row">
              <span class="bottle-status ${label ? 'labeled' : 'filled'}">${label ? 'LABELLED' : 'FILLED'}</span>
              <button class="btn small ${label ? '' : 'primary'}" data-inv-action="label" data-id="${esc(b.uid)}">${label ? 'EDIT LABEL' : 'LABEL'}</button>
              <button class="btn small danger" data-inv-action="discard" data-id="${esc(b.uid)}" title="Discard this bottle">DISCARD</button>
            </div>
          </div>`;
        }).join('')
      : `<div class="empty-note" style="text-align:left;padding:4px 0">No shipping bottles. Order an <b>Amber shipping bottle, 250 mL</b> pack from the Supplier Store (Consumables).</div>`;

    root.innerHTML = `<div class="scroll-view">
      <div class="page-head">
        <div>
          <h1 class="page-title">LAB <em>INVENTORY</em></h1>
          <div class="page-sub">Stock, deliveries and shipping bottles.</div>
        </div>
        <div class="row">
          <span class="mono tiny dim">BUDGET</span>
          <span class="mono" style="font-size:16px;color:var(--amber)">${formatMoney(game.state.budget)}</span>
          <button class="btn small" data-inv-action="go-bench">OPEN 3D BENCH</button>
        </div>
      </div>

      <div class="panel-block" style="margin-bottom:18px">
        <div class="panel-head"><span class="panel-title">ACTIVE VESSEL (FROM 3D BENCH)</span><span class="mono tiny dim">reagents are added here</span></div>
        <div class="panel-body" style="padding:10px 12px">${selInfo}</div>
      </div>

      <div class="inv-section">
        <div class="section-title">DELIVERIES <span class="dim" style="letter-spacing:0;text-transform:none">· unpack arriving orders</span></div>
        ${deliveryHTML}
      </div>

      <div class="inv-section">
        <div class="section-title">GLASSWARE &amp; HARDWARE</div>
        ${equipHTML}
      </div>

      <div class="inv-section">
        <div class="section-title">REAGENTS <span class="dim" style="letter-spacing:0;text-transform:none">· ${sel ? 'add to the selected vessel' : 'select a vessel on the 3D bench first'}</span></div>
        ${reagentHTML}
      </div>

      <div class="inv-section">
        <div class="section-title">SHIPPING BOTTLES <span class="dim" style="letter-spacing:0;text-transform:none">· fill from a vessel, then label and ship</span></div>
        <div class="panel-block"><div class="panel-body" style="padding:4px 12px">${bottleHTML}</div></div>
      </div>
    </div>`;
  }

  return { render };
}
