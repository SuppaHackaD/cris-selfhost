/**
 * Página de login do self-host (/__cris/login) + OAuth opcional do Google.
 */
import { config } from './config.mjs';
import { sendText, readJson, sendJson, baseUrl, setCookie, parseCookies } from './http-util.mjs';
import { createSession, upsertAccount, findAccountByEmail, getAccount } from './store.mjs';
import { createIdToken, createRefreshToken } from './tokens.mjs';

function esc(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function page({ title, body, script = '' }) {
  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<link rel="icon" href="/assets/cris-icon-CsAI_VB6.png">
<style>
  :root { color-scheme: dark; }
  * { box-sizing: border-box; }
  body { margin: 0; min-height: 100vh; display: flex; align-items: center; justify-content: center;
    background: #0f0b16; color: #fff3ff; font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif; }
  .card { width: min(460px, 92vw); background: #17111f; border: 1px solid #3a2b52; border-radius: 16px; padding: 28px; }
  h1 { font-size: 1.35rem; margin: 0 0 6px; color: #c69cff; letter-spacing: .02em; }
  p.sub { margin: 0 0 18px; font-size: .85rem; color: #b9a8d0; }
  label { display: block; font-size: .75rem; text-transform: uppercase; letter-spacing: .08em; color: #b59be0; margin: 14px 0 6px; }
  input { width: 100%; padding: 10px 12px; border-radius: 8px; border: 1px solid #3a2b52; background: #0f0b16; color: #fff; font-size: .95rem; }
  input:focus { outline: 2px solid #a347ff; outline-offset: 1px; }
  button { cursor: pointer; border: 0; border-radius: 8px; padding: 11px 14px; font-size: .92rem; font-weight: 600; }
  .primary { width: 100%; margin-top: 18px; background: #a347ff; color: #fff; }
  .primary:hover { background: #b566ff; }
  .ghost { width: 100%; margin-top: 10px; background: #2a1f3a; color: #e8d9ff; }
  .ghost:hover { background: #38294d; }
  .accounts { display: flex; flex-direction: column; gap: 8px; margin-bottom: 6px; max-height: 260px; overflow-y: auto; padding-right: 2px; }
  .account { display: flex; align-items: center; gap: 10px; background: #21172e; border: 1px solid #3a2b52; border-radius: 10px;
    padding: 9px 12px; text-align: left; color: inherit; width: 100%; }
  .account:hover { border-color: #a347ff; }
  .avatar { width: 32px; height: 32px; border-radius: 50%; background: #a347ff; display: grid; place-items: center; font-weight: 700; }
  .account small { display: block; color: #b9a8d0; font-weight: 400; }
  .account-count { margin: 6px 0 0; font-size: .72rem; color: #8d7aa8; }
  #acc-search { margin-bottom: 10px; }
  .divider { margin: 18px 0 4px; font-size: .72rem; text-transform: uppercase; letter-spacing: .12em; color: #7e6a9b; }
  .error { margin-top: 12px; color: #ff8f8f; font-size: .85rem; min-height: 1.1em; }
  .ok { margin-top: 12px; color: #8fffb0; font-size: .9rem; }
</style>
</head>
<body>
<div class="card">${body}</div>
<script>window.CRIS_API_KEY = ${JSON.stringify(config.apiKey)};</script>
<script src="/__cris/login-client.js"></script>
<script>${script}</script>
</body>
</html>`;
}

export function renderLoginPage(req, res, url) {
  const google = !!config.googleClientId;
  const body = `
  <h1>C.R.I.S. — Entrar</h1>
  <p class="sub">Servidor local (self-host) · sem Firebase</p>
  <div id="accounts-box" style="display:none">
    <div class="divider" style="margin-top:0">Contas neste servidor</div>
    <input id="acc-search" type="search" placeholder="Buscar conta por nome, e-mail ou uid" autocomplete="off">
    <div class="accounts" id="accounts"></div>
    <div class="account-count" id="acc-count"></div>
  </div>
  ${google ? `<button class="ghost" id="google">Entrar com Google</button><div class="divider">ou</div>` : ''}
  <form id="form">
    <label for="email">E-mail</label>
    <input id="email" type="email" autocomplete="email" required placeholder="agente@ordem.com">
    <label for="name">Nome do agente</label>
    <input id="name" type="text" maxlength="60" placeholder="Opcional">
    <button class="primary" type="submit">Entrar / Criar conta</button>
  </form>
  <div class="error" id="error"></div>`;

  const script = `
  var errorEl = document.getElementById('error');
  function showError(msg) { errorEl.textContent = msg || ''; }

  function done(data) {
    return CrisLogin.writeSession(data.user, data.tokens).then(function () {
      errorEl.className = 'ok';
      errorEl.textContent = 'Entrando...';
      CrisLogin.finish();
    });
  }

  var box = document.getElementById('accounts-box');
  var list = document.getElementById('accounts');
  var countEl = document.getElementById('acc-count');
  var searchEl = document.getElementById('acc-search');
  var debounceTimer = null;

  function renderAccounts(data, q) {
    if (!data.accounts || !data.accounts.length) {
      if (!q) { box.style.display = 'none'; return; }
      list.innerHTML = '';
      countEl.textContent = 'Nenhuma conta encontrada.';
      return;
    }
    box.style.display = '';
    var html = '';
    data.accounts.forEach(function (a) {
      var initial = (a.displayName || a.email || '?').trim().charAt(0).toUpperCase();
      html += '<button class="account" data-uid="' + a.uid + '">' +
        '<span class="avatar">' + initial + '</span>' +
        '<span><b>' + escapeHtml(a.displayName || a.email || a.uid) + '</b><small>' + escapeHtml(a.email || '') + '</small></span></button>';
    });
    list.innerHTML = html;
    var shown = data.accounts.length;
    var total = data.total != null ? data.total : shown;
    countEl.textContent = total > shown
      ? 'Mostrando ' + shown + ' de ' + total + ' — refine a busca para ver outras'
      : (total > 1 ? total + ' contas' : '');
    list.querySelectorAll('.account').forEach(function (btn) {
      btn.addEventListener('click', function () {
        showError('');
        CrisLogin.login({ uid: btn.getAttribute('data-uid') }).then(done).catch(function (e) { showError(e.message); });
      });
    });
  }

  function escapeHtml(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function loadAccounts(q) {
    fetch('/api/auth/accounts' + (q ? '?q=' + encodeURIComponent(q) : ''))
      .then(function (r) { return r.json(); })
      .then(function (data) { renderAccounts(data, q); })
      .catch(function () {});
  }

  loadAccounts('');

  searchEl.addEventListener('input', function () {
    clearTimeout(debounceTimer);
    var q = searchEl.value.trim();
    debounceTimer = setTimeout(function () { loadAccounts(q); }, 250);
  });

  var googleBtn = document.getElementById('google');
  if (googleBtn) googleBtn.addEventListener('click', function () {
    location.href = '/api/auth/google/start?return=' + encodeURIComponent(new URLSearchParams(location.search).get('return') || '/');
  });

  document.getElementById('form').addEventListener('submit', function (ev) {
    ev.preventDefault();
    showError('');
    var email = document.getElementById('email').value.trim();
    var name = document.getElementById('name').value.trim();
    CrisLogin.login({ email: email, displayName: name }).then(done).catch(function (e) {
      showError(e.message === 'registration-closed' ? 'Cadastro fechado neste servidor.' : 'Não foi possível entrar: ' + e.message);
    });
  });`;

  sendText(res, 200, page({ title: 'Entrar — C.R.I.S.', body, script }), 'text/html; charset=utf-8');
}

/* ------------------------------- OAuth Google ------------------------------- */

export function oauthStart(req, res, url) {
  if (!config.googleClientId) return sendText(res, 404, 'Google OAuth não configurado');
  const returnTo = url.searchParams.get('return') || '/';
  const redirectUri = `${baseUrl(req)}/api/auth/google/callback`;
  const state = Buffer.from(JSON.stringify({ returnTo, t: Date.now() })).toString('base64url');
  const p = new URLSearchParams({
    client_id: config.googleClientId,
    redirect_uri: redirectUri,
    response_type: 'code',
    scope: 'openid email profile',
    state,
    prompt: 'select_account',
  });
  res.writeHead(302, { Location: `https://accounts.google.com/o/oauth2/v2/auth?${p.toString()}` });
  res.end();
}

export async function oauthCallback(req, res, url) {
  if (!config.googleClientId || !config.googleClientSecret) return sendText(res, 404, 'Google OAuth não configurado');
  const code = url.searchParams.get('code');
  if (!code) return sendText(res, 400, 'código ausente');
  const redirectUri = `${baseUrl(req)}/api/auth/google/callback`;

  const tokenRes = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      code,
      client_id: config.googleClientId,
      client_secret: config.googleClientSecret,
      redirect_uri: redirectUri,
      grant_type: 'authorization_code',
    }),
  });
  if (!tokenRes.ok) return sendText(res, 502, 'falha ao obter token do Google: ' + await tokenRes.text());
  const tokenJson = await tokenRes.json();

  const userRes = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
    headers: { Authorization: `Bearer ${tokenJson.access_token}` },
  });
  if (!userRes.ok) return sendText(res, 502, 'falha ao obter dados do usuário');
  const gu = await userRes.json();

  let account = findAccountByEmail(gu.email);
  if (!account) {
    account = upsertAccount({ uid: gu.sub, email: gu.email, displayName: gu.name || gu.email, photoURL: gu.picture, provider: 'google' });
  } else {
    account = upsertAccount({ uid: account.uid, email: gu.email, displayName: gu.name || account.displayName, photoURL: gu.picture, provider: 'google' });
  }

  const session = createSession(account.uid);
  setCookie(res, config.cookieName, session);

  const tokens = {
    idToken: createIdToken(account),
    refreshToken: createRefreshToken(account.uid),
    expiresIn: config.tokenTtlSeconds,
    expirationTime: Date.now() + config.tokenTtlSeconds * 1000,
  };

  // garante users/<uid>
  try {
    const { getDoc, setDoc } = await import('./store.mjs');
    if (!getDoc(`users/${account.uid}`)) {
      setDoc(`users/${account.uid}`, {
        uid: account.uid, name: account.displayName, email: account.email, pictureURL: account.photoURL || '',
        pictureFullPath: '', tier: 0, campaignsId: [], notifications: [], createdAt: Date.now(),
      });
    }
  } catch { /* ignora */ }

  const body = `
  <h1>Entrando com Google...</h1>
  <p class="sub">${esc(account.email)}</p>`;
  const script = `
  var data = ${JSON.stringify({ user: account, tokens })};
  CrisLogin.writeSession(data.user, data.tokens).then(function () {
    CrisLogin.finish();
  });`;
  sendText(res, 200, page({ title: 'Entrar — C.R.I.S.', body, script }), 'text/html; charset=utf-8');
}
