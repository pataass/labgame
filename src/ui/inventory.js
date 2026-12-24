import { ITEMS, formatPack } from '../data/catalog.js';
import { analyzeContents } from '../sim/chemistry.js';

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
      ? `<span>Reagents go into <b>${esc(sel.def.name)}</b></span><span>${f1(sel.contents.volume)} mL, ${f1(sel.contents.temp)} °C, pH ${f2(sel.analysis?.pH ?? 7)}</span>`
      : `<span>Select a vessel on the bench to add reagents or fill bottles.</span>`;

    const equipment = game.state.inventory.filter((e) => ['glassware', 'hardware'].includes(ITEMS[e.itemId]?.category));
    const reagents = game.state.inventory.filter((e) => ITEMS[e.itemId]?.kind === 'reagent');

    // ---- deliveries ----
    const deliveries = [...game.state.deliveries].sort((a, b) => a.eta - b.eta);
    const deliveryHTML = deliveries.length
      ? `<div class="rows">${deliveries.map((d) => {
          const remaining = Math.max(0, d.eta - game.state.clock);
          const arrived = game.state.clock >= d.eta;
          const lines = d.items.map((l) => `${ITEMS[l.itemId]?.name || l.itemId} ×${l.qty}`).join(', ');
          return `<div>
            <div><b data-eta="${d.eta}">${arrived ? 'Ready to unpack' : `Arrives in ${Math.ceil(remaining)} lab min`}</b><div class="inv-meta">${esc(lines)}</div></div>
            <button class="btn ${arrived ? 'primary' : ''}" data-inv-action="unpack" data-id="${esc(d.id)}" ${arrived ? '' : 'disabled'}>Unpack</button>
          </div>`;
        }).join('')}</div>`
      : '<div class="empty-note">No deliveries on the way.</div>';

    // ---- equipment ----
    const equipHTML = equipment.length
      ? `<div class="inv-grid">${equipment.map((e) => {
          const def = ITEMS[e.itemId];
          const canPlace = game.inventoryQty(e.itemId) > 0;
          return `<div class="inv-card">
            <div class="inv-name"><span>${esc(def.name)}</span><span class="inv-qty">×${e.qty}</span></div>
            <div class="inv-meta">${esc(def.nameCs)}${def.brand ? `, ${esc(def.brand)}` : ''}</div>
            ${def.joints?.length ? `<div class="item-specs">${def.joints.map((j) => `<span class="spec joint">${esc(j.replace(' · ', ' '))}</span>`).join('')}</div>` : ''}
            <div class="inv-actions"><button class="btn small" data-inv-action="place" data-id="${esc(e.itemId)}" ${canPlace ? '' : 'disabled'}>Place on bench</button></div>
          </div>`;
        }).join('')}</div>`
      : `<div class="empty-note">Everything you own is on the bench.</div>`;

    // ---- reagents ----
    const reagentHTML = reagents.length
      ? `<div class="inv-grid">${reagents.map((e) => {
          const def = ITEMS[e.itemId];
          const unit = def.unit || 'mL';
          const ghs = (def.ghs || []).map((h) => `<span class="spec hazard">${esc(h)}</span>`).join(' ');
          return `<div class="inv-card">
            <div class="inv-name"><span>${esc(def.name)}</span><span class="inv-qty">${f1(e.qty)} ${esc(unit)}</span></div>
            <div class="inv-meta">${esc([def.nameCs, def.formula].filter(Boolean).join(', '))}</div>
            ${ghs ? `<div class="item-specs">${ghs}</div>` : ''}
            <div class="inv-actions">
              <input type="number" min="0" step="0.1" value="${esc(amountOf(e.itemId))}" data-amount="${esc(e.itemId)}" aria-label="Amount in ${esc(unit)}" />
              <span class="small">${esc(unit)}</span>
              <button class="btn small ${sel ? 'primary' : ''}" data-inv-action="add" data-id="${esc(e.itemId)}" ${sel && e.qty > 0 ? '' : 'disabled'}>Add to vessel</button>
            </div>
          </div>`;
        }).join('')}</div>`
      : `<div class="empty-note">No reagents in stock.</div>`;

    // ---- bottles ----
    const bottleHTML = game.state.bottles.length
      ? `<div class="rows">${game.state.bottles.map((b, i) => {
          if (!b.contents) {
            const canFill = !!sel && sel.contents.volume > 0.3;
            return `<div>
              <div><b>Bottle ${i + 1}</b><div class="inv-meta">Empty, 250 mL</div></div>
              <button class="btn small" data-inv-action="fill" data-id="${esc(b.uid)}" ${canFill ? '' : 'disabled'}>Fill from selected vessel</button>
            </div>`;
          }
          const a = analyzeContents(b.contents);
          const label = b.label;
          const haz = label ? (label.hazards.length ? label.hazards.join(' and ') : 'no GHS hazard') : '';
          return `<div>
            <div>
              <b>Bottle ${i + 1}: ${esc(a.product?.name || 'Solution')}, ${f1(a.volume)} mL, ${esc(measured(a))}</b>
              <div class="inv-meta">${label ? `Label ${esc(label.batchId)}: ${esc(label.name)} (${esc(label.formula)}), ${esc(label.value)} ${esc(label.valueUnit || '')}, ${esc(haz)}` : 'No label yet'}</div>
            </div>
            <div class="row">
              <button class="btn small ${label ? '' : 'primary'}" data-inv-action="label" data-id="${esc(b.uid)}">${label ? 'Edit label' : 'Make label'}</button>
              <button class="btn small danger" data-inv-action="discard" data-id="${esc(b.uid)}" title="Discard this bottle and its contents">Discard</button>
            </div>
          </div>`;
        }).join('')}</div>`
      : '<div class="empty-note">No shipping bottles. They are in the store under Consumables.</div>';

    root.innerHTML = `<div class="scroll-view">
      <div class="page-head">
        <h1 class="page-title">Inventory</h1>
        <button class="btn" data-inv-action="go-bench">Go to the bench</button>
      </div>

      <div class="active-vessel">${selInfo}</div>

      <div class="page-section contracts-only">
        <div class="section-title">Deliveries</div>
        ${deliveryHTML}
      </div>

      <div class="page-section">
        <div class="section-title">Glassware and hardware</div>
        ${equipHTML}
      </div>

      <div class="page-section">
        <div class="section-title">Reagents</div>
        ${reagentHTML}
      </div>

      <div class="page-section">
        <div class="section-title">Shipping bottles</div>
        ${bottleHTML}
      </div>
    </div>`;
  }

  return { render };
}
