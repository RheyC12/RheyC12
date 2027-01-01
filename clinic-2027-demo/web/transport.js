import { createClinic, Failure } from './clinic.js';

export const browserOnly = true;
const storageKey = 'clinic2027.demo.v1';
let clinic = createClinic();
let journal = [];
let download;
function store() {
  try {
    if (journal.length) sessionStorage.setItem(storageKey, JSON.stringify(journal));
    else sessionStorage.removeItem(storageKey);
  } catch {
    // Restrictive privacy settings can disable tab storage. In-memory use still works.
    try {
      sessionStorage.removeItem(storageKey);
    } catch {}
  }
}

// Revalidate actions through the same clinic logic on reload. Never trust a stored snapshot.
try {
  const saved = JSON.parse(sessionStorage.getItem(storageKey) || '[]');
  if (!Array.isArray(saved)) throw Error('Invalid demo session');
  const instance = clinic.state().epoch;
  for (const { action, key, role, body } of saved) {
    if (!['visit', 'complete', 'issue', 'release'].includes(action)) throw Error('Unsupported action');
    clinic.execute(action, { instance, key, role, body });
  }
  journal = saved;
} catch {
  clinic.close();
  clinic = createClinic();
  store();
}

export async function request(action, payload) {
  if (action === 'state') return clinic.state();
  if (action === 'reset') {
    if (payload.instance !== clinic.state().epoch) throw new Failure(409, 'Reload the demo.');
    clinic.close();
    clinic = createClinic();
    journal = [];
    store();
    if (download) URL.revokeObjectURL(download);
    download = undefined;
    return { reset: true };
  }
  const result = clinic.execute(action, payload);
  if (!result.replayed) {
    const { key, role, body } = payload;
    journal.push({ action, key, role, body });
    store();
  }
  return result;
}

export function reportURL() {
  if (!download)
    download = URL.createObjectURL(
      new Blob([clinic.csv('2027-06')], { type: 'text/csv;charset=utf-8' }),
    );
  return download;
}
