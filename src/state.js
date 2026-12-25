import { emptyContents } from './sim/chemistry.js';
import { ITEMS } from './data/catalog.js';
import { GLASS_SCALE } from './data/glassDims.js';
import { looseClamp } from './scene/clamping.js';
import { isSupport, seatHeight } from './scene/seating.js';

export const SAVE_KEY = 'chemworks.save.v1';
export const START_MINUTE = 8 * 60; // lab opens at 08:00 on day 1
export const MINUTES_PER_SECOND = 1; // 1 real second = 1 lab minute

export function uid(prefix = 'id') {
  return `${prefix}-${Date.now().toString(36).slice(-4)}${Math.random().toString(36).slice(2, 6)}`;
}

/** A new lab. mode 'contracts' is the game with money and deadlines; 'sandbox' has neither. */
export function createInitialState({ name = 'My lab', mode = 'contracts' } = {}) {
  return {
    version: 1,
    name,
    mode,
    savedAt: null,
    budget: 500,
    clock: 0, // minutes since 08:00 day 1
    inventory: [
      { uid: uid('inv'), itemId: 'water', qty: 2000 },
      { uid: uid('inv'), itemId: 'erlenmeyer250', qty: 1 },
    ],
    bottles: [],
    cart: {},
    deliveries: [],
    placements: [
      {
        uid: 'node-mantle-1',
        itemId: 'heatingMantle',
        position: [-0.62, 0, 0.08],
        quaternion: [0, 0, 0, 1],
        contents: null,
        mantle: { on: false, power: 0.75 },
      },
      {
        uid: 'node-flask-1',
        itemId: 'rbFlask250',
        position: [-0.62, seatHeight('mantle', 'rbFlask250'), 0.08],
        quaternion: [0, 0, 0, 1],
        contents: emptyContents(),
        mantle: null,
      },
      ...starterStand(),
    ],
    connections: [],
    heldItem: null, // glassware/hardware in the player's hands: { itemId, contents, burette, clamps }
    contracts: {
      active: [],
      completed: [],
      failed: [],
    },
    stats: {
      orders: 0,
      unpacked: 0,
      distillations: 0,
      shipments: 0,
      spills: 0,
    },
    glasswareRev: GLASSWARE_REV,
    createdAt: Date.now(),
  };
}

/** The stand every lab starts with, at the back left of the bench, with two clamps on it. */
function starterStand(size = 1) {
  const clamp = (height) => ({ ...looseClamp(), stand: 'node-stand-1', height: height * size, reach: looseClamp().reach * size });
  const at = { position: [-1.2, 0, -0.36], quaternion: [0, 0, 0, 1], contents: null };
  return [
    { uid: 'node-stand-1', itemId: 'retortStand', ...at },
    { uid: 'node-clamp-1', itemId: 'clamp', ...at, clamp: clamp(0.31) },
    { uid: 'node-clamp-2', itemId: 'clamp', ...at, clamp: clamp(0.5) },
  ];
}

/**
 * Up to revision 2 the stand on the bench was scenery and clamps were part of a
 * bought stand. Put the real one there, and hand out the clamps of owned stands.
 */
function addStandAndClamps(s) {
  const isStand = (e) => ITEMS[e?.itemId]?.kind === 'stand';
  const owned =
    (s.inventory || []).filter(isStand).reduce((n, e) => n + e.qty, 0) + [...(s.placements || []), s.heldItem].filter(isStand).length;
  if (owned) s.inventory = [...(s.inventory || []), { uid: uid('inv'), itemId: 'clamp', qty: owned * 2 }];
  s.placements = [...(s.placements || []), ...starterStand(1 / GLASS_SCALE)]; // shrinkGlassware() follows
}

/** Raised when the bench models change, so older saves are refitted once. */
const GLASSWARE_REV = 4;
const OLD_SEAT = { mantle: 0.14, jack: 0.46 };

/**
 * Refit a save made before the full-size glassware: seat vessels at the new
 * heights and put a receiving adapter into every condenser-to-receiver joint.
 * A save that owns a condenser gets one adapter even if nothing was connected.
 */
function refitGlassware(s) {
  const kindOf = (itemId) => ITEMS[itemId]?.kind;
  const placed = s.placements || (s.placements = []);
  const byUid = new Map(placed.map((p) => [p.uid, p]));

  for (const support of placed.filter((p) => isSupport(kindOf(p.itemId)))) {
    const kind = kindOf(support.itemId);
    const [sx, sy, sz] = support.position;
    const reach = (v) => Math.hypot(v.position[0] - sx, v.position[2] - sz);
    const vessel = placed
      .filter((v) => kindOf(v.itemId) === 'vessel' && reach(v) < 0.42 && Math.abs(v.position[1] - sy - OLD_SEAT[kind]) < 0.08)
      .sort((a, b) => reach(a) - reach(b))[0];
    if (vessel) vessel.position = [sx, sy + seatHeight(kind, vessel.itemId) / GLASS_SCALE, sz]; // shrinkGlassware() follows
  }

  const slopes = (end) => {
    const kind = kindOf(byUid.get(end.uid)?.itemId);
    return (kind === 'condenser' && end.port === 'cone-out') || (kind === 'stillHead' && end.port === 'cone-side');
  };
  const isVessel = (end) => kindOf(byUid.get(end.uid)?.itemId) === 'vessel';
  let fitted = 0;
  s.connections = (s.connections || []).flatMap((c) => {
    const [cone, flask] = slopes(c.a) && isVessel(c.b) ? [c.a, c.b] : slopes(c.b) && isVessel(c.a) ? [c.b, c.a] : [];
    if (!cone) return [c];
    fitted += 1;
    const adapter = {
      uid: uid('node-adapter'),
      itemId: 'receivingAdapter',
      position: [...byUid.get(flask.uid).position],
      quaternion: [0, 0, 0, 1],
      contents: null,
    };
    placed.push(adapter);
    return [
      { id: uid('conn'), a: { ...cone }, b: { uid: adapter.uid, port: 'socket-in' } },
      { id: uid('conn'), a: { uid: adapter.uid, port: 'cone-out' }, b: { ...flask } },
    ];
  });

  const owned = [
    ...(s.inventory || []).filter((e) => e.qty > 0),
    ...placed,
    ...(s.deliveries || []).flatMap((d) => d.items || []),
    ...(s.heldItem ? [s.heldItem] : []),
  ];
  if (!fitted && owned.some((e) => kindOf(e.itemId) === 'condenser')) {
    s.inventory = [...(s.inventory || []), { uid: uid('inv'), itemId: 'receivingAdapter', qty: 1 }];
  }

  // Only a still ever fills a receiver, so what is in one was distilled here.
  for (const e of [...placed, s.heldItem]) {
    if (e?.contents && ITEMS[e.itemId]?.role === 'receiver' && e.contents.distilled == null) e.contents.distilled = e.contents.ethanol || 0;
  }
}

/**
 * Up to revision 3 glassware was drawn twice as big. Shrink each setup around its
 * mantle or stand; loose pieces only change size. A placement that cannot be read
 * is left for the loader to report.
 */
function shrinkGlassware(s) {
  const placed = (s.placements || []).filter((p) => Array.isArray(p?.position));
  const kindOf = (p) => ITEMS[p.itemId]?.kind;
  const setup = new Map(placed.map((p) => [p.uid, new Set([p])]));
  const join = (a, b) => {
    const [x, y] = [setup.get(a), setup.get(b)];
    if (!x || !y || x === y) return;
    for (const p of y) setup.set(p.uid, x.add(p));
  };
  for (const c of s.connections || []) join(c?.a?.uid, c?.b?.uid);
  for (const p of placed) {
    if (p.clamp) {
      join(p.clamp.stand, p.uid);
      join(p.clamp.grip, p.uid);
      p.clamp.height *= GLASS_SCALE;
      p.clamp.reach *= GLASS_SCALE;
    }
    if (p.jack) p.jack.height *= GLASS_SCALE;
    if (!isSupport(kindOf(p))) continue;
    for (const v of placed) {
      if (kindOf(v) === 'vessel' && Math.hypot(v.position[0] - p.position[0], v.position[2] - p.position[2]) < 0.06) join(p.uid, v.uid);
    }
  }
  for (const members of new Set(setup.values())) {
    const all = [...members];
    const [x0, , z0] = (all.find((p) => kindOf(p) === 'mantle') || all.find((p) => kindOf(p) === 'stand') || all[0]).position;
    for (const p of all) {
      const [x, y, z] = p.position;
      p.position = [x0 + (x - x0) * GLASS_SCALE, y * GLASS_SCALE, z0 + (z - z0) * GLASS_SCALE];
    }
  }
  for (const c of s.heldItem?.clamps || []) c.height *= GLASS_SCALE;
}

/** Turn the text of a save into a state, refitting saves from older versions. Throws if it cannot be read. */
export function parseSave(raw) {
  const parsed = JSON.parse(raw);
  if (parsed?.version !== 1) throw new Error(`Unknown save version: ${parsed?.version}`);
  const rev = parsed.glasswareRev || 1;
  if (rev < 2) refitGlassware(parsed);
  if (rev < 3) addStandAndClamps(parsed);
  if (rev < 4) shrinkGlassware(parsed);
  parsed.glasswareRev = GLASSWARE_REV;
  // Merge in any newly added top-level fields without losing the save.
  const base = createInitialState();
  return {
    ...base,
    ...parsed,
    contracts: { ...base.contracts, ...(parsed.contracts || {}) },
    stats: { ...base.stats, ...(parsed.stats || {}) },
  };
}

export class Game {
  constructor(state) {
    this.state = state;
    this.key = null; // where this lab is saved
    this.playing = false; // on the play screen time stands still and nothing is saved
    this.saveFailed = false;
    this.listeners = new Set();
  }

  /** Free play: nothing costs money, everything is unlocked, and there are no contracts. */
  get sandbox() {
    return this.state.mode === 'sandbox';
  }

  subscribe(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  emit(type = 'change', payload = {}) {
    for (const fn of this.listeners) {
      try {
        fn(type, payload);
      } catch (err) {
        console.error('[CHEMWORKS] UI listener error', err);
      }
    }
  }

  notify(message, kind = 'info', title = '') {
    this.emit('toast', { message, kind, title });
  }

  save() {
    if (!this.playing) return;
    this.state.savedAt = Date.now();
    try {
      localStorage.setItem(this.key, JSON.stringify(this.state));
      this.saveFailed = false;
    } catch (err) {
      console.warn('[CHEMWORKS] Could not persist save', err);
      if (!this.saveFailed) this.notify('This lab could not be saved. Delete a saved lab in the menu to make room.', 'red', 'SAVES');
      this.saveFailed = true;
    }
  }

  commit(save = true) {
    if (save) this.save();
    this.emit('change');
  }

  /* ---------------- money / inventory ---------------- */
  spend(amount) {
    if (amount < 0 || this.state.budget < amount) return false;
    this.state.budget -= amount;
    return true;
  }

  addInventory(itemId, qty) {
    if (!qty) return;
    const entry = this.state.inventory.find((e) => e.itemId === itemId);
    if (entry) entry.qty += qty;
    else this.state.inventory.push({ uid: uid('inv'), itemId, qty });
  }

  inventoryQty(itemId) {
    const entry = this.state.inventory.find((e) => e.itemId === itemId);
    return entry ? entry.qty : 0;
  }

  removeInventory(itemId, qty) {
    const idx = this.state.inventory.findIndex((e) => e.itemId === itemId);
    if (idx < 0) return false;
    const entry = this.state.inventory[idx];
    if (entry.qty + 1e-9 < qty) return false;
    entry.qty -= qty;
    if (entry.qty <= 1e-9) this.state.inventory.splice(idx, 1);
    return true;
  }

  /** Put store packs into the lab. Reagents are stocked in measured units (mL / g); one pack holds `pack` of them. */
  stockPacks(itemId, qty) {
    const def = ITEMS[itemId];
    if (itemId === 'bottlePack') {
      for (let i = 0; i < qty * (def?.pack || 1); i++) this.addBottle();
      return;
    }
    this.addInventory(itemId, def?.kind === 'reagent' ? qty * (def.pack || 1) : qty);
    for (const [id, n] of Object.entries(def?.includes || {})) this.addInventory(id, n * qty);
  }

  /* ---------------- bottles ---------------- */
  addBottle() {
    const bottle = {
      uid: uid('bottle'),
      itemId: 'bottlePack',
      contents: null,
      label: null,
      filledAt: null,
    };
    this.state.bottles.push(bottle);
    return bottle;
  }

  getBottle(uidValue) {
    return this.state.bottles.find((b) => b.uid === uidValue) || null;
  }

  removeBottle(uidValue) {
    const idx = this.state.bottles.findIndex((b) => b.uid === uidValue);
    if (idx >= 0) this.state.bottles.splice(idx, 1);
  }

  /* ---------------- deliveries ---------------- */
  queueDelivery(items, minutes = 15) {
    const delivery = {
      id: uid('del'),
      items: items.map((i) => ({ itemId: i.itemId, qty: i.qty })),
      orderedAt: this.state.clock,
      eta: this.state.clock + minutes,
      arrived: false,
    };
    this.state.deliveries.push(delivery);
    this.state.stats.orders += 1;
    return delivery;
  }

  unpackDelivery(id) {
    const idx = this.state.deliveries.findIndex((d) => d.id === id);
    if (idx < 0) return false;
    const delivery = this.state.deliveries[idx];
    if (this.state.clock < delivery.eta) return false;
    for (const line of delivery.items) this.stockPacks(line.itemId, line.qty);
    this.state.deliveries.splice(idx, 1);
    this.state.stats.unpacked += 1;
    this.notify('Delivery unpacked. The items are in Inventory.', 'green', 'LOGISTICS');
    this.commit();
    return true;
  }

  /* ---------------- clock / contracts ---------------- */
  tickClock(dtSeconds) {
    this.state.clock += dtSeconds * MINUTES_PER_SECOND;
    for (const d of this.state.deliveries) {
      if (!d.arrived && this.state.clock >= d.eta) {
        d.arrived = true;
        this.notify('A delivery has arrived and can be unpacked.', 'cyan', 'LOGISTICS');
        this.emit('change');
      }
    }
    const active = this.state.contracts.active;
    for (let i = active.length - 1; i >= 0; i--) {
      const a = active[i];
      if (this.state.clock > a.deadline) {
        active.splice(i, 1);
        this.state.contracts.failed.push({ id: a.id, at: this.state.clock });
        this.notify(`Contract #${a.id.slice(1)} passed its deadline. You can accept it again in Contracts.`, 'red', 'CONTRACT EXPIRED');
        this.commit();
      }
    }
  }

  acceptContract(contract) {
    if (this.state.contracts.active.some((a) => a.id === contract.id)) return false;
    if (this.hasCompleted(contract.id)) return false;
    this.state.contracts.active.push({
      id: contract.id,
      acceptedAt: this.state.clock,
      deadline: this.state.clock + contract.deadlineHours * 60,
    });
    this.notify(`${contract.company} contract accepted. Ship it within ${contract.deadlineHours} lab hours.`, 'amber', 'CONTRACT ACTIVE');
    this.commit();
    return true;
  }

  activeContract(id) {
    return this.state.contracts.active.find((a) => a.id === id) || null;
  }

  hasCompleted(id) {
    return this.state.contracts.completed.some((c) => c.id === id);
  }

  completeContract(id, reward) {
    const idx = this.state.contracts.active.findIndex((a) => a.id === id);
    if (idx >= 0) this.state.contracts.active.splice(idx, 1);
    this.state.contracts.completed.push({ id, at: this.state.clock });
    this.state.budget += reward;
    this.state.stats.shipments += 1;
    this.commit();
  }

  isUnlocked(item) {
    if (!item || !item.unlock || this.sandbox) return true;
    return this.hasCompleted(item.unlock);
  }

  /* ---------------- display helpers ---------------- */
  clockLabel() {
    return clockLabel(this.state.clock);
  }

  deadlineLabel(deadline) {
    const remaining = deadline - this.state.clock;
    if (remaining <= 0) return 'Expired';
    const h = Math.floor(remaining / 60);
    const m = Math.floor(remaining % 60);
    if (h >= 24) {
      const d = Math.floor(h / 24);
      return `${d}d ${h % 24}h left`;
    }
    return `${h}h ${String(m).padStart(2, '0')}m left`;
  }
}

export function clockLabel(clock) {
  const total = START_MINUTE + clock;
  const day = Math.floor(total / 1440) + 1;
  const mins = Math.floor(total % 1440);
  const hh = String(Math.floor(mins / 60)).padStart(2, '0');
  const mm = String(Math.floor(mins % 60)).padStart(2, '0');
  return `Day ${day}, ${hh}:${mm}`;
}

export function formatMoney(n) {
  return `$${Math.round(n).toLocaleString('en-US')}`;
}
