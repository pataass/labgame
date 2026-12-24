import { CONTRACT_ORDER } from '../data/contracts.js';
import { clockLabel, formatMoney } from '../state.js';
import { markSvg, wordSvg } from './logo.js';
import { listSaves, copySave, deleteSave, writeSave } from '../saves.js';

const esc = (s) =>
  String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const when = (ms) => new Date(ms).toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });

const progress = (s) =>
  s.mode === 'sandbox'
    ? `Sandbox lab, ${clockLabel(s.clock)}`
    : `${clockLabel(s.clock)}. ${formatMoney(s.budget)}, ${s.contracts.completed.length} of ${CONTRACT_ORDER.length} contracts done`;

/**
 * The play screen: continue, start or open a lab, and look after the saved ones.
 * `actions`: play(save) opens a saved lab, start(mode) a new one, renamed(save, name)
 * and deleted(save) tell the game about a change to a lab it may have loaded.
 */
export function createStartScreen(game, actions) {
  const root = document.getElementById('start');
  const modalRoot = document.getElementById('modal-root');
  let saves = [];

  function render() {
    saves = listSaves();
    const last = saves.find((s) => s.state);
    root.innerHTML = `<div class="start-head">
        <h1>${markSvg('start-mark', '#fff')}${wordSvg()}</h1>
        ${last
          ? `<button class="start-go" data-start="play" data-key="${esc(last.key)}"><b>Continue</b><span>${esc(last.state.name)}. ${esc(progress(last.state))}</span></button>`
          : '<p>Start your first lab. It is saved as you play.</p>'}
      </div>
      <div class="start-body">
        <h2 class="section-title">New lab</h2>
        <div class="start-new">
          <button data-start="new" data-mode="contracts"><b>Contracts</b><span>Start with $500 and ship orders before their deadlines.</span></button>
          <button data-start="new" data-mode="sandbox"><b>Sandbox</b><span>Everything is free and unlocked. No contracts or deadlines.</span></button>
        </div>
        ${saves.length ? `<h2 class="section-title">Saved labs</h2><div class="rows">${saves.map(row).join('')}</div>` : ''}
      </div>`;
  }

  function row({ key, state }) {
    const button = (action, label, cls = '') =>
      `<button class="btn small ${cls}" data-start="${action}" data-key="${esc(key)}" aria-label="${label}: ${esc(state?.name || 'unreadable save')}">${label}</button>`;
    if (!state) {
      return `<div class="save"><div><b>A save that could not be read</b>
        <div class="inv-meta">It is kept exactly as it was, in case a later version can open it.</div></div>
        <div class="btn-row">${button('delete', 'Delete', 'danger')}</div></div>`;
    }
    return `<div class="save"><div><b>${esc(state.name)}</b>
      <div class="inv-meta">${esc(progress(state))}${state.savedAt ? `<br/>Saved ${esc(when(state.savedAt))}` : ''}</div></div>
      <div class="btn-row">${button('play', 'Play', 'primary')}${button('rename', 'Rename')}${button('copy', 'Copy')}${button('delete', 'Delete', 'danger')}</div></div>`;
  }

  /* ---------------- dialogs ---------------- */
  let onSubmit = null;
  function openForm(title, body, button, cls, submit) {
    onSubmit = submit;
    modalRoot.innerHTML = `<div class="modal-back"><form class="modal" id="start-form" role="dialog" aria-modal="true" aria-label="${esc(title)}">
      <div class="modal-head"><h2 class="modal-title" style="margin:0">${esc(title)}</h2></div>
      <div class="modal-body">${body}</div>
      <div class="modal-foot"><button class="btn" type="button" data-modal-action="close">Cancel</button><button class="btn ${cls}">${button}</button></div>
    </form></div>`;
    const input = modalRoot.querySelector('input');
    if (input) input.select();
    else modalRoot.querySelector('[data-modal-action="close"]').focus();
  }
  function askName(title, note, value, button, submit) {
    openForm(
      title,
      `${note ? `<p style="margin-bottom:14px">${note}</p>` : ''}<label class="field">Name<input type="text" name="name" maxlength="40" value="${esc(value)}" autocomplete="off" required /></label>`,
      button,
      'primary',
      submit
    );
  }
  modalRoot.addEventListener('submit', (e) => {
    if (e.target.id !== 'start-form') return;
    e.preventDefault();
    const field = e.target.elements.name;
    const name = field instanceof HTMLInputElement ? field.value.trim() : '';
    if (field instanceof HTMLInputElement && !name) return;
    modalRoot.innerHTML = '';
    onSubmit(name);
    render();
  });

  const full = () => game.notify('There is no room for another save. Delete a saved lab and try again.', 'red', 'SAVES');

  /** Ask for a name and keep the lab as it is now under it. */
  function askCopy(state) {
    askName('Save a copy', 'The copy keeps the lab as it is now. You can open it from the menu.', `${state.name}, copy`.slice(0, 40), 'Save copy', (name) => {
      if (copySave(state, name)) game.notify(`Saved as ${name}.`, 'green', 'SAVES');
      else full();
    });
  }

  root.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-start]');
    if (!btn) return;
    const action = btn.dataset.start;
    if (action === 'new') {
      actions.start(btn.dataset.mode);
      return;
    }
    const save = saves.find((s) => s.key === btn.dataset.key);
    if (!save) return;
    if (action === 'play') actions.play(save);
    else if (action === 'copy') askCopy(save.state);
    else if (action === 'rename') {
      askName('Rename lab', '', save.state.name, 'Rename', (name) => {
        if (writeSave(save.key, { ...save.state, name })) actions.renamed(save, name);
        else full();
      });
    } else if (action === 'delete') {
      openForm(
        save.state ? `Delete ${save.state.name}?` : 'Delete this save?',
        `<p>${save.state ? 'Everything in this lab is erased.' : 'The save that could not be read is erased.'} This cannot be undone.</p>`,
        'Delete',
        'danger',
        () => {
          deleteSave(save.key);
          actions.deleted(save);
        }
      );
    }
  });

  return { render, askCopy };
}
