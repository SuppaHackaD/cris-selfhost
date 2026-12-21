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

  /* ------------------ domínio original -> host local ------------------ */
  // Vários links do app eram absolutos para crisordemparanormal.com (convite de
  // campanha, compartilhar ficha, portrait do OBS...). Os bundles já foram
  // corrigidos, mas isto garante que qualquer sobra aponte para o host atual.
  var OLD_HOST = /^https?:\/\/(www\.)?crisordemparanormal\.com(\/|$)/i;
  function localize(url) {
    if (typeof url !== 'string' || !OLD_HOST.test(url)) return url;
    return window.location.origin + url.replace(OLD_HOST, '/');
  }
  window.CRIS.localize = localize;

  function fixOldHost() {
    var links = document.querySelectorAll('a[href]');
    for (var i = 0; i < links.length; i++) {
      var href = links[i].getAttribute('href') || '';
      if (OLD_HOST.test(href)) links[i].setAttribute('href', localize(href));
      // Atalho para o organizador novo, sem alterar a navegação original.
      if (links[i].textContent.trim() === 'Homebrew' && !document.getElementById('cris-homebrew-manager-link')) {
        var manager = document.createElement('a');
        manager.id = 'cris-homebrew-manager-link';
        manager.className = links[i].className || 'nav-link';
        manager.href = '/__cris/homebrew-manager.html';
        manager.textContent = 'Organizar';
        manager.style.marginLeft = '8px';
        links[i].parentNode.insertBefore(manager, links[i].nextSibling);
      }
    }
  }

  function startFix() {
    fixOldHost();
    if (!window.MutationObserver || !document.documentElement) return;
    var mo = new MutationObserver(function (muts) {
      for (var i = 0; i < muts.length; i++) {
        if (muts[i].addedNodes && muts[i].addedNodes.length) { fixOldHost(); return; }
      }
    });
    mo.observe(document.documentElement, { childList: true, subtree: true });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', startFix);
  else startFix();

  // links copiados ("Copiar" do convite, compartilhar ficha) também saem locais
  if (navigator.clipboard && navigator.clipboard.writeText) {
    var origWriteText = navigator.clipboard.writeText.bind(navigator.clipboard);
    navigator.clipboard.writeText = function (text) {
      return origWriteText(localize(text));
    };
  }
})();
