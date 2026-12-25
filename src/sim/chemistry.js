import { ITEMS, REAGENT_COMPOSITION, PRODUCTS } from '../data/catalog.js';

export const AMBIENT = 22;
export const MOLAR_MASS = { ethanol: 46.07, water: 18.015, cuso4: 249.69 };

const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

export function emptyContents() {
  return {
    volume: 0,
    water: 0,
    ethanol: 0,
    hcl: 0,
    naoh: 0,
    cuso4: 0,
    salt: 0,
    distilled: 0, // mL of the ethanol that was distilled in this lab
    denaturant: 0, // mL of methanol from denatured ethanol
    indicator: false,
    temp: AMBIENT,
    pressure: 0,
  };
}

export function cloneContents(c) {
  return { ...emptyContents(), ...(c || {}) };
}

/** Acid + base react instantly; salt is tracked for product identification. */
export function neutralize(c) {
  if (!c) return 0;
  const n = Math.min(c.hcl, c.naoh);
  if (n > 1e-9) {
    c.hcl -= n;
    c.naoh -= n;
    c.salt += n;
    // Heat of neutralization: ~57 kJ/mol.
    const heat = n * 57000;
    const capacity = Math.max(1, c.volume) * 4.18;
    c.temp = clamp(c.temp + heat / capacity, AMBIENT, 120);
  }
  return n;
}

export function computePH(c) {
  if (!c) return 7;
  const liters = Math.max(c.volume, 1) / 1000;
  if (c.hcl > 1e-9) return clamp(-Math.log10(c.hcl / liters), 0, 7);
  if (c.naoh > 1e-9) return clamp(14 + Math.log10(c.naoh / liters), 7, 14);
  if (c.cuso4 > 1e-9) return 4.5;
  return 7;
}

export function ethanolPurity(c) {
  const total = c.ethanol + c.water + (c.denaturant || 0);
  return total > 1e-9 ? (c.ethanol / total) * 100 : 0;
}

export function concentration(c, species) {
  if (!c || c.volume <= 0) return 0;
  return c[species] / (c.volume / 1000);
}

export function boilingPoint(c) {
  if (!c) return 100;
  const total = c.ethanol + c.water;
  const ef = total > 1e-9 ? c.ethanol / total : 0;
  if (ef < 0.005) return 100;
  return 100 - 22 * Math.pow(Math.min(ef, 0.96), 0.7);
}

/** Vapour ethanol volume fraction, enriched by relative volatility. */
export function vaporEthanolFraction(c, hasColumn = false) {
  const total = c.ethanol + c.water;
  if (total <= 1e-9) return 0;
  const xMol = c.ethanol / MOLAR_MASS.ethanol / (c.ethanol / MOLAR_MASS.ethanol + c.water / MOLAR_MASS.water);
  const alpha = hasColumn ? 7.5 : 4.0;
  const yMol = (xMol * alpha) / (1 + xMol * (alpha - 1));
  const yVol = (yMol * MOLAR_MASS.ethanol) / (yMol * MOLAR_MASS.ethanol + (1 - yMol) * MOLAR_MASS.water);
  return clamp(yVol, 0, 0.985);
}

export function identifyContents(c) {
  if (!c || c.volume <= 0.01) return null;
  if (c.ethanol > 0.5 && ethanolPurity(c) > 10) return 'ethanol';
  if (c.cuso4 > 1e-6) return 'cuso4';
  if (c.hcl > 1e-6) return 'hcl';
  if (c.naoh > 1e-6) return 'naoh';
  if (c.salt > 1e-6) return 'nacl';
  return 'water';
}

export function solutionColor(c, pH = computePH(c)) {
  if (!c) return '#cfe9ff';
  if (c.cuso4 > 1e-6) {
    const conc = concentration(c, 'cuso4');
    const t = clamp(conc / 0.7, 0.08, 1);
    // pale blue → deep copper blue
    const from = [176, 221, 255];
    const to = [10, 74, 190];
    const rgb = from.map((v, i) => Math.round(v + (to[i] - v) * t));
    return `rgb(${rgb[0]}, ${rgb[1]}, ${rgb[2]})`;
  }
  if (c.indicator && pH > 8.2) return '#d63d9e';
  return '#cfe9ff';
}

/**
 * UV-Vis reading at 540 nm (Beer-Lambert, 1 cm cuvette): depends on the
 * concentration, never on the volume. The copper factor is a game value, chosen
 * so contract #3's 0.50 M solution reads 0.72; the detector tops out at 3.
 */
export const absorbance540 = (c) => absorbance(c, 540);

/** The same at any wavelength: copper(II) absorbs most near 810 nm, pink phenolphthalein near 553 nm. */
export function absorbance(c, nm) {
  const BLANK = 0.02;
  const COPPER_PER_MOLAR = 1.4;
  const INDICATOR = 0.14;
  const band = (peak, width) => Math.exp(((540 - peak) ** 2 - (nm - peak) ** 2) / (2 * width ** 2)); // 1 at 540 nm
  return Math.min(3, BLANK + COPPER_PER_MOLAR * band(810, 140) * concentration(c, 'cuso4') + (c.indicator ? INDICATOR * band(553, 32) : 0));
}

export function analyzeContents(c) {
  if (!c) return null;
  const pH = computePH(c);
  const key = identifyContents(c);
  return {
    volume: c.volume,
    temp: c.temp,
    pH,
    purity: ethanolPurity(c),
    hclConc: concentration(c, 'hcl'),
    naohConc: concentration(c, 'naoh'),
    cuso4Conc: concentration(c, 'cuso4'),
    salt: c.salt,
    indicator: !!c.indicator,
    productKey: key,
    product: key ? PRODUCTS[key] || null : null,
    color: solutionColor(c, pH),
    boilingPoint: boilingPoint(c),
    pressure: c.pressure,
  };
}

/**
 * Add a reagent (by catalog id) to vessel contents.
 * Returns { ok, added, reason }.
 */
export function addReagent(c, reagentId, amount, capacity = Infinity) {
  const item = ITEMS[reagentId];
  const comp = REAGENT_COMPOSITION[reagentId];
  if (!item || !comp) return { ok: false, added: 0, reason: 'Unknown reagent.' };
  const amt = Number(amount);
  if (!Number.isFinite(amt) || amt <= 0) return { ok: false, added: 0, reason: 'Enter a positive amount.' };

  if (comp.unit === 'mL') {
    const headspace = capacity - c.volume;
    if (headspace <= 0.01) return { ok: false, added: 0, reason: 'Vessel is full.' };
    if (amt > headspace + 0.01) {
      return { ok: false, added: 0, reason: `Only ${headspace.toFixed(0)} mL of headspace left.` };
    }
  }

  if (comp.water) c.water += comp.water * amt;
  if (comp.ethanol) c.ethanol += comp.ethanol * amt;
  if (comp.denaturant) c.denaturant = (c.denaturant || 0) + comp.denaturant * amt;
  if (comp.hcl) c.hcl += comp.hcl * amt;
  if (comp.naoh) c.naoh += comp.naoh * amt;
  if (comp.cuso4) c.cuso4 += comp.cuso4 * amt;
  if (comp.indicator) c.indicator = true;
  if (comp.unit === 'mL') c.volume += amt;

  // A little thermal mixing: cold reagent nudges the vessel toward ambient.
  if (comp.unit === 'mL' && c.volume > 0) {
    const oldVol = c.volume - amt;
    c.temp = (c.temp * Math.max(0, oldVol) + AMBIENT * amt) / Math.max(1e-6, c.volume);
  }

  neutralize(c);
  c.pressure = Math.max(0, c.pressure - 0.05);
  return { ok: true, added: amt, reason: '' };
}

export function emptyVessel(c) {
  const vol = c.volume;
  Object.assign(c, emptyContents());
  return vol;
}

/** Transfer up to `capacity` mL from vessel contents into a shipping bottle. */
export function fillBottleFromVessel(vesselContents, bottle, capacity = 250) {
  const src = vesselContents;
  if (!src || src.volume <= 0.05) return 0;
  const amount = Math.min(src.volume, capacity);
  const frac = amount / src.volume;
  const out = emptyContents();
  out.volume = amount;
  for (const key of ['water', 'ethanol', 'hcl', 'naoh', 'cuso4', 'salt', 'distilled', 'denaturant']) {
    out[key] = (src[key] || 0) * frac;
    src[key] = (src[key] || 0) - out[key];
  }
  out.indicator = !!src.indicator;
  out.temp = AMBIENT;
  src.volume -= amount;
  if (src.volume <= 0.01) {
    src.temp = AMBIENT;
  }
  bottle.contents = out;
  bottle.label = null;
  return amount;
}

/* ------------------------------------------------------------------ */
/*  Simulation                                                         */
/* ------------------------------------------------------------------ */

export class ChemistrySim {
  constructor(apparatus, game) {
    this.apparatus = apparatus;
    this.game = game;
    this._lastNotice = new Map();
    this._lastReceiverWarn = 0;
  }

  notice(key, message, kind = 'amber', title = 'LAB') {
    const now = this.game.state.clock;
    const last = this._lastNotice.get(key) ?? -999;
    if (now - last < 6) return;
    this._lastNotice.set(key, now);
    this.game.notify(message, kind, title);
  }

  mantleUnder(node) {
    return this.apparatus.mantleUnder(node);
  }

  isPortConnected(uidValue, portId) {
    return this.apparatus.connections.some(
      (c) => (c.a.uid === uidValue && c.a.port === portId) || (c.b.uid === uidValue && c.b.port === portId)
    );
  }

  isSealed(node) {
    if (!node) return false;
    for (const uidValue of node.assembly) {
      const n = this.apparatus.nodes.get(uidValue);
      if (!n) continue;
      if (['beaker', 'erlenmeyer', 'receiver', 'burette'].includes(n.kind)) return false;
      if (n.def?.role === 'receiver') return false;
      if (n.kind === 'vessel' && !n.ports.length) return false; // no joints: open top (beaker)
      if (n.ports.some((p) => !this.isPortConnected(n.uid, p.id))) return false;
    }
    return true;
  }

  findDistillPath(startUid) {
    const adj = new Map();
    for (const c of this.apparatus.connections) {
      if (!adj.has(c.a.uid)) adj.set(c.a.uid, []);
      if (!adj.has(c.b.uid)) adj.set(c.b.uid, []);
      adj.get(c.a.uid).push(c.b.uid);
      adj.get(c.b.uid).push(c.a.uid);
    }
    const queue = [{ uid: startUid, condenser: false, column: false }];
    const seen = new Set([startUid]);
    while (queue.length) {
      const cur = queue.shift();
      const node = this.apparatus.nodes.get(cur.uid);
      if (!node) continue;
      if (node.uid !== startUid && node.def?.role === 'receiver') {
        return { receiver: node, hasCondenser: cur.condenser, hasColumn: cur.column };
      }
      for (const nextUid of adj.get(cur.uid) || []) {
        if (seen.has(nextUid)) continue;
        seen.add(nextUid);
        const next = this.apparatus.nodes.get(nextUid);
        if (!next) continue;
        queue.push({
          uid: nextUid,
          condenser: cur.condenser || next.kind === 'condenser',
          column: cur.column || next.kind === 'column',
        });
      }
    }
    return null;
  }

  popStopper(node) {
    const stoppers = [];
    for (const uidValue of node.assembly) {
      const n = this.apparatus.nodes.get(uidValue);
      if (n && n.kind === 'stopper') stoppers.push(n);
    }
    for (const s of stoppers) this.apparatus.disconnectNode(s.uid);
    if (stoppers.length) {
      this.game.notify('The stopper popped out with a sharp hiss. Do not heat sealed glassware.', 'red', 'OVERPRESSURE');
      node.contents.pressure = 0;
      this.game.commit();
    }
  }

  tick(dt) {
    this.runBurettes(dt);
    const nodes = [...this.apparatus.nodes.values()];
    for (const node of nodes) node.condensing = false;
    for (const node of nodes) {
      if (node.kind !== 'vessel' || !node.contents) continue;
      const c = node.contents;
      const mantle = this.mantleUnder(node);
      const heating = !!(mantle && mantle.mantle?.on && c.volume > 0.2);

      if (heating) {
        const power = mantle.mantle.power ?? 0.7;
        const target = AMBIENT + 150 * power;
        c.temp += (target - c.temp) * 0.12 * dt;
      } else {
        c.temp += (AMBIENT - c.temp) * 0.06 * dt;
      }
      c.temp = clamp(c.temp, AMBIENT, 350);

      const bp = boilingPoint(c);
      const boiling = heating && c.temp >= bp - 0.4 && c.volume > 1;
      node.boiling = boiling;
      node.bp = bp;

      if (boiling) {
        const path = this.findDistillPath(node.uid);
        if (path && path.receiver) {
          if (!path.hasCondenser) {
            this.notice(`no-cond-${node.uid}`, 'Vapours are escaping. Fit a Liebig condenser between the still head and the receiving adapter.', 'red', 'VAPOUR LEAK');
          } else {
            const rec = path.receiver;
            const headspace = rec.capacity - rec.contents.volume;
            if (headspace < 0.5) {
              this.notice('receiver-full', 'The receiving flask is full. Swap it before continuing.', 'amber', 'RECEIVER FULL');
            } else {
              const rate = Math.min(2.8, 0.5 + Math.max(0, c.temp - bp) * 1.8);
              let transfer = Math.min(rate * dt, c.volume, headspace);
              const y = vaporEthanolFraction(c, path.hasColumn);
              // Methanol boils below ethanol, so it leaves the flask 1.5 times as fast.
              const denaturant = c.denaturant || 0;
              const k = c.ethanol > 1e-9 ? (1.5 * denaturant) / c.ethanol : 0;
              const ethOut = Math.min(c.ethanol, (transfer * y) / (1 + k));
              const denOut = Math.min(denaturant, ethOut * k);
              const waterOut = Math.min(c.water, transfer - ethOut - denOut);
              transfer = Math.max(0.0001, ethOut + denOut + waterOut);
              c.distilled *= c.ethanol > 1e-9 ? Math.max(0, 1 - ethOut / c.ethanol) : 0;
              c.ethanol = Math.max(0, c.ethanol - ethOut);
              c.water = Math.max(0, c.water - waterOut);
              c.denaturant = denaturant - denOut;
              c.volume = Math.max(0, c.volume - transfer);
              rec.contents.ethanol += ethOut;
              rec.contents.distilled += ethOut;
              rec.contents.water += waterOut;
              rec.contents.denaturant = (rec.contents.denaturant || 0) + denOut;
              rec.contents.volume += transfer;
              rec.contents.temp = Math.min(45, rec.contents.temp + 0.4 * dt);
              rec.condensing = true;
              node._distilled = (node._distilled || 0) + transfer;
            }
          }
        } else {
          this.notice(`no-path-${node.uid}`, 'Vapours have nowhere to go. Connect a condenser, a receiving adapter and a receiving flask.', 'amber', 'OPEN APPARATUS');
        }
      } else {
        node.boiling = false;
      }

      // Sealed-vessel overpressure.
      if (this.isSealed(node)) {
        if (c.temp > 40) {
          c.pressure += dt * 0.008 * Math.max(0, (c.temp - 40) / 60);
          if (c.pressure > 0.5) {
            this.notice(`pressure-${node.uid}`, 'Pressure is building in a sealed vessel. Open the apparatus!', 'red', 'OVERPRESSURE');
          }
          if (c.pressure > 2.0) this.popStopper(node);
        } else {
          c.pressure = Math.max(0, c.pressure - dt * 0.15);
        }
      } else {
        c.pressure = Math.max(0, c.pressure - dt * 0.3);
      }

      node.analysis = analyzeContents(c);
    }

    // Receivers slowly cool once distillation stops.
    for (const node of nodes) {
      if (node.kind !== 'vessel' || !node.contents) continue;
      if (this.mantleUnder(node)) continue;
      if (node.boiling) continue;
      node.contents.temp += (AMBIENT - node.contents.temp) * 0.02 * dt;
      node.analysis = analyzeContents(node.contents);
    }
  }

  /* ---------------- burette / titration ---------------- */
  /** An open stopcock lets up to 2 mL a second into the vessel under it. */
  runBurettes(dt) {
    for (const n of this.apparatus.nodes.values()) {
      if (!n.burette?.open) continue;
      const vessel = this.apparatus.vesselUnderBurette(n);
      const res = vessel && this.dispense(n, vessel, 2 * n.burette.open * dt);
      if (res?.ok && n.burette.volume > 0) continue;
      const why = !vessel ? 'There is no vessel under the tip any more.' : res.ok ? 'The burette is empty.' : res.reason;
      n.burette.open = 0;
      this.apparatus.syncToState(false);
      this.game.notify(`Stopcock closed. ${why}`, 'amber', 'TITRATION');
      this.game.commit();
    }
  }

  fillBurette(buretteNode) {
    if (this.game.inventoryQty('naoh1m') < 50) {
      this.game.notify('The burette takes 50 mL of volumetric 1.0 M NaOH, and the inventory has less than that.', 'amber', 'TITRATION');
      return false;
    }
    if (buretteNode.burette && buretteNode.burette.volume > 1) {
      this.game.notify('The burette is already charged.', 'amber', 'TITRATION');
      return false;
    }
    this.game.removeInventory('naoh1m', 50);
    buretteNode.burette = { volume: 50, naoh: 0.05 };
    this.apparatus.syncToState(false); // save the charge together with the stock it came from
    this.game.notify('Burette charged with 50 mL of 1.0 M NaOH.', 'cyan', 'TITRATION');
    this.game.commit();
    return true;
  }

  nearbyBurette(vessel) {
    for (const n of this.apparatus.nodes.values()) {
      if (n.kind !== 'burette') continue;
      const dx = n.group.position.x - vessel.group.position.x;
      const dz = n.group.position.z - vessel.group.position.z;
      if (Math.hypot(dx, dz) < 0.3) return n;
    }
    return null;
  }

  /** Let an amount out of the burette into a vessel. */
  dispense(buretteNode, vessel, mL) {
    if (!buretteNode || !vessel || !vessel.contents) return { ok: false, reason: 'No vessel selected.' };
    if (!buretteNode.burette || buretteNode.burette.volume <= 0) return { ok: false, reason: 'Burette is empty.' };
    const amt = Math.min(mL, buretteNode.burette.volume);
    const before = vessel.contents.volume;
    const res = addReagent(vessel.contents, 'naoh1m', amt, vessel.capacity);
    if (!res.ok) return res;
    buretteNode.burette.volume -= amt;
    buretteNode.burette.naoh -= amt * 0.001;
    vessel.analysis = analyzeContents(vessel.contents);
    return { ok: true, added: amt, pH: vessel.analysis.pH, before };
  }

  titrate(buretteNode, vessel, mL) {
    const res = this.dispense(buretteNode, vessel, mL);
    if (!res.ok) return res;
    const amt = res.added;
    this.game.notify(
      `Added ${amt.toFixed(1)} mL NaOH · pH ${vessel.analysis.pH.toFixed(2)} · volume ${vessel.contents.volume.toFixed(0)} mL`,
      'cyan',
      'TITRATION'
    );
    this.game.commit();
    return res;
  }
}

/* ------------------------------------------------------------------ */
/*  Shipping validation                                                */
/* ------------------------------------------------------------------ */

function normalizeText(s) {
  return String(s || '')
    .toLowerCase()
    .replace(/[₀₁₂₃₄₅₆₇₈₉]/g, (ch) => String('₀₁₂₃₄₅₆₇₈₉'.indexOf(ch)))
    .replace(/[·•]/g, '')
    .replace(/\s+/g, '')
    .replace(/\(aq\)/g, '')
    .trim();
}

const NAME_ALIASES = {
  cuso4: ['copper(ii)sulfate', 'coppersulfate', 'copper(ii)sulphate'],
  nacl: ['sodiumchloridesolution', 'sodiumchloride', 'naclsolution', 'salinesolution'],
  hcl: ['hydrochloricacid', 'hydrogenchloride'],
  ethanol: ['ethanol', 'ethylalcohol'],
  naoh: ['sodiumhydroxide', 'causticsoda'],
  water: ['distilledwater', 'water'],
};

const FORMULA_ALIASES = {
  ethanol: ['c2h5oh', 'c2h6o', 'ch3ch2oh'],
  cuso4: ['cuso4', 'cuso4·5h2o', 'cuso45h2o'],
  nacl: ['nacl', 'naclaq'],
  hcl: ['hcl'],
  naoh: ['naoh'],
  water: ['h2o'],
};

function labelValueInfo(contract, analysis) {
  const p = contract.product;
  if (p.minPurity != null) return { unit: 'Purity (% v/v)', actual: analysis.purity, tolerance: 2.0, mode: 'abs' };
  if (p.concentration != null) return { unit: 'Concentration (M)', actual: analysis[`${p.key}Conc`], tolerance: 0.06, mode: 'rel' };
  if (p.pHRange) return { unit: 'pH', actual: analysis.pH, tolerance: 0.2, mode: 'abs' };
  return null;
}

export function labelValueSpec(contract, analysis) {
  return labelValueInfo(contract, analysis);
}

export function validateShipment(contract, bottle) {
  const checks = [];
  const add = (label, pass, detail = '') => checks.push({ label, pass, detail });
  const p = contract.product;

  if (!bottle || !bottle.contents || bottle.contents.volume <= 0.01) {
    add('Bottle contains product', false, 'The bottle is empty.');
    return { ok: false, checks, analysis: null };
  }

  const a = analyzeContents(bottle.contents);
  add('Product identity', a.productKey === p.key, `Found: ${a.product?.name || 'unknown'} · expected ${p.name}`);

  const volTol = p.volumeTolerance ?? 0.15;
  const vMin = p.volume * (1 - volTol);
  const vMax = p.volume * (1 + volTol);
  add(
    'Volume',
    a.volume >= vMin - 0.01 && a.volume <= vMax + 0.01,
    `${a.volume.toFixed(1)} mL · target ${vMin.toFixed(0)}–${vMax.toFixed(0)} mL`
  );

  if (p.minPurity != null) {
    add('Purity', a.purity >= p.minPurity - 1e-6, `${a.purity.toFixed(1)}% v/v · minimum ${p.minPurity}%`);
  }
  if (p.distilledInLab) {
    // Bottles saved before this was recorded have no figure and are accepted.
    const share = bottle.contents.distilled == null ? 1 : bottle.contents.distilled / Math.max(1e-9, bottle.contents.ethanol);
    add('Distilled in this lab', share >= 0.95, share >= 0.95 ? 'Distillation record found' : `${(share * 100).toFixed(0)}% of the ethanol was distilled here · the rest was bought in`);
  }
  const denaturant = bottle.contents.denaturant || 0;
  if (denaturant > 0.01) {
    add('Free of denaturant', false, `${((denaturant / a.volume) * 100).toFixed(1)}% v/v methanol from denatured ethanol`);
  }
  if (p.concentration != null) {
    const actual = a[`${p.key}Conc`];
    const tol = p.concentration * (p.concentrationTolerance ?? 0.1);
    add(
      'Concentration',
      Math.abs(actual - p.concentration) <= tol + 1e-9,
      `${actual.toFixed(3)} M · target ${p.concentration.toFixed(2)} ± ${tol.toFixed(3)} M`
    );
  }
  if (p.pHRange) {
    add('pH', a.pH >= p.pHRange[0] && a.pH <= p.pHRange[1], `pH ${a.pH.toFixed(2)} · target ${p.pHRange[0]}–${p.pHRange[1]}`);
  }

  const label = bottle.label;
  add('GHS label applied', !!label, label ? `Batch ${label.batchId}` : 'No label on bottle.');
  if (!label) return { ok: false, checks, analysis: a };

  const normName = normalizeText(label.name);
  const nameOk = (NAME_ALIASES[p.key] || []).includes(normName) || normName === normalizeText(p.name);
  add('Chemical name', nameOk, `“${label.name || '—'}” · expected “${p.name}”`);

  const normFormula = normalizeText(label.formula);
  const formulaOk = (FORMULA_ALIASES[p.key] || []).includes(normFormula) || normFormula === normalizeText(p.formula);
  add('Formula', formulaOk, `“${label.formula || '—'}” · expected “${p.displayFormula}”`);

  const spec = labelValueInfo(contract, a);
  if (spec) {
    const declared = Number(label.value);
    let pass = Number.isFinite(declared);
    let detail = 'Missing declared value.';
    if (pass) {
      const diff = Math.abs(declared - spec.actual);
      const tol = spec.mode === 'rel' ? Math.abs(spec.actual) * spec.tolerance : spec.tolerance;
      pass = diff <= tol + 1e-9;
      detail = `Declared ${declared} · measured ${spec.actual.toFixed(spec.mode === 'rel' ? 3 : 1)} ${spec.unit}`;
    }
    add(`Label ${spec.unit}`, pass, detail);
  }

  const want = [...(p.hazards || [])].sort();
  const got = [...((label.hazards || []))].sort();
  const hazOk = want.length === got.length && want.every((h, i) => h === got[i]);
  add(
    'Hazard pictograms',
    hazOk,
    `Label: ${got.length ? got.join(' + ') : 'none'} · required: ${want.length ? want.join(' + ') : 'none'}`
  );

  add('Batch ID', !!String(label.batchId || '').trim(), label.batchId || 'Missing batch ID');

  return { ok: checks.every((c) => c.pass), checks, analysis: a };
}
