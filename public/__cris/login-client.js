/*
 * C.R.I.S. — self-host: login (cliente)
 * ------------------------------------------------------------------
 * Grava a sessão no IndexedDB no mesmo formato que o Firebase Auth
 * usa ("firebaseLocalStorageDb" / "firebaseLocalStorage"), para que o
 * SDK (que continua no bundle) reconheça o usuário logado no reload.
 */
(function () {
  'use strict';

  function openDb() {
    return new Promise(function (resolve, reject) {
      var req = indexedDB.open('firebaseLocalStorageDb', 1);
      req.onupgradeneeded = function () {
        try { req.result.createObjectStore('firebaseLocalStorage', { keyPath: 'fbase_key' }); } catch (e) { /* já existe */ }
      };
      req.onsuccess = function () { resolve(req.result); };
      req.onerror = function () { reject(req.error); };
    });
  }

  function buildUser(user, tokens) {
    var providerId = user.provider === 'google' ? 'google.com' : 'password';
    return {
      uid: user.uid,
      email: user.email || undefined,
      emailVerified: !!user.email,
      displayName: user.displayName || undefined,
      isAnonymous: false,
      photoURL: user.photoURL || undefined,
      providerData: user.email ? [{
        providerId: providerId,
        uid: user.email,
        displayName: user.displayName || null,
        email: user.email,
        phoneNumber: null,
        photoURL: user.photoURL || null
      }] : [],
      stsTokenManager: {
        refreshToken: tokens.refreshToken,
        accessToken: tokens.idToken,
        expirationTime: tokens.expirationTime
      },
      createdAt: String(user.createdAt || Date.now()),
      lastLoginAt: String(Date.now()),
      apiKey: window.CRIS_API_KEY,
      appName: '[DEFAULT]'
    };
  }

  function writeSession(user, tokens) {
    var record = {
      fbase_key: 'firebase:authUser:' + window.CRIS_API_KEY + ':[DEFAULT]',
      value: buildUser(user, tokens)
    };
    return openDb().then(function (db) {
      return new Promise(function (resolve, reject) {
        var tx = db.transaction(['firebaseLocalStorage'], 'readwrite');
        tx.objectStore('firebaseLocalStorage').put(record);
        tx.oncomplete = function () { resolve(); };
        tx.onerror = function () { reject(tx.error); };
      });
    });
  }

  function clearSession() {
    return openDb().then(function (db) {
      return new Promise(function (resolve) {
        var tx = db.transaction(['firebaseLocalStorage'], 'readwrite');
        tx.objectStore('firebaseLocalStorage').delete('firebase:authUser:' + window.CRIS_API_KEY + ':[DEFAULT]');
        tx.oncomplete = function () { resolve(); };
        tx.onerror = function () { resolve(); };
      });
    });
  }

  function finish() {
    var params = new URLSearchParams(location.search);
    var returnTo = params.get('return');
    if (window.opener) {
      try { window.opener.location.reload(); } catch (e) { /* origem diferente */ }
      setTimeout(function () { window.close(); }, 150);
    } else {
      location.href = returnTo || '/';
    }
  }

  window.CrisLogin = {
    writeSession: writeSession,
    clearSession: clearSession,
    finish: finish,
    login: function (payload) {
      return fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        credentials: 'same-origin'
      }).then(function (r) {
        if (!r.ok) return r.json().then(function (j) { throw new Error(j.error || 'login-failed'); });
        return r.json();
      });
    }
  };
})();
