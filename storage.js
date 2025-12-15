
const KEY = "arsa_service_system_v1";

/**
 * DB shape:
 * { customers: Customer[], orders: Order[], meta: { lastUpdatedISO: string } }
 */

export function loadDB() {
  const raw = localStorage.getItem(KEY);
  if (!raw) return null;
  try { return JSON.parse(raw); } catch { return null; }
}

export function saveDB(db) {
  db.meta = db.meta || {};
  db.meta.lastUpdatedISO = new Date().toISOString();
  localStorage.setItem(KEY, JSON.stringify(db));
}

export function resetDB(seed) {
  localStorage.setItem(KEY, JSON.stringify(seed));
}

export function getLastUpdated() {
  const db = loadDB();
  const iso = db?.meta?.lastUpdatedISO;
  return iso ? new Date(iso) : null;
}

export function uid(prefix="ID") {
  return `${prefix}-${Math.random().toString(16).slice(2, 8).toUpperCase()}${Math.random().toString(16).slice(2, 6).toUpperCase()}`;
}
