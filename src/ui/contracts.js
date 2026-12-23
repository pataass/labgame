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
  return `${b.label ? b.label.name : a.product?.name || 'Solution'} · ${f1(a.volume)} mL · ${val}`;
}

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
        ? `<div style="margin-top:12px"><div class="mono tiny amber" style="letter-spacing:.12em;margin-bottom:5px">NEW CATALOG ITEMS UNLOCKED</div><div class="mono small">${res.unlocked.map((n) => `▸ ${esc(n)}`).join('<br/>')}</div></div>`
        : '';
      const nextHtml = res.newlyAvailable.length
        ? `<div style="margin-top:12px"><div class="mono tiny cyan" style="letter-spacing:.12em;margin-bottom:5px">NEW CONTRACTS AVAILABLE</div><div class="mono small">${res.newlyAvailable.map((c) => `▸ #${c.id.slice(1)} ${esc(c.title)}`).join('<br/>')}</div></div>`
        : '';
      openModal(`<div class="modal-head"><span class="modal-title">SHIPMENT ACCEPTED</span><span class="mono tiny green">${esc(contract.company)}</span></div>
        <div class="modal-body">
          <div class="big">+${formatMoney(res.reward)}</div>
          <div style="margin-top:4px">Contract #${contract.id.slice(1)} complete. Payment has been credited to the lab budget.</div>
          ${unlockedHtml}${nextHtml}
        </div>
        <div class="modal-foot"><button class="btn primary" data-modal-action="close">CONTINUE</button></div>`);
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
        openModal(`<div class="modal-head"><span class="modal-title">SHIPPING INSPECTION · PASSED</span><button class="btn tiny ghost" data-modal-action="close">✕</button></div>
          <div class="modal-body">
            <div class="check-list">${rows}</div>
            <div style="margin-top:14px">All checks passed. Dispatch to <b>${esc(contract.company)}</b> and collect <span class="amber mono">${formatMoney(contract.reward)}</span>?</div>
          </div>
          <div class="modal-foot"><button class="btn ghost" data-modal-action="close">CANCEL</button><button class="btn primary" data-modal-action="confirm" data-contract="${esc(id)}" data-bottle="${esc(bottle.uid)}">CONFIRM SHIPMENT · +${formatMoney(contract.reward)}</button></div>`);
      } else {
        openModal(`<div class="modal-head"><span class="modal-title">SHIPPING INSPECTION · REJECTED</span><button class="btn tiny ghost" data-modal-action="close">✕</button></div>
          <div class="modal-body">
            <div class="check-list">${rows}</div>
            <div style="margin-top:14px" class="muted">The client would reject this bottle. Nothing has been shipped. Fix the failing items and inspect it again.</div>
          </div>
          <div class="modal-foot"><button class="btn primary" data-modal-action="close">BACK TO LAB</button></div>`);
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
      ? labeled.map((b) => `<option value="${esc(b.uid)}" ${b.uid === chosen ? 'selected' : ''}>${esc(bottleSummary(b))} · ${esc(b.label.batchId)}</option>`).join('')
      : `<option value="">No labelled bottles</option>`;
    return `<div class="contract-card active">
      <div class="row" style="justify-content:space-between">
        <span class="contract-company">#${contract.id.slice(1)} · ${esc(contract.company)}</span>
        <span class="deadline ${urgent ? 'urgent' : ''}" data-deadline="${active.deadline}">${esc(game.deadlineLabel(active.deadline))}</span>
      </div>
      <div class="contract-title">${esc(contract.title)}</div>
      <div class="contract-brief">${esc(contract.brief)}</div>
      <div class="contract-req">${contractRequirements(contract).map((r) => `<span class="req-chip">${esc(r)}</span>`).join('')}</div>
      <div><button class="btn small" data-contract-action="sheet" data-id="${esc(contract.id)}">DATA SHEET</button></div>
      <details>
        <summary class="mono tiny dim" style="cursor:pointer;letter-spacing:.08em">LAB NOTES (${contract.steps.length} steps)</summary>
        <ol class="small muted" style="margin:8px 0 0;padding-left:18px;line-height:1.6">${contract.steps.map((s) => `<li>${esc(s)}</li>`).join('')}</ol>
      </details>
      <div class="ship-box">
        <label class="field">SELECT LABELLED BOTTLE</label>
        <select aria-label="Labelled bottle" data-ship-select="${esc(contract.id)}" ${labeled.length ? '' : 'disabled'}>${options}</select>
        <button class="btn primary block" data-contract-action="validate" data-id="${esc(contract.id)}" ${labeled.length ? '' : 'disabled'}>VALIDATE &amp; SHIP · +${formatMoney(contract.reward)}</button>
        ${labeled.length ? '' : '<div class="mono tiny dim" style="text-align:center">Fill a shipping bottle and apply a GHS label first.</div>'}
      </div>
    </div>`;
  }

  function renderAvailable(contract) {
    const failed = game.state.contracts.failed.some((f) => f.id === contract.id);
    return `<div class="contract-card">
      <div class="row" style="justify-content:space-between">
        <span class="contract-company">#${contract.id.slice(1)} · ${esc(contract.company)}</span>
        <span class="deadline">${contract.deadlineHours} h deadline</span>
      </div>
      <div class="contract-title">${esc(contract.title)}</div>
      <div class="contract-brief">${esc(contract.brief)}</div>
      <div class="contract-req">${contractRequirements(contract).map((r) => `<span class="req-chip">${esc(r)}</span>`).join('')}</div>
      ${failed ? '<div class="mono tiny red">Previous attempt expired. Re-accept for a fresh deadline.</div>' : ''}
      <div class="contract-foot">
        <span class="reward">+${formatMoney(contract.reward)}</span>
        <button class="btn" style="margin-left:auto" data-contract-action="sheet" data-id="${esc(contract.id)}">DATA SHEET</button>
        <button class="btn ${failed ? 'cyan' : 'primary'}" data-contract-action="accept" data-id="${esc(contract.id)}">${failed ? 'RE-ACCEPT CONTRACT' : 'ACCEPT CONTRACT'}</button>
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
      .map((c) => `<div class="contract-card" style="opacity:.55">
        <div class="contract-company">#${c.id.slice(1)} · ${esc(c.company)}</div>
        <div class="contract-title">${esc(c.title)}</div>
        <div class="contract-req"><span class="req-chip">LOCKED · complete ${c.requires.map((r) => '#' + r.slice(1)).join(' & ')}</span><span class="req-chip">reward <b>${formatMoney(c.reward)}</b></span></div>
      </div>`).join('');
    const completed = all
      .filter((c) => completedIds.includes(c.id))
      .map((c) => `<div class="contract-card done" style="opacity:.8">
        <div class="row" style="justify-content:space-between"><span class="contract-company">#${c.id.slice(1)} · ${esc(c.company)}</span><span class="mono tiny green">✓ DELIVERED</span></div>
        <div class="contract-title">${esc(c.title)}</div>
        <div class="contract-foot"><span class="mono tiny dim">paid</span><span class="reward">+${formatMoney(c.reward)}</span></div>
      </div>`).join('');

    root.innerHTML = `<div class="scroll-view">
      <div class="page-head">
        <div>
          <h1 class="page-title">WORK <em>ORDERS</em></h1>
          <div class="page-sub">${activeIds.length} ACTIVE · ${completedIds.length} COMPLETED</div>
        </div>
        <div class="row">
          <span class="mono tiny dim">BUDGET</span>
          <span class="mono" style="font-size:16px;color:var(--amber)">${formatMoney(game.state.budget)}</span>
        </div>
      </div>

      <div class="section-title">ACTIVE CONTRACTS</div>
      ${active ? `<div class="contract-grid" style="margin-bottom:20px">${active}</div>` : `<div class="empty-note" style="text-align:left;padding:0 0 18px">No active contracts. Accept one below to start its deadline. The lab clock always runs: 1 real second is 1 lab minute.</div>`}

      <div class="section-title">AVAILABLE CONTRACTS</div>
      ${available ? `<div class="contract-grid" style="margin-bottom:20px">${available}</div>` : `<div class="empty-note" style="text-align:left;padding:0 0 18px">No new contracts. Complete the active ones to unlock follow-up work.</div>`}

      ${locked ? `<div class="section-title">LOCKED · FOLLOW-UP WORK</div><div class="contract-grid" style="margin-bottom:20px">${locked}</div>` : ''}

      ${completed ? `<div class="section-title">COMPLETED</div><div class="contract-grid">${completed}</div>` : ''}
    </div>`;
  }

  return { render };
}
