import { ITEMS, GHS, formatPack } from '../data/catalog.js';
import CHEM from '../data/chemData.json';
import { glassDetails } from '../data/glassDetails.js';
import { formatMoney } from '../state.js';

const STRUCTURES = import.meta.glob('../assets/chem/*.svg', { eager: true, query: '?raw', import: 'default' });
const PICTOGRAMS = import.meta.glob('../assets/ghs/*.svg', { eager: true, query: '?url', import: 'default' });

const esc = (s) =>
  String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/** Inline SVG of the 2D structure; it takes the text colour of its container. */
export const structureSvg = (key) => STRUCTURES[`../assets/chem/${key}.svg`] || '';

function pictograms(codes) {
  if (!codes.length) return '<span class="muted">No pictogram required</span>';
  return codes
    .map((code) => {
      const url = PICTOGRAMS[`../assets/ghs/${code}.svg`];
      const name = esc(GHS[code]?.name || code);
      return `<span class="ghs-pic">${url ? `<img src="${url}" alt="" width="44" height="44" />` : ''}<span>${code}<br/>${name}</span></span>`;
    })
    .join('');
}

const row = ([label, value]) =>
  `<div class="ds-row"><dt>${esc(label)}</dt><dd>${(Array.isArray(value) ? value : [value]).map((v) => `<div>${v?.html ?? esc(v)}</div>`).join('')}</dd></div>`;
const section = (title, rows) => `<h3 class="ds-title">${esc(title)}</h3><dl class="ds-rows">${rows.map(row).join('')}</dl>`;

function substanceSections(key, item) {
  const s = CHEM[key];
  const dissolved = !!item?.solution;
  const own = item?.ghs || [];
  const shown = dissolved ? own : [...new Set([...s.ghs, ...own])].sort();
  const caption = dissolved ? `Structure of the dissolved substance: ${s.name}` : s.name;
  const hazards = [];
  if (item) hazards.push([dissolved ? 'This solution' : 'Pictograms', { html: pictograms(shown) }]);
  if (dissolved || !item) hazards.push([dissolved ? 'Pure substance' : 'Pictograms', { html: pictograms(s.ghs) }]);
  hazards.push([s.signal ? `Signal word: ${s.signal}` : 'Classification', s.hazards]);
  hazards.push(['Storage', s.storage]);
  return {
    figure: `<figure class="ds-figure">${structureSvg(key)}<figcaption>${esc(caption)}</figcaption></figure>`,
    body:
      section(dissolved ? `Dissolved substance: ${s.name}` : 'Substance', [
        ['Formula', s.formula],
        ['Molar mass', `${s.molarMass} g/mol`],
        ['CAS', s.cas],
        ['Density', s.density],
        ['Boiling point', s.boiling],
        ['Melting point', s.melting],
      ]) + section('Hazards and storage', hazards),
    note: `Substance data: PubChem, CID ${s.cid}. Shipping labels use the pictograms printed on the work order.`,
  };
}

function open(title, sub, figure, body, note) {
  const root = document.getElementById('modal-root');
  const before = document.activeElement;
  root.innerHTML = `<div class="modal-back"><div class="modal data-sheet" role="dialog" aria-modal="true" aria-label="${esc(title)}">
    <div class="modal-head"><div><div class="modal-title">${esc(title)}</div><div class="item-cs">${esc(sub)}</div></div><button class="btn small" data-modal-action="close">CLOSE</button></div>
    <div class="modal-body ${figure ? 'ds-split' : ''}">${figure}<div>${body}</div></div>
    <div class="ds-note">${esc(note)}</div>
  </div></div>`;
  root.querySelector('[data-modal-action="close"]').focus();
  // Give the keyboard focus back to the button that opened the sheet.
  const watch = new MutationObserver(() => {
    if (root.querySelector('.data-sheet')) return;
    watch.disconnect();
    if (!root.childElementCount && before?.isConnected) before.focus();
  });
  watch.observe(root, { childList: true });
}

/** Data sheet of a store item. */
export function openItemSheet(id) {
  const item = ITEMS[id];
  if (!item) return;
  const offer = [
    ...(item.grade ? [['Grade', item.grade], ['Assay', item.assay], ['In this lab', item.effect]] : []),
    ...(item.pack ? [['Pack', formatPack(item)]] : []),
    ['Price', formatMoney(item.price)],
    ['Supplier', item.supplier],
    ...(item.brand ? [['Brand', item.brand]] : []),
    ['Item number', item.sku],
  ];
  const game = 'Prices, item numbers and lot values exist only in the game.';
  if (item.substance) {
    const s = substanceSections(item.substance, item);
    open(item.name, item.nameCs, s.figure, section('Product', offer) + s.body, `${s.note} ${game}`);
  } else {
    open(item.name, item.nameCs, '', section('Specification', glassDetails(item)) + section('Product', offer), 'Prices and item numbers exist only in the game.');
  }
}

/** Data sheet of a substance, opened from a contract. */
export function openSubstanceSheet(key) {
  const s = CHEM[key];
  if (!s) return;
  const parts = substanceSections(key, null);
  open(s.name, `CAS ${s.cas}`, parts.figure, parts.body, parts.note);
}
