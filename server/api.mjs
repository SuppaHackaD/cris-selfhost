/**
 * API própria usada pelo shim cliente (substitui o Firestore do Firebase).
 *
 *   POST /api/auth/login        { uid }  |  { email, displayName }
 *   POST /api/auth/logout
 *   GET  /api/auth/session
 *   GET  /api/auth/accounts
 *   POST /api/fs/get            { path }
 *   POST /api/fs/query          { collection, filters }
 *   POST /api/fs/set            { path, data, merge }
 *   POST /api/fs/update         { path, data }
 *   POST /api/fs/add            { collection, data }
 *   POST /api/fs/delete         { path }
 *
 * Leitura (/api/fs/get|query) é pública, como no Firestore original; escrita
 * (set|update|add|delete) exige sessão — sem cookie válido responde 401.
 */
import {
  getDoc, setDoc, updateDoc, deleteDoc, addDoc, queryDocs, collectionGroupDocs,
  getAccount, upsertAccount, findAccountByEmail, createAccount,
  createSession, getSession, deleteSession, effectiveEmail,
} from './store.mjs';
import { config } from './config.mjs';
import { createIdToken, createRefreshToken } from './tokens.mjs';
import {
  readJson, sendJson, parseCookies, setCookie, baseUrl,
} from './http-util.mjs';

export function currentAccount(req) {
  const cookies = parseCookies(req);
  const session = getSession(cookies[config.cookieName]);
  if (!session) return null;
  return getAccount(session.uid);
}

export function currentUid(req) {
  const acc = currentAccount(req);
  return acc ? acc.uid : null;
}

const HOMEBREW_COLLECTIONS = new Set(['homebrewClasses', 'homebrewOrigins', 'homebrewTrails', 'homebrewPowers']);
function canManageHomebrew(req) {
  const account = currentAccount(req);
  if (!account) return false;
  if (config.adminEmails.includes((account.email || '').toLowerCase())) return true;
  const user = getDoc(`users/${account.uid}`);
  return Number(user?.data?.tier || 0) >= 7;
}
function homebrewPath(path) {
  return HOMEBREW_COLLECTIONS.has(String(path || '').split('/')[0]);
}

/** Conta como o app espera (com e-mail efetivo — nunca vazio). */
function sessionAccount(account) {
  if (!account) return account;
  return { ...account, email: effectiveEmail(account) };
}

function tokensFor(account) {
  const idToken = createIdToken(account);
  return {
    idToken,
    accessToken: idToken,
    refreshToken: createRefreshToken(),
    expiresIn: config.tokenTtlSeconds,
    expirationTime: Date.now() + config.tokenTtlSeconds * 1000,
  };
}

/** Garante que existe o documento users/<uid> que o app espera. */
function ensureUserDoc(account) {
  const existing = getDoc(`users/${account.uid}`);
  if (!existing) {
    setDoc(`users/${account.uid}`, {
      uid: account.uid,
      name: account.displayName || account.email || 'Agente',
      email: account.email || '',
      pictureURL: account.photoURL || '',
      pictureFullPath: '',
      tier: config.adminEmails.includes((account.email || '').toLowerCase()) ? 7 : 0,
      campaignsId: [],
      notifications: [],
      createdAt: Date.now(),
    });
  } else if (account.email && config.adminEmails.includes(account.email.toLowerCase())) {
    if ((existing.data.tier || 0) < 7) updateDoc(`users/${account.uid}`, { tier: 7 });
  }
  return getDoc(`users/${account.uid}`);
}

export async function handleApi(req, res, url) {
  const pathname = url.pathname.replace(/\/+$/, '');
  const method = req.method.toUpperCase();

  /* ------------------------------- auth ------------------------------- */
  if (pathname === '/api/auth/session' && method === 'GET') {
    const account = currentAccount(req);
    if (!account) return sendJson(res, 200, { user: null });
    const tokens = tokensFor(account);
    return sendJson(res, 200, { user: sessionAccount(account), tokens });
  }

  if (pathname === '/api/auth/accounts' && method === 'GET') {
    const dbMod = await import('./store.mjs');
    const q = (url.searchParams.get('q') || '').trim().toLowerCase();
    const limitParam = Number(url.searchParams.get('limit') || 0);
    const limit = limitParam > 0 ? Math.min(Math.floor(limitParam), 500) : (q ? 50 : 30);
    let all = Object.values(dbMod.getDb().accounts);
    if (q) {
      all = all.filter(a =>
        (a.displayName || '').toLowerCase().includes(q) ||
        (a.email || '').toLowerCase().includes(q) ||
        String(a.uid || '').toLowerCase().includes(q));
    }
    // usadas por último aparecem primeiro; entre as nunca usadas, ordem alfabética
    all.sort((a, b) => (b.lastLoginAt || 0) - (a.lastLoginAt || 0) ||
      String(a.displayName || a.email || '').localeCompare(String(b.displayName || b.email || ''), 'pt-BR'));
    const total = all.length;
    const accounts = all.slice(0, limit).map(a => ({
      uid: a.uid, email: a.email, displayName: a.displayName, photoURL: a.photoURL, provider: a.provider,
    }));
    return sendJson(res, 200, { accounts, total, openRegistration: config.allowOpenRegistration, google: !!config.googleClientId });
  }

  if (pathname === '/api/auth/login' && method === 'POST') {
    const body = await readJson(req);
    let account = null;
    if (body.uid) {
      account = getAccount(body.uid);
    } else if (body.email) {
      const email = String(body.email).trim();
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return sendJson(res, 400, { error: 'invalid-email' });
      account = findAccountByEmail(email);
      if (!account) {
        if (!config.allowOpenRegistration && !config.adminEmails.includes(email.toLowerCase())) {
          return sendJson(res, 403, { error: 'registration-closed' });
        }
        account = createAccount({ email, displayName: String(body.displayName || email.split('@')[0]).slice(0, 60) });
      } else if (body.displayName) {
        account = upsertAccount({ uid: account.uid, displayName: String(body.displayName).slice(0, 60) });
      }
    } else {
      return sendJson(res, 400, { error: 'missing-identifier' });
    }
    if (!account) return sendJson(res, 404, { error: 'account-not-found' });
    account = upsertAccount({ uid: account.uid });
    const token = createSession(account.uid);
    setCookie(res, config.cookieName, token);
    ensureUserDoc(account);
    return sendJson(res, 200, { user: sessionAccount(account), tokens: tokensFor(account) });
  }

  if (pathname === '/api/auth/logout' && method === 'POST') {
    const cookies = parseCookies(req);
    deleteSession(cookies[config.cookieName]);
    setCookie(res, config.cookieName, '', { maxAge: 0 });
    return sendJson(res, 200, { ok: true });
  }

  /* ------------------------------ firestore --------------------------- */
  // Leitura é pública (como no Firestore original: ficha/homebrew públicos);
  // escrita exige sessão — sem isso qualquer um com a URL poderia alterar o banco.
  const uid = currentUid(req);
  const needsLogin = () => {
    if (uid) return false;
    sendJson(res, 401, { error: 'unauthorized' });
    return true;
  };

  if (pathname === '/api/fs/get' && method === 'POST') {
    const body = await readJson(req);
    const doc = getDoc(body.path);
    return sendJson(res, 200, { doc });
  }

  if (pathname === '/api/fs/query' && method === 'POST') {
    const body = await readJson(req);
    const filters = Array.isArray(body.filters) ? body.filters : [];
    const docs = body.group
      ? collectionGroupDocs(body.group, filters)
      : queryDocs(body.collection, filters);
    if (body.limit) docs.splice(Number(body.limit));
    return sendJson(res, 200, { docs });
  }

  if (pathname === '/api/fs/set' && method === 'POST') {
    if (needsLogin()) return true;
    const body = await readJson(req);
    if (!body.path) return sendJson(res, 400, { error: 'missing-path' });
    if (homebrewPath(body.path) && !canManageHomebrew(req)) return sendJson(res, 403, { error: 'admin-required' });
    const doc = setDoc(body.path, body.data || {}, { merge: !!body.merge });
    return sendJson(res, 200, { doc });
  }

  if (pathname === '/api/fs/update' && method === 'POST') {
    if (needsLogin()) return true;
    const body = await readJson(req);
    if (homebrewPath(body.path) && !canManageHomebrew(req)) return sendJson(res, 403, { error: 'admin-required' });
    try {
      const doc = updateDoc(body.path, body.data || {});
      return sendJson(res, 200, { doc });
    } catch (e) {
      if (e.code === 'not-found') return sendJson(res, 404, { error: 'not-found' });
      throw e;
    }
  }

  if (pathname === '/api/fs/add' && method === 'POST') {
    if (needsLogin()) return true;
    const body = await readJson(req);
    if (HOMEBREW_COLLECTIONS.has(String(body.collection || '')) && !canManageHomebrew(req)) return sendJson(res, 403, { error: 'admin-required' });
    const doc = addDoc(body.collection, body.data || {});
    return sendJson(res, 200, { doc });
  }

  if (pathname === '/api/fs/delete' && method === 'POST') {
    if (needsLogin()) return true;
    const body = await readJson(req);
    if (homebrewPath(body.path) && !canManageHomebrew(req)) return sendJson(res, 403, { error: 'admin-required' });
    deleteDoc(body.path);
    return sendJson(res, 200, { ok: true });
  }

  if (pathname === '/api/health') {
    return sendJson(res, 200, { ok: true, uid, time: Date.now() });
  }

  return false;
}
