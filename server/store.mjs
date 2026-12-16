/**
 * Armazenamento local (arquivo JSON) com operações no estilo Firestore.
 *
 * Estrutura do arquivo:
 * {
 *   docs: { "<caminho/do/doc>": { data: {...}, createdAt: ms, updatedAt: ms } },
 *   accounts: { "<uid>": { uid, email, displayName, photoURL, provider, createdAt, lastLoginAt, tier? } },
 *   sessions: { "<token>": { uid, createdAt, expiresAt } },
 *   files: { "<bucket>/<path>": { contentType, size, md5, createdAt, token } }
 * }
 */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { config, dataPath } from './config.mjs';

const DB_FILE = dataPath('db.json');
let db = { docs: {}, accounts: {}, sessions: {}, files: {} };
let saveTimer = null;

function ensureDir() {
  fs.mkdirSync(path.dirname(DB_FILE), { recursive: true });
}

export function load() {
  ensureDir();
  if (fs.existsSync(DB_FILE)) {
    try {
      const parsed = JSON.parse(fs.readFileSync(DB_FILE, 'utf8'));
      db = {
        docs: parsed.docs || {},
        accounts: parsed.accounts || {},
        sessions: parsed.sessions || {},
        files: parsed.files || {},
      };
    } catch (e) {
      console.error('[store] falha ao ler db.json, iniciando vazio:', e.message);
    }
  }
  return db;
}

export function saveNow() {
  ensureDir();
  const tmp = DB_FILE + '.tmp';
  fs.writeFileSync(tmp, JSON.stringify(db));
  fs.renameSync(tmp, DB_FILE);
}

export function save() {
  if (saveTimer) return;
  saveTimer = setTimeout(() => {
    saveTimer = null;
    try { saveNow(); } catch (e) { console.error('[store] erro ao salvar:', e.message); }
  }, 150);
}

export function getDb() { return db; }

/* ------------------------------------------------------------------ */
/* utilidades de caminho                                               */
/* ------------------------------------------------------------------ */

export function normalizePath(p) {
  if (Array.isArray(p)) p = p.filter(s => s !== undefined && s !== null && s !== '').join('/');
  p = String(p == null ? '' : p).replace(/^\/+|\/+$/g, '').replace(/\/{2,}/g, '/');
  return p;
}

export function docId(pathStr) {
  const p = normalizePath(pathStr);
  const i = p.lastIndexOf('/');
  return i < 0 ? p : p.slice(i + 1);
}

export function parentCollection(pathStr) {
  const p = normalizePath(pathStr);
  const i = p.lastIndexOf('/');
  return i < 0 ? '' : p.slice(0, i);
}

/* ------------------------------------------------------------------ */
/* valores especiais (FieldValue)                                      */
/* ------------------------------------------------------------------ */

function isOp(v) {
  return v && typeof v === 'object' && !Array.isArray(v) && typeof v.__op === 'string';
}

/** Aplica operações (increment, arrayUnion, ...) sobre um valor existente. */
function applyOp(existing, op) {
  switch (op.__op) {
    case 'serverTimestamp':
      return { __crisTs: [Math.floor(Date.now() / 1000), 0] };
    case 'increment': {
      const cur = typeof existing === 'number' ? existing : 0;
      return cur + Number(op.value || 0);
    }
    case 'arrayUnion': {
      const cur = Array.isArray(existing) ? existing.slice() : [];
      for (const v of op.values || []) {
        if (!cur.some(e => JSON.stringify(e) === JSON.stringify(v))) cur.push(v);
      }
      return cur;
    }
    case 'arrayRemove': {
      const cur = Array.isArray(existing) ? existing.slice() : [];
      return cur.filter(e => !(op.values || []).some(v => JSON.stringify(v) === JSON.stringify(e)));
    }
    case 'delete':
      return undefined;
    case 'timestamp':
      return { __crisTs: [op.seconds, op.nanoseconds || 0] };
    default:
      return existing;
  }
}

/** Resolve ops em um mapa de dados (escrita parcial/merge). */
function resolveOps(target, source) {
  const out = { ...target };
  for (const [k, v] of Object.entries(source || {})) {
    if (isOp(v)) {
      const value = applyOp(out[k], v);
      if (value === undefined) delete out[k]; else out[k] = value;
    } else if (v && typeof v === 'object' && !Array.isArray(v)) {
      out[k] = deepMerge(isPlainObject(out[k]) ? out[k] : {}, v);
    } else {
      out[k] = v;
    }
  }
  return out;
}

function isPlainObject(v) {
  return v && typeof v === 'object' && !Array.isArray(v) && !Array.isArray(v.__crisTs);
}

function deepMerge(target, source) {
  const out = { ...target };
  for (const [k, v] of Object.entries(source || {})) {
    if (isOp(v)) {
      const val = applyOp(out[k], v);
      if (val === undefined) delete out[k]; else out[k] = val;
    } else if (isPlainObject(v)) {
      out[k] = deepMerge(isPlainObject(out[k]) ? out[k] : {}, v);
    } else {
      out[k] = v;
    }
  }
  return out;
}

function setByDotPath(target, dotPath, value) {
  const parts = dotPath.split('.');
  let cur = target;
  for (let i = 0; i < parts.length - 1; i++) {
    if (!isPlainObject(cur[parts[i]])) cur[parts[i]] = {};
    cur = cur[parts[i]];
  }
  cur[parts[parts.length - 1]] = value;
}

function getByDotPath(target, dotPath) {
  return dotPath.split('.').reduce((acc, k) => (acc == null ? undefined : acc[k]), target);
}

/* ------------------------------------------------------------------ */
/* documentos                                                          */
/* ------------------------------------------------------------------ */

export function getDoc(p) {
  const key = normalizePath(p);
  const rec = db.docs[key];
  if (!rec) return null;
  return { id: docId(key), path: key, data: rec.data, createdAt: rec.createdAt, updatedAt: rec.updatedAt };
}

export function setDoc(p, data, { merge = false } = {}) {
  const key = normalizePath(p);
  if (!key) throw new Error('caminho inválido');
  const now = Date.now();
  const existing = db.docs[key];
  const clean = JSON.parse(JSON.stringify(data == null ? {} : data));
  let next;
  if (merge && existing) next = resolveOps(existing.data || {}, clean);
  else next = resolveOps({}, clean);
  db.docs[key] = {
    data: next,
    createdAt: existing ? existing.createdAt : now,
    updatedAt: now,
  };
  save();
  return getDoc(key);
}

export function updateDoc(p, data) {
  const key = normalizePath(p);
  const existing = db.docs[key];
  if (!existing) {
    const err = new Error(`No document to update: ${key}`);
    err.code = 'not-found';
    throw err;
  }
  const now = Date.now();
  const clean = JSON.parse(JSON.stringify(data == null ? {} : data));
  const next = { ...existing.data };
  for (const [k, v] of Object.entries(clean)) {
    if (k.includes('.')) {
      if (isOp(v)) {
        const cur = getByDotPath(next, k);
        const val = applyOp(cur, v);
        if (val === undefined) deleteByDotPath(next, k); else setByDotPath(next, k, val);
      } else {
        setByDotPath(next, k, v);
      }
    } else if (isOp(v)) {
      const val = applyOp(next[k], v);
      if (val === undefined) delete next[k]; else next[k] = val;
    } else if (isPlainObject(v)) {
      next[k] = deepMerge(isPlainObject(next[k]) ? next[k] : {}, v);
    } else {
      next[k] = v;
    }
  }
  db.docs[key] = { data: next, createdAt: existing.createdAt, updatedAt: now };
  save();
  return getDoc(key);
}

function deleteByDotPath(target, dotPath) {
  const parts = dotPath.split('.');
  let cur = target;
  for (let i = 0; i < parts.length - 1; i++) {
    if (!isPlainObject(cur[parts[i]])) return;
    cur = cur[parts[i]];
  }
  delete cur[parts[parts.length - 1]];
}

export function deleteDoc(p) {
  const key = normalizePath(p);
  delete db.docs[key];
  save();
}

export function addDoc(collectionPath, data) {
  const col = normalizePath(collectionPath);
  const id = crypto.randomBytes(10).toString('base64url').replace(/[^A-Za-z0-9]/g, 'x').slice(0, 20);
  const p = `${col}/${id}`;
  setDoc(p, data);
  return getDoc(p);
}

/* ------------------------------------------------------------------ */
/* consultas                                                           */
/* ------------------------------------------------------------------ */

function cmpValues(a, b) {
  if (a === b) return 0;
  if (a === undefined || a === null) return -1;
  if (b === undefined || b === null) return 1;
  if (typeof a === 'number' && typeof b === 'number') return a - b;
  if (typeof a === 'string' && typeof b === 'string') return a < b ? -1 : a > b ? 1 : 0;
  if (typeof a === 'boolean' && typeof b === 'boolean') return a === b ? 0 : a ? 1 : -1;
  const sa = JSON.stringify(a); const sb = JSON.stringify(b);
  return sa < sb ? -1 : sa > sb ? 1 : 0;
}

function matchesFilter(doc, f) {
  const { field, op } = f;
  let value;
  if (field === '__name__' || field === 'id') {
    value = f.useId ? doc.id : `${doc.path}`;
  } else {
    value = getByDotPath(doc.data, field);
  }
  const target = f.value;
  switch (op) {
    case '==': return cmpValues(normalizeCmp(value), normalizeCmp(target)) === 0;
    case '!=': return cmpValues(normalizeCmp(value), normalizeCmp(target)) !== 0;
    case '<': return cmpValues(value, target) < 0;
    case '<=': return cmpValues(value, target) <= 0;
    case '>': return cmpValues(value, target) > 0;
    case '>=': return cmpValues(value, target) >= 0;
    case 'array-contains': return Array.isArray(value) && value.some(v => cmpValues(normalizeCmp(v), normalizeCmp(target)) === 0);
    case 'array-contains-any': return Array.isArray(value) && Array.isArray(target) && target.some(t => value.some(v => cmpValues(normalizeCmp(v), normalizeCmp(t)) === 0));
    case 'in': return Array.isArray(target) && target.some(t => cmpValues(normalizeCmp(value), normalizeCmp(t)) === 0);
    case 'not-in': return !Array.isArray(target) || !target.some(t => cmpValues(normalizeCmp(value), normalizeCmp(t)) === 0);
    default: return false;
  }
}

function normalizeCmp(v) {
  // timestamps internos
  if (v && typeof v === 'object' && Array.isArray(v.__crisTs)) return v.__crisTs[0] + v.__crisTs[1] / 1e9;
  return v;
}

export function queryDocs(collectionPath, filters = []) {
  const col = normalizePath(collectionPath);
  const prefix = col ? col + '/' : '';
  const out = [];
  for (const [key, rec] of Object.entries(db.docs)) {
    if (!key.startsWith(prefix)) continue;
    const rest = key.slice(prefix.length);
    if (rest.includes('/')) continue; // só filhos diretos
    const doc = { id: docId(key), path: key, data: rec.data, createdAt: rec.createdAt, updatedAt: rec.updatedAt };
    if (filters.every(f => matchesFilter(doc, f))) out.push(doc);
  }
  return out;
}

export function collectionGroupDocs(collectionId, filters = []) {
  const out = [];
  for (const [key, rec] of Object.entries(db.docs)) {
    const segs = key.split('/');
    if (segs[segs.length - 2] !== collectionId) continue;
    const doc = { id: docId(key), path: key, data: rec.data, createdAt: rec.createdAt, updatedAt: rec.updatedAt };
    if (filters.every(f => matchesFilter(doc, f))) out.push(doc);
  }
  return out;
}

/* ------------------------------------------------------------------ */
/* contas / sessões                                                    */
/* ------------------------------------------------------------------ */

/**
 * E-mail "efetivo" de uma conta.
 *
 * O frontend original exige `currentUser.email` (CharacterList, CharacterSheet e
 * InvazoresCharacterList usam isso como condição para carregar). Contas importadas
 * do Firestore original não têm e-mail (o C.R.I.S. nunca guardou e-mail em
 * users/<uid>), então geramos um endereço interno estável: <uid>@cris.local.
 */
export function effectiveEmail(account) {
  if (!account) return '';
  return account.email || `${account.uid}@cris.local`;
}

export function findAccountByEmail(email) {
  const e = String(email || '').trim().toLowerCase();
  return Object.values(db.accounts).find(a => (a.email || '').toLowerCase() === e) || null;
}

export function getAccount(uid) {
  return db.accounts[uid] || null;
}

export function upsertAccount({ uid, email, displayName, photoURL, provider }) {
  const now = Date.now();
  const existing = db.accounts[uid];
  const account = {
    uid,
    email: email || (existing && existing.email) || '',
    displayName: displayName || (existing && existing.displayName) || '',
    photoURL: photoURL || (existing && existing.photoURL) || '',
    provider: provider || (existing && existing.provider) || 'local',
    createdAt: existing ? existing.createdAt : now,
    lastLoginAt: now,
  };
  db.accounts[uid] = account;
  save();
  return account;
}

export function createAccount({ email, displayName, uid }) {
  return upsertAccount({ uid: uid || crypto.randomBytes(12).toString('hex'), email, displayName, provider: 'local' });
}

export function createSession(uid) {
  const token = crypto.randomBytes(24).toString('hex');
  const now = Date.now();
  db.sessions[token] = { uid, createdAt: now, expiresAt: now + config.tokenTtlSeconds * 1000 };
  save();
  return token;
}

export function getSession(token) {
  if (!token) return null;
  const s = db.sessions[token];
  if (!s) return null;
  if (s.expiresAt < Date.now()) { delete db.sessions[token]; save(); return null; }
  return s;
}

export function deleteSession(token) {
  if (token && db.sessions[token]) { delete db.sessions[token]; save(); }
}

export function deleteAccount(uid) {
  delete db.accounts[uid];
  save();
}
