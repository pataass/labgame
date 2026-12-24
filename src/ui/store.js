import { CATEGORY_LABELS, itemsByCategory, gradesOf, formatPack, getItem } from '../data/catalog.js';
import { formatMoney } from '../state.js';
import { openItemSheet, structureSvg } from './dataSheet.js';

const esc = (s) =>
  String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const CATEGORIES = ['glassware', 'hardware', 'reagents', 'consumables'];
const DELIVERY_MINUTES = 15;

export function createStoreUI(game, ctx) {
  const root = document.getElementById('view-store');
  let category = 'glassware';
  let supplier = '';
  const picked = {}; // chosen grade or brand: { family: itemId }

  function cartTotal() {
    let total = 0;
    for (const [id, qty] of Object.entries(game.state.cart)) {
      const item = getItem(id);
      if (item && qty > 0) total += item.price * qty;
    }
    return total;
  }

  function cartCount() {
    return Object.values(game.state.cart).reduce((a, b) => a + b, 0);
  }

  function addToCart(id, qty = 1) {
    const item = getItem(id);
    if (!item) return;
    if (!game.isUnlocked(item)) {
      game.notify(`${item.name} is locked. Complete contract #${item.unlock.slice(1)} first.`, 'amber', 'SUPPLIER');
      return;
    }
    if (game.sandbox) {
      game.stockPacks(id, qty);
      game.notify(`${item.name} is in Inventory.`, 'green', 'SUPPLIER');
    } else game.state.cart[id] = (game.state.cart[id] || 0) + qty;
    game.commit();
  }

  function setCartQty(id, qty) {
    if (qty <= 0) delete game.state.cart[id];
    else game.state.cart[id] = qty;
    game.commit();
  }

  function checkout() {
    const entries = Object.entries(game.state.cart).filter(([, q]) => q > 0);
    if (!entries.length) {
      game.notify('Your cart is empty.', 'amber', 'SUPPLIER');
      return;
    }
    const total = cartTotal();
    if (game.state.budget < total) {
      game.notify(`The order costs ${formatMoney(total)}, but the budget is ${formatMoney(game.state.budget)}.`, 'red', 'SUPPLIER');
      return;
    }
    game.spend(total);
    game.queueDelivery(entries.map(([itemId, qty]) => ({ itemId, qty })), DELIVERY_MINUTES);
    game.state.cart = {};
    game.notify(`Order placed for ${formatMoney(total)}. It arrives in ${DELIVERY_MINUTES} lab minutes.`, 'green', 'SUPPLIER');
    game.commit();
  }

  root.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-store-action]');
    if (!btn) return;
    const action = btn.dataset.storeAction;
    const id = btn.dataset.id;
    if (action === 'cat' || action === 'supplier' || action === 'grade') {
      if (action === 'cat') {
        category = id;
        supplier = '';
      } else if (action === 'supplier') supplier = id;
      else picked[getItem(id).family] = id;
      render();
      root.querySelector(`[data-store-action="${action}"][data-id="${id}"]`)?.focus();
    } else if (action === 'sheet') {
      openItemSheet(id);
    } else if (action === 'add') {
      addToCart(id, 1);
    } else if (action === 'inc') {
      setCartQty(id, (game.state.cart[id] || 0) + 1);
    } else if (action === 'dec') {
      setCartQty(id, (game.state.cart[id] || 0) - 1);
    } else if (action === 'remove') {
      setCartQty(id, 0);
    } else if (action === 'checkout') {
      checkout();
    } else if (action === 'go-contracts') {
      ctx.switchTab('contracts');
    }
  });

  /** One entry per card: the picked grade of a chemical or brand of a piece, or a single item. */
  function cards() {
    const shown = (i) => !supplier || i.supplier === supplier;
    const out = [];
    for (const item of itemsByCategory(category)) {
      if (item.family && item.family !== item.id) continue;
      const grades = item.family ? gradesOf(item.id) : [item];
      const match = grades.filter(shown);
      if (!match.length) continue;
      out.push({ grades: item.family ? match : [], item: match.find((g) => g.id === picked[item.id]) || match[0] });
    }
    return out;
  }

  function renderGrades(grades, item) {
    const label = item.grade ? 'Purity grade' : 'Brand';
    return `<div class="grade-list" role="group" aria-label="${label}">${grades.map((g) => `<button class="grade ${g.id === item.id ? 'active' : ''}" aria-pressed="${g.id === item.id}" data-store-action="grade" data-id="${esc(g.id)}">
      <span class="grade-name">${esc(g.grade || g.brand)}</span><span class="grade-assay">${esc(g.assay || (g.supplier === g.brand ? '' : g.supplier))}</span><span class="grade-price">${esc([!game.sandbox && formatMoney(g.price), g.pack && formatPack(g)].filter(Boolean).join(' / '))}</span>
    </button>`).join('')}</div>`;
  }

  function renderItem({ item, grades }) {
    const locked = !game.isUnlocked(item);
    const inCart = game.state.cart[item.id] || 0;
    const owned = item.kind === 'bottlePack' ? game.state.bottles.length : game.inventoryQty(item.id);
    const stock = owned ? `${item.kind === 'reagent' ? `${Math.round(owned * 10) / 10} ${item.unit}` : owned} in lab` : '';
    const jointChips = (item.joints || []).map((j) => `<span class="spec joint">${esc(j.replace(' · ', ' '))}</span>`).join('');
    const ghsChips = (item.ghs || []).map((h) => `<span class="spec hazard">${esc(h)}</span>`).join('');
    const extraSpecs = item.substance ? '' : (item.specs || []).slice(1).filter((s) => !s.startsWith('NS ')).map((s) => `<span class="spec">${esc(s)}</span>`).join('');
    return `<div class="item-card ${locked ? 'locked' : ''}">
      <div class="item-top">
        <div>
          <div class="item-name">${esc(item.name)}</div>
          <div class="item-cs">${esc(item.nameCs)}</div>
        </div>
        ${game.sandbox ? '' : `<div class="item-price">${formatMoney(item.price)}</div>`}
      </div>
      ${item.substance ? `<div class="item-structure" aria-hidden="true">${structureSvg(item.substance)}</div>` : ''}
      <div class="item-desc">${esc(item.desc)}</div>
      ${grades.length ? renderGrades(grades, item) : ''}
      ${item.effect ? `<div class="item-effect">${esc(item.effect)}</div>` : ''}
      <div class="item-specs">${jointChips}${extraSpecs}${ghsChips}</div>
      <div class="item-source"><span>${esc(item.brand && item.brand !== item.supplier && !grades.length ? `${item.brand}, sold by ${item.supplier}` : item.supplier)}</span><span>${esc(item.sku)}</span></div>
      <div class="item-foot">
        <span class="stock-note">${locked ? `Locked until contract #${item.unlock.slice(1)} is complete` : esc([formatPack(item), stock].filter(Boolean).join(', '))}</span>
        <span class="row" style="gap:6px">
          <button class="btn small" data-store-action="sheet" data-id="${esc(item.id)}" aria-label="Data sheet: ${esc(item.name)}">Data sheet</button>
          ${locked
            ? `<button class="btn small" disabled>Locked</button>`
            : `<button class="btn small ${inCart ? '' : 'primary'}" data-store-action="add" data-id="${esc(item.id)}">${game.sandbox ? 'Take' : inCart ? `In cart: ${inCart}` : 'Add to cart'}</button>`}
        </span>
      </div>
    </div>`;
  }

  const cartName = (item) => (item.brand ? `${item.brand} ${item.name}` : item.name);

  function renderCart() {
    const entries = Object.entries(game.state.cart).filter(([, q]) => q > 0);
    const total = cartTotal();
    if (!entries.length) {
      return `<div class="sheet cart-panel"><h2>Cart</h2><div class="empty-note">Nothing in it yet. Orders arrive ${DELIVERY_MINUTES} lab minutes after you place them.</div></div>`;
    }
    return `<div class="sheet cart-panel">
        <h2>Cart</h2>
        <div class="cart-items">${entries.map(([id, qty]) => {
          const item = getItem(id);
          return `<div class="cart-line">
            <span title="${esc(cartName(item))}">${esc(cartName(item))}</span>
            <span class="qty-ctrl">
              <button data-store-action="dec" data-id="${esc(id)}" aria-label="One less">−</button>
              <span>${qty}</span>
              <button data-store-action="inc" data-id="${esc(id)}" aria-label="One more">+</button>
            </span>
            <span>${formatMoney(item.price * qty)}</span>
          </div>`;
        }).join('')}</div>
        <div class="cart-total"><span>Total</span><b>${formatMoney(total)}</b></div>
        <div class="cart-after"><span>Budget after this order</span><span>${formatMoney(game.state.budget - total)}</span></div>
        <button class="btn primary block" data-store-action="checkout" ${game.state.budget < total ? 'disabled' : ''}>Place order</button>
        ${game.state.budget < total ? `<div class="cart-over">Over budget by ${formatMoney(total - game.state.budget)}. Remove an item or ship a contract.</div>` : ''}
      </div>`;
  }

  function render() {
    const items = cards();
    const counts = Object.fromEntries(CATEGORIES.map((c) => [c, itemsByCategory(c).filter((i) => !i.family || i.family === i.id).length]));
    const suppliers = [...new Set(itemsByCategory(category).map((i) => i.supplier))].sort();
    const chip = (name, label) => `<button class="chip ${supplier === name ? 'active' : ''}" aria-pressed="${supplier === name}" data-store-action="supplier" data-id="${esc(name)}">${esc(label)}</button>`;
    const scroll = root.querySelector('.scroll-view')?.scrollTop || 0;
    root.innerHTML = `<div class="scroll-view">
      <div class="page-head">
        <h1 class="page-title">Store</h1>
        ${game.sandbox ? '' : '<button class="btn" data-store-action="go-contracts">See what contracts need</button>'}
      </div>
      <div class="layout-store">
        <div class="cat-list">
          ${CATEGORIES.map((c) => `<button class="cat-btn ${category === c ? 'active' : ''}" data-store-action="cat" data-id="${c}">${esc(CATEGORY_LABELS[c].label)} <span>${counts[c]}</span></button>`).join('')}
          <div class="cat-note">A cone only fits a socket of the same NS size. NS 29/32 is the large joint, NS 14/23 the small one.</div>
        </div>
        <div>
          <div class="section-title">${esc(CATEGORY_LABELS[category].label)}</div>
          ${suppliers.length > 1 ? `<div class="chip-row" role="group" aria-label="Supplier">${chip('', 'All suppliers')}${suppliers.map((s) => chip(s, s)).join('')}</div>` : ''}
          <div class="item-grid ${category === 'reagents' ? 'wide' : ''}">${items.map(renderItem).join('')}</div>
        </div>
        ${game.sandbox ? '' : `<div class="cart-col">${renderCart()}</div>`}
      </div>
    </div>`;
    root.querySelector('.scroll-view').scrollTop = scroll;
  }

  return { render, cartCount };
}
