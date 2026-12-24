import { CONTRACTS, CONTRACT_ORDER, contractRequirements } from '../data/contracts.js';
import { validateShipment, analyzeContents } from '../sim/chemistry.js';
import { formatMoney } from '../state.js';
import { openSubstanceSheet } from './dataSheet.js';

const esc = (s) =>
  String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const f1 = (n) => Number(n || 0).toFixed(1);

function bottleSummary(b) {
  const a = analyzeContents(b.contents);
  const val = a.productKey === 'ethanol' ? `${f1(a.purity)}% v/v` : ['hcl', 'cuso4', 'naoh'].includes(a.productKey) ? `${a[`${a.productKey}Conc`].toFixed(3)} M` : `pH ${a.pH.toFixed(2)}`;
  return `${b.label ? b.label.name : a.product?.name || 'Solution'}, ${f1(a.volume)} mL, ${val}`;
}

const section = (title, cards, empty = '') =>
  `<div class="page-section"><div class="section-title">${title}</div>${cards ? `<div class="contract-grid">${cards}</div>` : `<div class="empty-note">${empty}</div>`}</div>`;

export function createContractsUI(game, ctx) {
  const root = document.getElementById('view-contracts');
  const modalRoot = document.getElementById('modal-root');
  const shipSel = {};

  function closeModal() {
    modalRoot.innerHTML = '';
  }

  function openModal(html) {
    modalRoot.innerHTML = `<div class="modal-back"><div class="modal" role="dialog" aria-modal="true">${html}</div></div>`;
  }

  modalRoot.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-modal-action]');
    if (!btn) {
      if (e.target.classList.contains('modal-back')) closeModal();
      return;
    }
    const action = btn.dataset.modalAction;
    if (action === 'close') {
      closeModal();
    } else if (action === 'confirm') {
      const contract = CONTRACTS[btn.dataset.contract];
      const res = ctx.shipContract(btn.dataset.contract, btn.dataset.bottle);
      if (!res.ok) {
        closeModal();
        game.notify(res.reason || 'Shipment failed validation.', 'red', 'SHIPPING');
        return;
      }
      const unlockedHtml = res.unlocked.length
        ? `<p><b>New in the store</b></p><ul>${res.unlocked.map((n) => `<li>${esc(n)}</li>`).join('')}</ul>`
        : '';
      const nextHtml = res.newlyAvailable.length
        ? `<p><b>New contracts</b></p><ul>${res.newlyAvailable.map((c) => `<li>${esc(c.title)}</li>`).join('')}</ul>`
        : '';
      openModal(`<div class="modal-head"><span class="modal-title">${esc(contract.company)} accepted the shipment</span></div>
        <div class="modal-body">
          <div class="big">+${formatMoney(res.reward)}</div>
          <p>Contract #${contract.id.slice(1)} is complete and the payment is in your budget.</p>
          ${unlockedHtml}${nextHtml}
        </div>
        <div class="modal-foot"><button class="btn primary" data-modal-action="close">Continue</button></div>`);
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  root.addEventListener('change', (e) => {
    const sel = e.target.closest('[data-ship-select]');
    if (sel) shipSel[sel.dataset.shipSelect] = sel.value;
  });

  root.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-contract-action]');
    if (!btn) return;
    const action = btn.dataset.contractAction;
    const id = btn.dataset.id;
    if (action === 'sheet') {
      openSubstanceSheet(CONTRACTS[id].product.key);
    } else if (action === 'accept') {
      const failedIdx = game.state.contracts.failed.findIndex((f) => f.id === id);
      if (failedIdx >= 0) game.state.contracts.failed.splice(failedIdx, 1);
      game.acceptContract(CONTRACTS[id]);
    } else if (action === 'validate') {
      const contract = CONTRACTS[id];
      const bottleUid = shipSel[id] || (root.querySelector(`[data-ship-select="${id}"]`)?.value ?? '');
      const bottle = game.getBottle(bottleUid);
      if (!bottle) {
        game.notify('Select a labelled bottle first.', 'amber', 'SHIPPING');
        return;
      }
      const result = validateShipment(contract, bottle);
      const rows = result.checks
        .map((c) => `<div class="check ${c.pass ? '' : 'fail'}"><span class="${c.pass ? 'ck' : 'cx'}">${c.pass ? '✓' : '✗'}</span><span><b>${esc(c.label)}:</b> ${esc(c.detail)}</span></div>`)
        .join('');
      if (result.ok) {
        openModal(`<div class="modal-head"><span class="modal-title">Inspection passed</span></div>
          <div class="modal-body">
            <div class="check-list">${rows}</div>
            <p>Ship this bottle to ${esc(contract.company)} for <b>${formatMoney(contract.reward)}</b>?</p>
          </div>
          <div class="modal-foot"><button class="btn" data-modal-action="close">Cancel</button><button class="btn primary" data-modal-action="confirm" data-contract="${esc(id)}" data-bottle="${esc(bottle.uid)}">Ship</button></div>`);
      } else {
        openModal(`<div class="modal-head"><span class="modal-title">Inspection failed</span></div>
          <div class="modal-body">
            <div class="check-list">${rows}</div>
            <p>Nothing was shipped. Fix the failed checks and inspect the bottle again.</p>
          </div>
          <div class="modal-foot"><button class="btn primary" data-modal-action="close">Close</button></div>`);
      }
    }
  });

  function renderActive(active) {
    const contract = CONTRACTS[active.id];
    if (!contract) return '';
    const remaining = active.deadline - game.state.clock;
    const urgent = remaining < 6 * 60;
    const labeled = game.state.bottles.filter((b) => b.contents && b.label);
    const chosen = labeled.some((b) => b.uid === shipSel[active.id]) ? shipSel[active.id] : labeled[0]?.uid || '';
    shipSel[active.id] = chosen;
    const options = labeled.length
      ? labeled.map((b) => `<option value="${esc(b.uid)}" ${b.uid === chosen ? 'selected' : ''}>${esc(b.label.batchId)}: ${esc(bottleSummary(b))}</option>`).join('')
      : `<option value="">No labelled bottles</option>`;
    return `<div class="contract-card">
      <div class="contract-top">
        <span>#${contract.id.slice(1)} for ${esc(contract.company)}</span>
        <span class="deadline ${urgent ? 'urgent' : ''}" data-deadline="${active.deadline}">${esc(game.deadlineLabel(active.deadline))}</span>
      </div>
      <div class="contract-title">${esc(contract.title)}</div>
      <div class="small">${esc(contract.brief)}</div>
      <div class="contract-req">${contractRequirements(contract).map((r) => `<span class="spec">${esc(r)}</span>`).join('')}</div>
      <details>
        <summary>Procedure, ${contract.steps.length} steps</summary>
        <ol>${contract.steps.map((s) => `<li>${esc(s)}</li>`).join('')}</ol>
      </details>
      <div class="ship-box">
        <label class="field">Labelled bottle<select data-ship-select="${esc(contract.id)}" ${labeled.length ? '' : 'disabled'}>${options}</select></label>
        ${labeled.length ? '' : '<div class="small muted">Fill a shipping bottle and apply a GHS label first.</div>'}
        <div class="contract-foot">
          <span class="reward">${formatMoney(contract.reward)}</span>
          <span class="row"><button class="btn" data-contract-action="sheet" data-id="${esc(contract.id)}">Data sheet</button>
          <button class="btn primary" data-contract-action="validate" data-id="${esc(contract.id)}" ${labeled.length ? '' : 'disabled'}>Inspect and ship</button></span>
        </div>
      </div>
    </div>`;
  }

  function renderAvailable(contract) {
    const failed = game.state.contracts.failed.some((f) => f.id === contract.id);
    return `<div class="contract-card">
      <div class="contract-top">
        <span>#${contract.id.slice(1)} for ${esc(contract.company)}</span>
        <span class="deadline">${contract.deadlineHours} h deadline</span>
      </div>
      <div class="contract-title">${esc(contract.title)}</div>
      <div class="small">${esc(contract.brief)}</div>
      <div class="contract-req">${contractRequirements(contract).map((r) => `<span class="spec">${esc(r)}</span>`).join('')}</div>
      ${failed ? '<div class="small red">You missed the last deadline. Accepting again starts a new one.</div>' : ''}
      <div class="contract-foot">
        <span class="reward">${formatMoney(contract.reward)}</span>
        <span class="row"><button class="btn" data-contract-action="sheet" data-id="${esc(contract.id)}">Data sheet</button>
        <button class="btn primary" data-contract-action="accept" data-id="${esc(contract.id)}">${failed ? 'Accept again' : 'Accept'}</button></span>
      </div>
    </div>`;
  }

  function render() {
    const completedIds = game.state.contracts.completed.map((c) => c.id);
    const activeIds = game.state.contracts.active.map((a) => a.id);
    const all = CONTRACT_ORDER.map((id) => CONTRACTS[id]);
    const active = game.state.contracts.active
      .slice()
      .sort((a, b) => a.deadline - b.deadline)
      .map(renderActive)
      .join('');
    const available = all
      .filter((c) => !completedIds.includes(c.id) && !activeIds.includes(c.id) && c.requires.every((r) => completedIds.includes(r)))
      .map(renderAvailable)
      .join('');
    const locked = all
      .filter((c) => !completedIds.includes(c.id) && !activeIds.includes(c.id) && !c.requires.every((r) => completedIds.includes(r)))
      .map((c) => `<div class="contract-card quiet">
        <div class="contract-top"><span>#${c.id.slice(1)} for ${esc(c.company)}</span><span>${formatMoney(c.reward)}</span></div>
        <div class="contract-title">${esc(c.title)}</div>
        <div class="small muted">Opens after ${c.requires.map((r) => '#' + r.slice(1)).join(' and ')}</div>
      </div>`).join('');
    const completed = all
      .filter((c) => completedIds.includes(c.id))
      .map((c) => `<div class="contract-card quiet">
        <div class="contract-top"><span>#${c.id.slice(1)} for ${esc(c.company)}</span><span class="green">Paid ${formatMoney(c.reward)}</span></div>
        <div class="contract-title">${esc(c.title)}</div>
      </div>`).join('');

    root.innerHTML = `<div class="scroll-view">
      <div class="page-head">
        <div>
          <h1 class="page-title">Contracts</h1>
          <div class="page-sub">A deadline starts when you accept. It runs on the lab clock, where one real second is one lab minute.</div>
        </div>
      </div>

      ${active ? section('Active', active) : ''}
      ${section('Available', available, completedIds.length === all.length ? `All ${all.length} contracts are complete.` : 'Complete an active contract to open the next one.')}
      ${locked ? section('Later', locked) : ''}
      ${completed ? section('Completed', completed) : ''}
    </div>`;
  }

  return { render };
}
