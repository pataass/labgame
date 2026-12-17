import { ITEMS, CATEGORY_LABELS, itemsByCategory, formatPack, getItem } from '../data/catalog.js';
import { formatMoney } from '../state.js';

const esc = (s) =>
  String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const CATEGORIES = ['glassware', 'hardware', 'reagents', 'consumables'];
const DELIVERY_MINUTES = 15;

export function createStoreUI(game, ctx) {
  const root = document.getElementById('view-store');
  let category = 'glassware';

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
      game.notify(`${item.name} is locked. Complete the prerequisite contract first.`, 'amber', 'SUPPLIER');
      return;
    }
    game.state.cart[id] = (game.state.cart[id] || 0) + qty;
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
      game.notify(`Insufficient budget: order is ${formatMoney(total)}, you have ${formatMoney(game.state.budget)}.`, 'red', 'SUPPLIER');
      return;
    }
    game.spend(total);
    game.queueDelivery(entries.map(([itemId, qty]) => ({ itemId, qty })), DELIVERY_MINUTES);
    game.state.cart = {};
    game.notify(`Order placed (${formatMoney(total)}). Delivery in ~${DELIVERY_MINUTES} lab minutes.`, 'green', 'SUPPLIER');
    game.commit();
  }

  root.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-store-action]');
    if (!btn) return;
    const action = btn.dataset.storeAction;
    const id = btn.dataset.id;
    if (action === 'cat') {
      category = id;
      render();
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

  function renderItem(item) {
    const locked = !game.isUnlocked(item);
    const inCart = game.state.cart[item.id] || 0;
    const owned = item.kind === 'bottlePack' ? game.state.bottles.length : game.inventoryQty(item.id);
    const jointChips = (item.joints || []).map((j) => `<span class="spec joint">${esc(j)}</span>`).join('');
    const ghsChips = (item.ghs || []).map((h) => `<span class="spec hazard">${esc(h)}</span>`).join('');
    const extraSpecs = (item.specs || []).slice(1).map((s) => `<span class="spec">${esc(s)}</span>`).join('');
    const unlockName = item.unlock ? ITEMS[`c-${item.unlock}`]?.name : '';
    return `<div class="item-card ${locked ? 'locked' : ''}" title="${esc(item.nameCs)}">
      <div class="item-top">
        <div>
          <div class="item-name">${esc(item.name)}</div>
          <div class="item-cs">${esc(item.nameCs)}</div>
        </div>
        <div class="item-price">${formatMoney(item.price)}</div>
      </div>
      <div class="item-desc">${esc(item.desc)}</div>
      <div class="item-specs">${jointChips}${extraSpecs}${ghsChips}</div>
      <div class="item-foot">
        <span class="stock-note">${locked ? `LOCKED · complete contract #${item.unlock.slice(1)}` : `${esc(formatPack(item))}${owned ? ` · in lab: ${owned}` : ''}`}</span>
        ${locked
          ? `<button class="btn small" disabled>LOCKED</button>`
          : `<button class="btn small ${inCart ? 'cyan' : 'primary'}" data-store-action="add" data-id="${esc(item.id)}">${inCart ? `IN CART ×${inCart}` : 'ADD TO CART'}</button>`}
      </div>
    </div>`;
  }

  function renderCart() {
    const entries = Object.entries(game.state.cart).filter(([, q]) => q > 0);
    const total = cartTotal();
    if (!entries.length) {
      return `<div class="panel-block cart-panel">
        <div class="panel-head"><span class="panel-title">PURCHASE ORDER</span><span class="mono tiny dim">CART</span></div>
        <div class="panel-body"><div class="empty-note">Cart is empty.<br/>Order glassware, hardware and reagents here. Deliveries arrive in ~${DELIVERY_MINUTES} lab minutes and must be unpacked in the Inventory tab.</div></div>
      </div>`;
    }
    return `<div class="panel-block cart-panel">
      <div class="panel-head"><span class="panel-title">PURCHASE ORDER</span><span class="mono tiny amber">${entries.length} LINE${entries.length > 1 ? 'S' : ''}</span></div>
      <div class="panel-body">
        <div class="cart-items">${entries.map(([id, qty]) => {
          const item = getItem(id);
          return `<div class="cart-line">
            <span class="cn" title="${esc(item.name)}">${esc(item.name)}</span>
            <span class="qty-ctrl">
              <button data-store-action="dec" data-id="${esc(id)}">−</button>
              <span>${qty}</span>
              <button data-store-action="inc" data-id="${esc(id)}">+</button>
            </span>
            <span style="width:52px;text-align:right">${formatMoney(item.price * qty)}</span>
          </div>`;
        }).join('')}</div>
        <div class="cart-total"><span>TOTAL</span><b>${formatMoney(total)}</b></div>
        <div class="row" style="justify-content:space-between;margin-top:6px">
          <span class="mono tiny dim">BUDGET AFTER ORDER</span>
          <span class="mono tiny ${game.state.budget - total < 0 ? 'red' : 'green'}">${formatMoney(game.state.budget - total)}</span>
        </div>
        <button class="btn primary block" style="margin-top:12px" data-store-action="checkout" ${game.state.budget < total ? 'disabled' : ''}>PLACE ORDER · ${formatMoney(total)}</button>
        ${game.state.budget < total ? '<div class="mono tiny red" style="margin-top:7px;text-align:center">Budget too low — remove a line or ship a contract.</div>' : `<div class="mono tiny dim" style="margin-top:7px;text-align:center">ETA ${DELIVERY_MINUTES} lab minutes · unpack in Inventory</div>`}
      </div>
    </div>`;
  }

  function render() {
    const items = itemsByCategory(category);
    const counts = Object.fromEntries(CATEGORIES.map((c) => [c, itemsByCategory(c).length]));
    root.innerHTML = `<div class="scroll-view">
      <div class="page-head">
        <div>
          <h1 class="page-title">SUPPLIER <em>CATALOG</em></h1>
          <div class="page-sub">BOROSILICATE 3.3 · REAL NS GROUND JOINTS · NEXT-DAY LAB DELIVERY</div>
        </div>
        <div class="row">
          <span class="mono tiny dim">BUDGET</span>
          <span class="mono" style="font-size:16px;color:var(--amber)">${formatMoney(game.state.budget)}</span>
          <button class="btn small" data-store-action="go-contracts">VIEW CONTRACTS →</button>
        </div>
      </div>
      <div class="layout-store">
        <div class="cat-list">
          ${CATEGORIES.map((c) => `<button class="cat-btn ${category === c ? 'active' : ''}" data-store-action="cat" data-id="${c}">${esc(CATEGORY_LABELS[c].label)} <span>${counts[c]}</span></button>`).join('')}
          <div class="mono tiny dim" style="padding:12px 10px;line-height:1.6">Joint rule: a cone only snaps into a socket of the same NS size. NS 29/32 is the large joint; NS 14/23 is the small one.</div>
        </div>
        <div>
          <div class="section-title">${esc(CATEGORY_LABELS[category].label).toUpperCase()} <span class="dim" style="letter-spacing:0;text-transform:none">· ${esc(CATEGORY_LABELS[category].cs)}</span></div>
          <div class="item-grid">${items.map(renderItem).join('')}</div>
        </div>
        <div>${renderCart()}</div>
      </div>
    </div>`;
  }

  return { render, cartCount };
}
