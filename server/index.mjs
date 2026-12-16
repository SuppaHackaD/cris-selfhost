#!/usr/bin/env node
/**
 * C.R.I.S. — servidor self-host
 * ------------------------------------------------------------------
 * Serve a cópia estática do site e substitui o backend do Firebase
 * (Auth + Firestore + Storage) por endpoints locais.
 *
 * Uso: node server/index.mjs   (ou npm start)
 */
import http from 'node:http';
import { config } from './config.mjs';
import { load, saveNow } from './store.mjs';
import { serveStatic } from './static.mjs';
import { handleApi } from './api.mjs';
import { handleFirebaseRest } from './firebase-rest.mjs';
import { handleStorage } from './storage.mjs';
import { renderLoginPage, oauthStart, oauthCallback } from './login.mjs';
import { sendJson } from './http-util.mjs';

load();

const server = http.createServer(async (req, res) => {
  const started = Date.now();
  let url;
  try {
    url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  } catch {
    res.writeHead(400); res.end('bad request'); return;
  }

  res.setHeader('X-Content-Type-Options', 'nosniff');

  try {
    /* ------------------------------ login UI ------------------------------ */
    if (url.pathname === '/__cris/login') { renderLoginPage(req, res, url); return; }
    if (url.pathname === '/api/auth/google/start') { oauthStart(req, res, url); return; }
    if (url.pathname === '/api/auth/google/callback') { await oauthCallback(req, res, url); return; }

    /* ------------------------------ API local ------------------------------ */
    if (url.pathname.startsWith('/api/')) {
      const handled = await handleApi(req, res, url);
      if (handled !== false) return;
      sendJson(res, 404, { error: 'not-found' });
      return;
    }

    /* -------------------------- Firebase compat --------------------------- */
    if (url.pathname.startsWith('/__fb/identity/') || url.pathname.startsWith('/__fb/securetoken/')) {
      const handled = await handleFirebaseRest(req, res, url);
      if (handled !== false) return;
      sendJson(res, 404, { error: { code: 404, message: 'not found' } });
      return;
    }
    if (url.pathname.startsWith('/__fb/googleapis/')) {
      // relyingparty v3 (usado apenas por fluxos legados)
      return sendJson(res, 200, {});
    }
    if (url.pathname.startsWith('/__fb/firestore/')) {
      return sendJson(res, 200, {});
    }

    /* ------------------------- Firebase Storage (REST) --------------------- */
    if (url.pathname.startsWith('/v0/b/')) {
      const handled = await handleStorage(req, res, url);
      if (handled !== false) return;
    }

    /* ------------------------------ estáticos ------------------------------ */
    if (serveStatic(req, res, url)) return;

    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('404');
  } catch (err) {
    console.error('[erro]', req.method, url.pathname, err);
    if (!res.headersSent) sendJson(res, 500, { error: 'internal', message: String(err && err.message) });
    else res.end();
  } finally {
    if (process.env.ACCESS_LOG === '1') {
      console.log(`${req.method} ${url.pathname}${url.search} ${res.statusCode} ${Date.now() - started}ms`);
    }
  }
});

server.listen(config.port, config.host, () => {
  console.log(`\n  C.R.I.S. self-host rodando em http://localhost:${config.port}`);
  console.log(`  Dados: ${config.dataDir}`);
  console.log(`  Google OAuth: ${config.googleClientId ? 'ativo' : 'desativado (login local)'}\n`);
});

function shutdown() {
  try { saveNow(); } catch { /* ignora */ }
  server.close(() => process.exit(0));
  setTimeout(() => process.exit(0), 500);
}
process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
