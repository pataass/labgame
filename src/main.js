/* ============================================================
   CHEMWORKS — bootstrap, game loop, tab wiring
   ============================================================ */
import './style.css';
import { Game, createInitialState, formatMoney } from './state.js';
import { listSaves, freeKey, nextName } from './saves.js';
import { ITEMS, getItem } from './data/catalog.js';
import { baseId } from './data/glassDims.js';
import { CONTRACTS, availableContracts } from './data/contracts.js';
import { LabScene } from './scene/labScene.js';
import { Apparatus } from './scene/apparatus.js';
import {
  ChemistrySim,
  analyzeContents,
  addReagent,
  fillBottleFromVessel,
  validateShipment,
} from './sim/chemistry.js';
import { BenchPanel } from './ui/bench.js';
import { createStoreUI } from './ui/store.js';
import { createInventoryUI } from './ui/inventory.js';
import { createContractsUI } from './ui/contracts.js';
import { createLabelerUI } from './ui/labeler.js';
import { createStartScreen } from './ui/start.js';
import { markSvg, wordSvg } from './ui/logo.js';
import { Controls } from './scene/controls.js';
import { createStations } from './scene/stations.js';
import { FirstPersonController } from './scene/firstPerson.js';

/* ---------------- DOM refs ---------------- */
const $ = (id) => document.getElementById(id);
const elLabName = $('lab-name');
const elBudget = $('stat-budget');
const elClock = $('stat-clock');
const elDeliveries = $('stat-deliveries');
const elContracts = $('stat-contracts');
const badgeCart = $('badge-cart');
const badgeDeliveries = $('badge-deliveries');
const badgeContracts = $('badge-contracts');
const elTabs = $('tabs');
const toastsEl = $('toasts');
$('brand-logo').innerHTML = markSvg('rail-mark', '#fff') + wordSvg();

/* ---------------- core objects ---------------- */
const game = new Game(createInitialState());
// labels and screens in the scene are drawn on canvases, which need the fonts first
await Promise.race([
  Promise.all(['400 16px Inter', '600 16px Inter', '500 16px "IBM Plex Mono"'].map((f) => document.fonts.load(f))).catch(() => {}),
  new Promise((done) => setTimeout(done, 1500)),
]);
const lab = new LabScene($('canvas-wrap'));

let benchPanel = null;
const hooks = {
  onSelect: () => benchPanel?.refresh(true),
  onChange: () => benchPanel?.refresh(),
  fillBurette: (node) => sim.fillBurette(node),
};
const apparatus = new Apparatus(lab, game, hooks);
const sim = new ChemistrySim(apparatus, game);

const ui = {};
const current = { view: 'bench' };

function switchTab(name) {
  if (!['bench', 'store', 'inventory', 'contracts', 'labeler'].includes(name)) return;
  current.view = name;
  document.querySelectorAll('#tabs .tab').forEach((b) => {
    b.classList.toggle('active', b.dataset.view === name);
    if (b.dataset.view === name) b.setAttribute('aria-current', 'page');
    else b.removeAttribute('aria-current');
  });
  document.querySelectorAll('#views .view').forEach((v) => v.classList.toggle('active', v.id === `view-${name}`));
  if (name === 'bench') {
    requestAnimationFrame(() => {
      lab.resize();
      benchPanel?.refresh(true);
    });
  } else if (name === 'store') {
    ui.store?.render();
  } else if (name === 'inventory') {
    ui.inventory?.render();
  } else if (name === 'contracts') {
    ui.contracts?.render();
  } else if (name === 'labeler') {
    ui.labeler?.render();
  }
}

/* ---------------- helpers used by the UI ---------------- */
function getSelectedVessel() {
  const sel = apparatus.getSelected();
  if (!sel) return null;
  if (sel.kind === 'vessel') return sel;
  if (sel.kind === 'mantle') return apparatus.vesselOnMantle(sel);
  return null;
}

function addReagentToSelected(itemId, amount) {
  const item = getItem(itemId);
  if (!item || item.kind !== 'reagent') return { ok: false, reason: 'Unknown reagent.' };
  const vessel = getSelectedVessel();
  if (!vessel) {
    return { ok: false, reason: 'Select a vessel on the 3D bench first.' };
  }
  const amt = Number(amount);
  if (!Number.isFinite(amt) || amt <= 0) {
    return { ok: false, reason: 'Enter a positive amount.' };
  }
  const stock = game.inventoryQty(itemId);
  if (amt > stock + 1e-9) {
    return { ok: false, reason: `Only ${stock.toFixed(1)} ${item.unit || 'mL'} of ${item.name} in stock.` };
  }
  const res = addReagent(vessel.contents, itemId, amt, vessel.capacity);
  if (!res.ok) return res;
  game.removeInventory(itemId, res.added);
  vessel.analysis = analyzeContents(vessel.contents);
  game.notify(
    `Added ${res.added.toFixed(1)} ${item.unit || 'mL'} of ${item.name} to ${vessel.def.name}.`,
    'cyan',
    'REAGENT ADDED'
  );
  apparatus.syncToState(true);
  game.commit();
  return res;
}

function fillBottle(bottleUid) {
  const bottle = game.getBottle(bottleUid);
  if (!bottle) return { ok: false, reason: 'Bottle no longer exists.' };
  if (bottle.contents) return { ok: false, reason: 'Bottle is already filled.' };
  const vessel = getSelectedVessel();
  if (!vessel) {
    return { ok: false, reason: 'Select the vessel containing your product on the 3D bench first.' };
  }
  const amount = fillBottleFromVessel(vessel.contents, bottle, 250);
  if (amount <= 0.05) {
    return { ok: false, reason: `${vessel.def.name} is empty, so there is nothing to bottle.` };
  }
  bottle.filledAt = game.state.clock;
  vessel.analysis = analyzeContents(vessel.contents);
  const a = analyzeContents(bottle.contents);
  game.notify(
    `Filled bottle with ${amount.toFixed(1)} mL of ${a.product?.name || 'solution'}.`,
    'green',
    'BOTTLES'
  );
  apparatus.syncToState(true);
  game.commit();
  return { ok: true, amount };
}

function discardBottle(bottleUid) {
  const bottle = game.getBottle(bottleUid);
  if (!bottle) return;
  game.removeBottle(bottleUid);
  game.notify(
    bottle.contents ? 'Bottle and contents discarded.' : 'Empty bottle discarded.',
    'amber',
    'BOTTLES'
  );
  game.commit();
}

function shipContract(contractId, bottleUid) {
  const contract = CONTRACTS[contractId];
  if (!contract) return { ok: false, reason: 'Unknown contract.' };
  const active = game.activeContract(contractId);
  if (!active) return { ok: false, reason: 'Contract is not active.' };
  const bottle = game.getBottle(bottleUid);
  if (!bottle) return { ok: false, reason: 'Selected bottle no longer exists.' };
  const result = validateShipment(contract, bottle);
  if (!result.ok) return { ok: false, reason: 'Shipment failed inspection.' };

  const beforeIds = game.state.contracts.completed.map((c) => c.id);
  const beforeAvailable = availableContracts(beforeIds).map((c) => c.id);

  const unlocked = Object.values(ITEMS)
    .filter((i) => i.unlock === contractId && (!i.family || i.family === i.id))
    .map((i) => i.name);

  game.removeBottle(bottleUid);
  game.completeContract(contractId, contract.reward);

  const afterIds = game.state.contracts.completed.map((c) => c.id);
  const newlyAvailable = availableContracts(afterIds).filter((c) => !beforeAvailable.includes(c.id));

  game.notify(`Contract #${contractId.slice(1)} shipped. ${formatMoney(contract.reward)} added to the budget.`, 'green', 'PAYMENT');
  return { ok: true, reward: contract.reward, unlocked, newlyAvailable };
}

function getTutorialSteps() {
  if (game.sandbox) return []; // the guide leads to the first contract
  const nodes = [...apparatus.nodes.values()];
  // Unpacked bottles leave the inventory, and the wash is used up once it is poured.
  const hasEthanol = (o) => (o.contents?.ethanol || 0) > 0;
  const inUse = {
    bottlePack: () => game.state.bottles.length > 0,
    ethanol60: () => nodes.some(hasEthanol) || game.state.bottles.some(hasEthanol),
  };
  const owned = (id) =>
    nodes.some((n) => baseId(n.itemId) === id) ||
    game.state.inventory.some((e) => baseId(e.itemId) === id && e.qty > 0) ||
    (game.state.heldItem && baseId(game.state.heldItem.itemId) === id) ||
    game.state.deliveries.some((d) => d.items.some((i) => baseId(i.itemId) === id)) ||
    !!inUse[id]?.();

  const c1Done = game.hasCompleted('c1');
  const kit = ['stillHead', 'liebigCondenser', 'receivingAdapter', 'receivingFlask100', 'ethanol60', 'bottlePack'].every(owned) || c1Done;
  const flask = nodes.find((n) => ['rbFlask250', 'rbFlask500'].includes(baseId(n.itemId))) || null;
  const path = flask ? sim.findDistillPath(flask.uid) : null;
  const assembled = !!(path && path.receiver && path.hasCondenser);
  // Distilling drains the flask, so ethanol in the receiver or a bottle also counts as poured.
  const charged = game.state.bottles.some(hasEthanol) || nodes.some(
    (n) => n.kind === 'vessel' && n.contents && n.contents.ethanol >= 1 && (n.def.role === 'receiver' || (n.contents.volume >= 150 && n.contents.ethanol >= 10))
  );
  const collected =
    nodes.some((n) => n.def.role === 'receiver' && n.contents && n.contents.volume >= 100) ||
    game.state.bottles.some((b) => b.contents && b.contents.volume >= 100 && b.contents.ethanol > 0.5);
  const labeled = game.state.bottles.some((b) => b.label) || c1Done;

  return [
    { label: 'Seat the 250 mL flask on the heating mantle', done: !!flask },
    { label: 'Order a still head, condenser, receiving adapter, 100 mL receiver, ethanol wash and bottle pack', done: kit },
    { label: 'Unpack the delivery in Inventory', done: game.state.stats.unpacked > 0 || c1Done },
    { label: 'Join flask, still head, condenser, adapter and receiver in that order', done: assembled || c1Done },
    { label: 'Pour at least 150 mL of ethanol wash into the flask', done: charged || c1Done },
    { label: 'Heat the mantle and collect at least 100 mL of distillate', done: collected || c1Done },
    { label: 'Fill a shipping bottle and apply a GHS label', done: labeled },
    { label: 'Ship Contract #1 and get paid', done: c1Done },
  ];
}

const ctx = {
  game,
  lab,
  apparatus,
  sim,
  switchTab,
  placeItem(itemId) {
    const node = apparatus.placeFromInventory(itemId);
    if (node) switchTab('bench');
  },
  getSelectedVessel,
  addReagentToSelected,
  fillBottle,
  discardBottle,
  openLabeler(bottleUid) {
    ui.labeler?.selectBottle(bottleUid);
    switchTab('labeler');
  },
  shipContract,
  getTutorialSteps,
};

/* ---------------- UI modules ---------------- */
/* ---------------- physical stations + first-person walk mode ---------------- */
const stations = createStations(lab, game, apparatus, ctx);
benchPanel = new BenchPanel(ctx);
const controls = apparatus.controls = new Controls(lab, game, apparatus);
ctx.controls = controls;
const fp = new FirstPersonController(lab, game, ctx, stations);
lab.stations = stations;
lab.interactables = [];
ctx.stations = stations;
ctx.fp = fp;

ui.store = createStoreUI(game, ctx);
ui.inventory = createInventoryUI(game, ctx);
ui.contracts = createContractsUI(game, ctx);
ui.labeler = createLabelerUI(game, ctx);

/* ---------------- toasts ---------------- */
const TOAST_TITLES = { amber: 'Notice', red: 'Alert' };
const toastTitle = (s) => (s === 'UV-VIS' ? 'UV-Vis' : s.charAt(0) + s.slice(1).toLowerCase());
function showToast({ message, kind = 'info', title = '' }) {
  if (!toastsEl) return;
  const t = document.createElement('div');
  t.className = `toast ${kind}`;
  const titleEl = document.createElement('div');
  titleEl.className = 'toast-title';
  titleEl.textContent = title ? toastTitle(title) : TOAST_TITLES[kind] || 'Lab';
  const msgEl = document.createElement('div');
  msgEl.className = 'toast-msg';
  msgEl.textContent = message;
  t.append(titleEl, msgEl);
  toastsEl.appendChild(t);
  while (toastsEl.children.length > 3) toastsEl.firstElementChild.remove();
  setTimeout(() => {
    t.classList.add('out');
    setTimeout(() => t.remove(), 350);
  }, 4200);
}

/* ---------------- header + live countdowns ---------------- */
function updateHeader() {
  const s = game.state;
  elLabName.textContent = s.name;
  elBudget.textContent = game.sandbox ? 'No limit' : formatMoney(s.budget);
  elClock.textContent = game.clockLabel();
  elDeliveries.textContent = String(s.deliveries.length);
  elContracts.textContent = String(s.contracts.completed.length);

  const cartCount = Object.values(s.cart || {}).reduce((a, b) => a + (Number(b) || 0), 0);
  badgeCart.hidden = cartCount <= 0;
  badgeCart.textContent = String(cartCount);

  const arrivedCount = s.deliveries.filter((d) => s.clock >= d.eta).length;
  badgeDeliveries.hidden = s.deliveries.length <= 0;
  badgeDeliveries.textContent = arrivedCount > 0 ? String(arrivedCount) : String(s.deliveries.length);
  badgeDeliveries.classList.toggle('attention', arrivedCount > 0);

  badgeContracts.hidden = s.contracts.active.length <= 0;
  badgeContracts.textContent = String(s.contracts.active.length);
}

function updateLiveTexts() {
  const clock = game.state.clock;
  document.querySelectorAll('[data-eta]').forEach((el) => {
    const eta = Number(el.dataset.eta);
    const remaining = eta - clock;
    el.textContent = remaining <= 0 ? 'Ready to unpack' : `Arrives in ${Math.ceil(remaining)} lab min`;
  });
  document.querySelectorAll('[data-deadline]').forEach((el) => {
    const deadline = Number(el.dataset.deadline);
    el.textContent = game.deadlineLabel(deadline);
    const remaining = deadline - clock;
    el.classList.toggle('urgent', remaining > 0 && remaining < 6 * 60);
  });
}

/* ---------------- game events ---------------- */
game.subscribe((type, payload) => {
  if (type === 'toast') {
    showToast(payload);
    return;
  }
  if (type !== 'change') return;
  updateHeader();
  benchPanel?.refresh();
  if (current.view === 'store') ui.store?.render();
  else if (current.view === 'inventory') ui.inventory?.render();
  else if (current.view === 'contracts') ui.contracts?.render();
  else if (current.view === 'labeler') ui.labeler?.render();
});

/* ---------------- tabs ---------------- */
elTabs.addEventListener('click', (e) => {
  const btn = e.target.closest('.tab[data-view]');
  if (!btn) return;
  switchTab(btn.dataset.view);
});

/* ---------------- play screen and saved labs ---------------- */
/** Put a lab into the scene. The stations are there already: glassware saved on the balance needs its pan to stand on. */
function loadLab({ key, state }) {
  game.key = key;
  game.state = state;
  toastsEl.replaceChildren(); // messages about the lab before
  document.body.classList.toggle('sandbox', game.sandbox);
  fp.reset();
  apparatus.loadFromState(state.placements, state.connections);
  stations.reset();
  sim._lastNotice.clear(); // this lab has its own clock, so old notice times would mute warnings
  fp.restoreHeldItem();
  benchPanel.refresh(true);
  updateHeader();
}

/** What the play screen shows behind it: the lab that Continue opens, or a new one. */
function loadLastLab() {
  if (!listSaves().some((s) => s.state && tryLoad(s))) loadLab({ key: null, state: createInitialState() });
}

/** Load a saved lab; false if it can be read but not built. Its save is left alone. */
function tryLoad(save) {
  try {
    loadLab(save);
    return true;
  } catch (err) {
    console.warn('[CHEMWORKS] Could not open the lab', err);
    return false;
  }
}

function setPlaying(on) {
  game.playing = on;
  document.body.classList.toggle('at-start', !on);
  $('app').inert = !on;
  switchTab('bench');
}

function playLab(save) {
  // The loaded lab may be ahead of its save if the storage was full.
  if (save.key !== game.key && !tryLoad(save)) {
    loadLastLab();
    game.notify(`${save.state.name} could not be opened. Its save was not changed.`, 'red', 'SAVES');
    return;
  }
  setPlaying(true);
  game.save();
}

function startLab(mode) {
  loadLab({ key: freeKey(), state: createInitialState({ name: nextName(mode), mode }) });
  setPlaying(true);
  game.save();
  game.notify(game.sandbox ? 'Everything in the store is free. Take what you need.' : 'You have the starter kit and a $500 budget.', 'amber', 'NEW LAB');
}

function openMenu() {
  apparatus.syncToState(true);
  setPlaying(false);
  start.render();
}

const start = createStartScreen(game, {
  play: playLab,
  start: startLab,
  renamed(save, name) {
    if (save.key === game.key) game.state.name = name;
  },
  deleted(save) {
    if (save.key === game.key) loadLastLab();
  },
});
$('btn-menu').addEventListener('click', openMenu);
$('btn-save-copy').addEventListener('click', () => {
  apparatus.syncToState(true);
  start.askCopy(game.state);
});

/* ---------------- boot ---------------- */
loadLastLab();
setPlaying(false);
start.render();
// ?play skips the play screen, for the test scripts and for development.
if (new URLSearchParams(location.search).has('play')) {
  if (!game.key) game.key = freeKey();
  setPlaying(true);
}

let uiTimer = 0;
let saveTimer = 0;
let lastT = 0;

lab.start((dt, t) => {
  lastT = t;
  apparatus.tick(dt, t);
  stations.update(dt, t);
  controls.update(dt);
  if (!game.playing) return;
  game.tickClock(dt);
  sim.tick(dt);
  fp.update(dt, t);
  benchPanel?.update(dt);

  uiTimer += dt;
  saveTimer += dt;
  if (uiTimer >= 0.25) {
    uiTimer = 0;
    updateHeader();
    updateLiveTexts();
  }
  if (saveTimer >= 8) {
    saveTimer = 0;
    game.save();
  }
});

window.addEventListener('beforeunload', () => {
  try {
    apparatus.syncToState(false);
    game.save();
  } catch (err) {
    console.warn('[CHEMWORKS] save on unload failed', err);
  }
});

/* Debug / automation handle (harmless in production, used for smoke tests) */
window.CHEMWORKS = {
  version: '0.1.0',
  game,
  lab,
  apparatus,
  sim,
  ctx,
  ui,
  fp,
  stations,
  controls,
  ITEMS,
  CONTRACTS,
  switchTab,
  refresh() {
    updateHeader();
    updateLiveTexts();
    benchPanel?.refresh(true);
    if (current.view !== 'bench') switchTab(current.view);
  },
};
