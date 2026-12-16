/**
 * Emulação dos endpoints REST do Firebase Auth usados pelo SDK (versão web 9/10/11)
 * que permanece embutido no bundle do C.R.I.S.
 *
 *   GET  /__fb/identity/v1/projects?key=...              -> { projectId, authorizedDomains, ... }
 *   POST /__fb/identity/v1/accounts:lookup?key=...       -> { users: [ ... ] }
 *   POST /__fb/identity/v1/accounts:signInWithIdp?key=.. -> { idToken, refreshToken, localId, ... }
 *   POST /__fb/securetoken/v1/token?key=...              -> { access_token, id_token, ... }
 */
import {
  getAccount, findAccountByEmail, upsertAccount, createAccount, effectiveEmail,
} from './store.mjs';
import { config } from './config.mjs';
import { createIdToken, createRefreshToken, decodeIdToken } from './tokens.mjs';
import { readBody, readJson, sendJson, requestHostname } from './http-util.mjs';

function identityError(res, status, message) {
  return sendJson(res, status, { error: { code: status, message, errors: [{ message, domain: 'global', reason: 'invalid' }] } });
}

function toUserRecord(account) {
  const email = effectiveEmail(account);
  return {
    localId: account.uid,
    email,
    emailVerified: true,
    displayName: account.displayName || undefined,
    photoUrl: account.photoURL || undefined,
    passwordHash: undefined,
    createdAt: String(account.createdAt || Date.now()),
    lastLoginAt: String(account.lastLoginAt || Date.now()),
    providerUserInfo: email ? [{
      providerId: account.provider === 'google' ? 'google.com' : 'password',
      federatedId: email,
      email,
      displayName: account.displayName || undefined,
      photoUrl: account.photoURL || undefined,
      rawId: account.uid,
    }] : [],
    customAttributes: '{}',
  };
}

function issueTokens(account) {
  const idToken = createIdToken(account);
  return {
    idToken,
    refreshToken: createRefreshToken(account.uid),
    expiresIn: String(config.tokenTtlSeconds),
    localId: account.uid,
    email: effectiveEmail(account),
    displayName: account.displayName || undefined,
    photoUrl: account.photoURL || undefined,
    registered: true,
    kind: 'identitytoolkit#VerifyPasswordResponse',
  };
}

export async function handleFirebaseRest(req, res, url) {
  const p = url.pathname;
  const method = req.method.toUpperCase();

  /* ------------------------- identitytoolkit v1 ------------------------- */
  if (p === '/__fb/identity/v1/projects' && method === 'GET') {
    const host = requestHostname(req);
    return sendJson(res, 200, {
      projectId: config.projectId,
      authorizedDomains: Array.from(new Set([
        host, 'localhost', '127.0.0.1',
        ...(config.publicUrl ? [new URL(config.publicUrl).hostname] : []),
      ])),
      authDomain: host,
      signInOptions: [],
    });
  }

  if (p === '/__fb/identity/v1/accounts:lookup' && method === 'POST') {
    const body = await readJson(req);
    const payload = decodeIdToken(body.idToken);
    if (!payload || !payload.sub) return identityError(res, 400, 'INVALID_ID_TOKEN');
    const account = getAccount(payload.sub);
    if (!account) return identityError(res, 400, 'USER_NOT_FOUND');
    return sendJson(res, 200, { users: [toUserRecord(account)] });
  }

  if (p === '/__fb/identity/v1/accounts:signInWithIdp' && method === 'POST') {
    const body = await readJson(req);
    // postBody = "id_token=...&providerId=google.com&access_token=..."
    const params = new URLSearchParams(body.postBody || '');
    const idToken = params.get('id_token') || '';
    let email = '', name = '', picture = '', subject = '';
    try {
      const [, payloadB64] = idToken.split('.');
      const claims = JSON.parse(Buffer.from(payloadB64, 'base64url').toString('utf8'));
      email = claims.email || '';
      name = claims.name || '';
      picture = claims.picture || '';
      subject = claims.sub || '';
    } catch { /* token livre */ }
    if (!email) return identityError(res, 400, 'INVALID_IDP_RESPONSE');
    let account = findAccountByEmail(email);
    if (!account) account = createAccount({ email, displayName: name || email.split('@')[0], uid: subject || undefined });
    account = upsertAccount({ uid: account.uid, email, displayName: name || account.displayName, photoURL: picture, provider: 'google' });
    return sendJson(res, 200, issueTokens(account));
  }

  if (p === '/__fb/identity/v1/accounts:delete' && method === 'POST') {
    const body = await readJson(req);
    const payload = decodeIdToken(body.idToken);
    if (payload && payload.sub) {
      const store = await import('./store.mjs');
      store.deleteAccount(payload.sub);
    }
    return sendJson(res, 200, {});
  }

  /* ----------------------------- securetoken ---------------------------- */
  if (p === '/__fb/securetoken/v1/token' || p === '/__fb/securetoken/v1/token?') {
    const raw = (await readBody(req)).toString('utf8');
    const params = new URLSearchParams(raw);
    const refresh = params.get('refresh_token') || '';
    const uid = refresh.split('.')[0];
    const account = uid ? getAccount(uid) : null;
    if (!account) return identityError(res, 400, 'INVALID_REFRESH_TOKEN');
    const idToken = createIdToken(account);
    return sendJson(res, 200, {
      access_token: idToken,
      id_token: idToken,
      expires_in: String(config.tokenTtlSeconds),
      token_type: 'Bearer',
      refresh_token: createRefreshToken(account.uid),
      user_id: account.uid,
      project_id: config.projectId,
    });
  }

  return false;
}
