/*
 * The saved labs. Every lab has a localStorage key of its own: SAVE_KEY for the
 * first one (the only save older versions knew), SAVE_KEY.<something> for the rest.
 */
import { SAVE_KEY, parseSave } from './state.js';

const isSaveKey = (key) => key === SAVE_KEY || key.startsWith(`${SAVE_KEY}.`);

/** Every save as { key, state }, last played first. A save that cannot be read has state null and comes last. */
export function listSaves() {
  const saves = Object.keys(localStorage).filter(isSaveKey).map((key) => {
    try {
      return { key, state: parseSave(localStorage.getItem(key)) };
    } catch (err) {
      console.info(`[CHEMWORKS] ${key} could not be read and is left as it is.`, err.message);
      return { key, state: null };
    }
  });
  const played = (s) => (s.state ? s.state.savedAt || 0 : -1);
  return saves.sort((a, b) => played(b) - played(a));
}

/** A key for a new lab. Never one that is in use, readable or not. */
export function freeKey() {
  if (localStorage.getItem(SAVE_KEY) === null) return SAVE_KEY;
  let key;
  do key = `${SAVE_KEY}.lab-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
  while (localStorage.getItem(key) !== null);
  return key;
}

/** Write a state under a key; false if the storage is full. */
export function writeSave(key, state) {
  try {
    localStorage.setItem(key, JSON.stringify(state));
    return true;
  } catch (err) {
    console.warn('[CHEMWORKS] Could not write the save', err);
    return false;
  }
}

/** Copy a lab under a new name. The original stays the one that Continue opens. */
export function copySave(state, name) {
  return writeSave(freeKey(), { ...state, name, savedAt: (state.savedAt || 1) - 1 });
}

export function deleteSave(key) {
  localStorage.removeItem(key);
}

/** "Lab 2", "Sandbox 1": the first number that no saved lab uses. */
export function nextName(mode) {
  const taken = new Set(listSaves().map((s) => s.state?.name));
  const word = mode === 'sandbox' ? 'Sandbox' : 'Lab';
  let n = 1;
  while (taken.has(`${word} ${n}`)) n += 1;
  return `${word} ${n}`;
}
