import { PRODUCTS } from './catalog.js';

/**
 * Starter contract chain. Each contract lists the exact product spec the
 * shipping desk will validate: identity, volume, purity / concentration / pH,
 * and the GHS hazards that must appear on the label.
 */
export const CONTRACTS = {
  c1: {
    id: 'c1',
    company: 'NORTHWIND PHARMA',
    title: 'Solvent recovery: ethanol concentrate',
    brief:
      'Our extraction line sends us 60% ethanol wash. Recover a usable 70%+ fraction on site and ship it back. We supply the wash through your catalog account.',
    reward: 240,
    deadlineHours: 96,
    requires: [],
    product: {
      key: 'ethanol',
      name: PRODUCTS.ethanol.name,
      formula: PRODUCTS.ethanol.formula,
      displayFormula: PRODUCTS.ethanol.displayFormula,
      hazards: PRODUCTS.ethanol.hazards,
      volume: 100,
      volumeTolerance: 0.25,
      minPurity: 70,
      distilledInLab: true,
    },
    steps: [
      'Order the still head, Liebig condenser, receiving adapter, 100 mL receiving flask, ethanol wash and a bottle pack.',
      'Unpack the delivery in the Inventory tab.',
      'Charge the 250 mL flask with ~200 mL ethanol wash.',
      'Assemble: flask → still head → condenser → receiving adapter → receiving flask.',
      'Heat the mantle and collect at least 100 mL of distillate.',
      'Fill a shipping bottle, print a GHS label, then ship from Contracts.',
    ],
  },

  c2: {
    id: 'c2',
    company: 'VLTAVA ANALYTICAL',
    title: '0.10 M hydrochloric acid, 250 mL',
    brief:
      'We need a fresh batch of dilute HCl for a titration workshop. Prepare 250 mL at 0.10 M from your 1.0 M stock, bottle it and label it correctly.',
    reward: 190,
    deadlineHours: 72,
    requires: ['c1'],
    product: {
      key: 'hcl',
      name: PRODUCTS.hcl.name,
      formula: PRODUCTS.hcl.formula,
      displayFormula: PRODUCTS.hcl.displayFormula,
      hazards: PRODUCTS.hcl.hazards,
      volume: 250,
      volumeTolerance: 0.1,
      concentration: 0.1,
      concentrationTolerance: 0.12,
    },
    steps: [
      'Place a 250 mL Erlenmeyer or beaker on the bench.',
      'Add 25 mL of 1.0 M HCl, then 225 mL distilled water (total 250 mL).',
      'Check the live concentration readout reads ≈0.10 M.',
      'Fill a bottle, label it Hydrochloric acid / HCl / 0.10 M with GHS05.',
    ],
  },

  c3: {
    id: 'c3',
    company: 'BOHEMIA BIOTECH',
    title: 'Copper(II) sulfate, 0.50 M / 150 mL',
    brief:
      'A staining protocol needs 150 mL of 0.50 M copper(II) sulfate. Dissolve the pentahydrate in distilled water and ship a properly labelled bottle.',
    reward: 210,
    deadlineHours: 72,
    requires: ['c1'],
    product: {
      key: 'cuso4',
      name: PRODUCTS.cuso4.name,
      formula: PRODUCTS.cuso4.formula,
      displayFormula: PRODUCTS.cuso4.displayFormula,
      hazards: PRODUCTS.cuso4.hazards,
      volume: 150,
      volumeTolerance: 0.15,
      concentration: 0.5,
      concentrationTolerance: 0.1,
    },
    steps: [
      'Place a 250 mL beaker or Erlenmeyer on the bench.',
      'Add 150 mL distilled water.',
      'Add 18.7 g copper(II) sulfate pentahydrate, ACS grade (0.073 mol at 98% assay).',
      'Check that the concentration readout is between 0.45 and 0.55 M and the solution is deep blue.',
      'Fill a bottle; label with GHS07 + GHS09.',
    ],
  },

  c4: {
    id: 'c4',
    company: 'KŘEMŽE BREWERY',
    title: 'Neutralization: pH 7 saline, 100 mL',
    brief:
      'Our water panel needs a neutralized reference solution. Take 100 mL of 0.10 M HCl to pH 7 with 1.0 M NaOH, without overshooting. A drop of phenolphthalein helps.',
    reward: 260,
    deadlineHours: 96,
    requires: ['c2'],
    product: {
      key: 'nacl',
      name: PRODUCTS.nacl.name,
      formula: PRODUCTS.nacl.formula,
      displayFormula: PRODUCTS.nacl.displayFormula,
      hazards: PRODUCTS.nacl.hazards,
      volume: 100,
      volumeTolerance: 0.25,
      pHRange: [6.8, 7.3],
    },
    steps: [
      'Place a beaker on the bench and add 100 mL distilled water.',
      'Add 10 mL of 1.0 M HCl, which is 0.01 mol of acid (≈0.091 M).',
      'Add 10 mL of 1.0 M NaOH, exactly 0.01 mol of base, to reach pH 7.',
      'Optional: add phenolphthalein; it must stay colourless at pH 7.',
      'Fill and label as Sodium chloride solution / NaCl, no hazard diamonds.',
    ],
  },

  c5: {
    id: 'c5',
    company: 'NORTHWIND PHARMA',
    title: 'High-purity ethanol, 200 mL (≥82%)',
    brief:
      'Follow-up order. Use a larger flask and a Vigreux column to reach 82%+ ethanol. This is our qualifying batch for the long-term supply contract.',
    reward: 420,
    deadlineHours: 120,
    requires: ['c2', 'c3'],
    product: {
      key: 'ethanol',
      name: PRODUCTS.ethanol.name,
      formula: PRODUCTS.ethanol.formula,
      displayFormula: PRODUCTS.ethanol.displayFormula,
      hazards: PRODUCTS.ethanol.hazards,
      volume: 200,
      volumeTolerance: 0.2,
      minPurity: 82,
      distilledInLab: true,
    },
    steps: [
      'Unlock and buy the 500 mL flask, 250 mL receiving flask, Vigreux column and lab jack (all available after contract #1).',
      'Charge the 500 mL flask with 400–500 mL ethanol wash and seat it in the heating mantle.',
      'Assemble: flask → Vigreux column → still head → condenser → receiving adapter → 250 mL receiver. The lab jack sets itself to the receiver’s height.',
      'Collect 200–240 mL of distillate at ≥82% purity, then switch the mantle off before the receiver fills.',
      'Fill a bottle and label with GHS02.',
    ],
  },
};

export const CONTRACT_ORDER = ['c1', 'c2', 'c3', 'c4', 'c5'];

export function getContract(id) {
  return CONTRACTS[id] || null;
}

/** Contracts whose prerequisites are met and that are not yet completed. */
export function availableContracts(completedIds = []) {
  return CONTRACT_ORDER.map((id) => CONTRACTS[id]).filter(
    (c) => !completedIds.includes(c.id) && c.requires.every((r) => completedIds.includes(r))
  );
}

export function contractRequirements(contract) {
  const p = contract.product;
  const out = [`${p.volume} mL`, p.name];
  if (p.minPurity != null) out.push(`≥ ${p.minPurity}% purity`);
  if (p.distilledInLab) out.push('distilled in this lab');
  if (p.concentration != null) out.push(`${p.concentration.toFixed(2)} M ±${Math.round(p.concentrationTolerance * 100)}%`);
  if (p.pHRange) out.push(`pH ${p.pHRange[0]}–${p.pHRange[1]}`);
  out.push(p.hazards.length ? p.hazards.join(' + ') : 'no GHS hazard');
  return out;
}
