/*
 * C.R.I.S. — self-host shim
 * ------------------------------------------------------------------
 * Carregado antes do bundle da aplicação. Responsável por:
 *  1. redirecionar os hosts do Google (Firebase Auth) para o servidor local;
 *  2. evitar requisições a terceiros (GTM, typekit, gapi);
 *  3. expor utilidades compartilhadas (window.CRIS).
 */
(function () {
  'use strict';

  var HOSTS = [
    ['https://firestore.googleapis.com', '/__fb/firestore'],
    ['http://firestore.googleapis.com', '/__fb/firestore'],
    ['https://identitytoolkit.googleapis.com', '/__fb/identity'],
    ['http://identitytoolkit.googleapis.com', '/__fb/identity'],
    ['https://securetoken.googleapis.com', '/__fb/securetoken'],
    ['http://securetoken.googleapis.com', '/__fb/securetoken'],
    ['https://www.googleapis.com', '/__fb/googleapis'],
    ['http://www.googleapis.com', '/__fb/googleapis']
  ];

  function rewrite(url) {
    if (typeof url !== 'string') {
      try { url = String(url); } catch (e) { return url; }
    }
    for (var i = 0; i < HOSTS.length; i++) {
      if (url.indexOf(HOSTS[i][0]) === 0) {
        return HOSTS[i][1] + url.slice(HOSTS[i][0].length);
      }
    }
    return url;
  }

  window.CRIS = window.CRIS || {};
  window.CRIS.rewrite = rewrite;

  /* ---------------------- fetch ---------------------- */
  if (window.fetch) {
    var origFetch = window.fetch.bind(window);
    window.fetch = function (input, init) {
      try {
        if (typeof input === 'string' || input instanceof URL) {
          input = rewrite(String(input));
        } else if (input && input.url) {
          var rw = rewrite(input.url);
          if (rw !== input.url) input = new Request(rw, input);
        }
      } catch (e) { /* ignora */ }
      return origFetch(input, init);
    };
  }

  /* ---------------------- XMLHttpRequest ---------------------- */
  var origOpen = XMLHttpRequest.prototype.open;
  XMLHttpRequest.prototype.open = function (method, url) {
    var args = Array.prototype.slice.call(arguments);
    args[1] = rewrite(url);
    return origOpen.apply(this, args);
  };

  /* ---------------------- scripts de terceiros ---------------------- */
  // GTM / analytics / gapi não existem no self-host: devolve um script vazio
  // para não gerar erros de rede nem timeouts.
  var OFFLINE_SCRIPTS = [
    'googletagmanager.com',
    'google-analytics.com',
    'apis.google.com',
    'use.typekit.net',
    'pagead2.googlesyndication.com',
    'adservice.google.com'
  ];

  function isOfflineScript(url) {
    if (!url) return false;
    for (var i = 0; i < OFFLINE_SCRIPTS.length; i++) {
      if (url.indexOf(OFFLINE_SCRIPTS[i]) !== -1) return true;
    }
    return false;
  }

  var origCreateElement = document.createElement.bind(document);
  document.createElement = function (tag, options) {
    var el = origCreateElement(tag, options);
    if (String(tag).toLowerCase() === 'script') {
      var desc = Object.getOwnPropertyDescriptor(HTMLScriptElement.prototype, 'src');
      if (desc && desc.set) {
        try {
          Object.defineProperty(el, 'src', {
            configurable: true,
            get: function () { return desc.get.call(this); },
            set: function (value) {
              if (isOfflineScript(String(value))) {
                // script vazio (dispara onload)
                this.setAttribute('data-cris-offline', String(value));
                desc.set.call(this, 'data:text/javascript,');
              } else {
                desc.set.call(this, rewrite(String(value)));
              }
            }
          });
        } catch (e) { /* ignora */ }
      }
    }
    return el;
  };

  /* ---------------------- popups de login ---------------------- */
  window.CRIS.loginUrl = function (returnTo) {
    var url = '/__cris/login';
    if (returnTo) url += '?return=' + encodeURIComponent(returnTo);
    return url;
  };
})();
