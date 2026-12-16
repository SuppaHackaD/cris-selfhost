/*
 * C.R.I.S. — self-host: camada de dados no cliente
 * ------------------------------------------------------------------
 * Reimplementa a pequena superfície do Firestore usada pelo app
 * (doc/collection/query/where/getDoc/getDocs/setDoc/updateDoc/addDoc/
 *  deleteDoc/onSnapshot + FieldValues), falando com o servidor local
 * em /api/fs/*.
 */
(function () {
  'use strict';

  var CRIS = window.CRIS = window.CRIS || {};

  /* =============================== util =============================== */

  function api(path, body) {
    return fetch(path, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body || {}),
      credentials: 'same-origin'
    }).then(function (res) {
      if (res.status === 404) {
        var err = new Error('No document to update');
        err.code = 'not-found';
        throw err;
      }
      if (!res.ok) {
        var e2 = new Error('request failed: ' + res.status);
        e2.code = 'unknown';
        throw e2;
      }
      return res.json();
    });
  }

  function norm(p) {
    return String(p == null ? '' : p).replace(/^\/+|\/+$/g, '').replace(/\/{2,}/g, '/');
  }

  function joinSegments(base, segments) {
    var parts = [];
    if (base) parts.push(norm(base));
    for (var i = 0; i < segments.length; i++) {
      var s = segments[i];
      if (s === undefined || s === null || s === '') continue;
      parts.push(String(s).replace(/^\/+|\/+$/g, ''));
    }
    return norm(parts.join('/'));
  }

  function randomId() {
    var chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    var out = '';
    var arr = new Uint8Array(20);
    (window.crypto || window.msCrypto).getRandomValues(arr);
    for (var i = 0; i < 20; i++) out += chars[arr[i] % chars.length];
    return out;
  }

  /* =========================== FieldValues =========================== */

  function ServerTimestamp() { this.__crisFV = 'serverTimestamp'; }
  ServerTimestamp.prototype.__toOp = function () { return { __op: 'serverTimestamp' }; };

  function ArrayUnion(values) { this.__crisFV = 'arrayUnion'; this.values = values; }
  ArrayUnion.prototype.__toOp = function () { return { __op: 'arrayUnion', values: encode(this.values) }; };

  function ArrayRemove(values) { this.__crisFV = 'arrayRemove'; this.values = values; }
  ArrayRemove.prototype.__toOp = function () { return { __op: 'arrayRemove', values: encode(this.values) }; };

  function Increment(value) { this.__crisFV = 'increment'; this.value = value; }
  Increment.prototype.__toOp = function () { return { __op: 'increment', value: this.value }; };

  function DocumentId() { this.__crisFV = 'documentId'; }
  DocumentId.prototype.__toOp = function () { return { __op: 'documentId' }; };

  function serverTimestamp() { return new ServerTimestamp(); }
  function arrayUnion() { return new ArrayUnion(Array.prototype.slice.call(arguments)); }
  function arrayRemove() { return new ArrayRemove(Array.prototype.slice.call(arguments)); }
  function increment(n) { return new Increment(n); }
  function documentId() { return new DocumentId(); }

  /* ========================= encerramento de valores ========================= */

  function encode(v) {
    if (v === null || v === undefined) return v === undefined ? undefined : null;
    if (Array.isArray(v)) return v.map(encode);
    if (typeof v === 'object') {
      if (v.__crisFV) {
        if (typeof v.__toOp === 'function') return v.__toOp();
        return { __op: v.__crisFV };
      }
      if (v instanceof Date) {
        var ms = v.getTime();
        return { __op: 'timestamp', seconds: Math.floor(ms / 1000), nanoseconds: (ms % 1000) * 1000000 };
      }
      var out = {};
      for (var k in v) {
        if (!Object.prototype.hasOwnProperty.call(v, k)) continue;
        if (v[k] === undefined) continue;
        out[k] = encode(v[k]);
      }
      return out;
    }
    return v;
  }

  function makeTimestamp(seconds, nanoseconds) {
    var t = { seconds: seconds, nanoseconds: nanoseconds || 0 };
    try {
      Object.defineProperties(t, {
        toDate: { value: function () { return new Date(this.seconds * 1000 + Math.floor(this.nanoseconds / 1e6)); } },
        toMillis: { value: function () { return this.seconds * 1000 + Math.floor(this.nanoseconds / 1e6); } },
        isEqual: { value: function (o) { return !!o && o.seconds === this.seconds && o.nanoseconds === this.nanoseconds; } },
        toString: { value: function () { return 'Timestamp(' + this.seconds + ',' + this.nanoseconds + ')'; } }
      });
    } catch (e) { /* ignora */ }
    return t;
  }

  // URLs antigas do Firebase Storage (fotos de perfil/ameaça/campanha importadas
  // do C.R.I.S. original) são servidas pelo próprio host local.
  var STORAGE_ORIGIN = 'https://firebasestorage.googleapis.com';
  function localUrl(s) {
    return s.charAt(0) === '/' ? s : s.slice(STORAGE_ORIGIN.length);
  }

  function revive(v) {
    if (typeof v === 'string') {
      return v.indexOf(STORAGE_ORIGIN + '/v0/b/') === 0 ? localUrl(v) : v;
    }
    if (Array.isArray(v)) return v.map(revive);
    if (v && typeof v === 'object') {
      if (Array.isArray(v.__crisTs)) return makeTimestamp(v.__crisTs[0], v.__crisTs[1]);
      var out = {};
      for (var k in v) {
        if (!Object.prototype.hasOwnProperty.call(v, k)) continue;
        out[k] = revive(v[k]);
      }
      return out;
    }
    return v;
  }

  function deepClone(v) {
    if (Array.isArray(v)) return v.map(deepClone);
    if (v && typeof v === 'object') {
      if (typeof v.toDate === 'function' && typeof v.seconds === 'number') {
        return makeTimestamp(v.seconds, v.nanoseconds || 0);
      }
      var out = {};
      for (var k in v) {
        if (!Object.prototype.hasOwnProperty.call(v, k)) continue;
        out[k] = deepClone(v[k]);
      }
      return out;
    }
    return v;
  }

  /* ============================== refs ============================== */

  var DB = { __crisDb: true, name: 'local', projectId: 'cris-ordem-paranormal' };

  function getFirestore() { return DB; }

  function collection(parent) {
    var base = '';
    if (parent && parent.__crisDb) base = '';
    else if (parent && (parent.__cris === 'doc' || parent.__cris === 'collection')) base = parent.path;
    var segs = Array.prototype.slice.call(arguments, parent && (parent.__crisDb || parent.__cris) ? 1 : 0);
    var path = joinSegments(base, segs);
    var i = path.lastIndexOf('/');
    return {
      __cris: 'collection',
      path: path,
      id: i < 0 ? path : path.slice(i + 1),
      db: DB,
      parent: i < 0 ? null : docRef(path.slice(0, i))
    };
  }

  function docRef(path) {
    var p = norm(path);
    var i = p.lastIndexOf('/');
    return {
      __cris: 'doc',
      path: p,
      id: i < 0 ? p : p.slice(i + 1),
      collection: i < 0 ? collection(null, p) : collection(null, p.slice(0, i)),
      db: DB
    };
  }

  function doc(parent) {
    var base = '';
    if (parent && parent.__crisDb) base = '';
    else if (parent && (parent.__cris === 'doc' || parent.__cris === 'collection')) base = parent.path;
    else if (parent && typeof parent === 'object' && !parent.__cris) {
      // objeto desconhecido (normalmente significa que o override de getFirestore não foi aplicado)
      console.warn('[cris-fs] doc() recebeu um primeiro argumento inesperado:', parent);
    }
    var segs = Array.prototype.slice.call(arguments, parent && (parent.__crisDb || parent.__cris) ? 1 : 0);
    var path;
    if (segs.length === 0) {
      path = joinSegments(base, [randomId()]);
    } else {
      path = joinSegments(base, segs);
    }
    var p = docRef(path);
    p.db = (parent && parent.db) || DB;
    if (parent && parent.__cris === 'collection') p.collection = parent;
    return p;
  }

  function where(field, op, value) {
    var f = field && field.__crisFV === 'documentId' ? '__name__' : field;
    return {
      __cris: 'where',
      field: f,
      op: op,
      value: encode(value),
      useId: !!(field && field.__crisFV === 'documentId'),
      isId: !!(field && field.__crisFV === 'documentId')
    };
  }

  function query(collectionRef) {
    var constraints = Array.prototype.slice.call(arguments, 1).filter(Boolean);
    var basePath = collectionRef && collectionRef.__cris === 'query' ? collectionRef.path : collectionRef.path;
    var inherited = collectionRef && collectionRef.__cris === 'query' ? collectionRef.constraints.slice() : [];
    return {
      __cris: 'query',
      path: basePath,
      collection: collectionRef && collectionRef.__cris === 'collection' ? collectionRef : collectionRef.collection,
      constraints: inherited.concat(constraints),
      db: DB
    };
  }

  /* =========================== snapshots =========================== */

  function makeDocSnap(ref, docData) {
    var data = docData ? revive(docData.data) : null;
    return {
      id: ref.id,
      ref: ref,
      exists: function () { return !!docData; },
      data: function () { return data ? deepClone(data) : undefined; },
      get: function (field) {
        if (!data) return undefined;
        return field.split('.').reduce(function (acc, k) { return acc == null ? undefined : acc[k]; }, data);
      },
      metadata: { hasPendingWrites: false, fromCache: false, isEqual: function () { return true; } },
      toJSON: function () { return { id: ref.id, path: ref.path, data: data }; }
    };
  }

  function makeQuerySnap(queryObj, docs) {
    var snaps = docs.map(function (d) { return makeDocSnap(docRef(d.path), d); });
    var snap = {
      docs: snaps,
      size: snaps.length,
      empty: snaps.length === 0,
      forEach: function (cb, thisArg) { snaps.forEach(function (s) { cb.call(thisArg, s); }); },
      map: function (cb, thisArg) { return snaps.map(function (s) { return cb.call(thisArg, s); }); },
      docChanges: function () { return []; },
      isEqual: function (other) { return false; },
      metadata: { hasPendingWrites: false, fromCache: false, isEqual: function () { return true; } },
      query: queryObj
    };
    return snap;
  }

  /* ============================ operações ============================ */

  function getDoc(ref) {
    return api('/api/fs/get', { path: ref.path }).then(function (r) {
      return makeDocSnap(ref, r.doc);
    });
  }

  function getDocs(target) {
    var isQuery = target && target.__cris === 'query';
    var collectionPath = isQuery ? target.path : (target && target.path);
    var filters = isQuery ? target.constraints.filter(function (c) { return c && c.__cris === 'where'; }).map(function (c) {
      return { field: c.field, op: c.op, value: c.value, useId: c.isId };
    }) : [];
    return api('/api/fs/query', { collection: collectionPath, filters: filters }).then(function (r) {
      return makeQuerySnap(target, r.docs || []);
    });
  }

  function setDoc(ref, data, options) {
    var merge = !!(options && (options.merge === true || options.mergeFields));
    return api('/api/fs/set', { path: ref.path, data: encode(data || {}), merge: merge }).then(function (r) {
      return r.doc;
    });
  }

  function updateDoc(ref) {
    var args = Array.prototype.slice.call(arguments, 1);
    var payload = {};
    if (args.length === 1 && args[0] && typeof args[0] === 'object') {
      var obj = args[0];
      for (var k in obj) {
        if (!Object.prototype.hasOwnProperty.call(obj, k)) continue;
        if (obj[k] === undefined) continue;
        payload[k] = encode(obj[k]);
      }
    } else {
      for (var i = 0; i + 1 < args.length; i += 2) {
        payload[String(args[i])] = encode(args[i + 1]);
      }
    }
    return api('/api/fs/update', { path: ref.path, data: payload }).then(function (r) { return r.doc; });
  }

  function addDoc(colRef, data) {
    return api('/api/fs/add', { collection: colRef.path, data: encode(data || {}) }).then(function (r) {
      return docRef(r.doc.path);
    });
  }

  function deleteDoc(ref) {
    return api('/api/fs/delete', { path: ref.path }).then(function () { return undefined; });
  }

  /* ============================ onSnapshot ============================ */

  function onSnapshot(target) {
    var args = Array.prototype.slice.call(arguments, 1);
    var onNext = null, onError = null, onComplete = null;
    for (var i = 0; i < args.length; i++) {
      if (typeof args[i] === 'function') {
        if (!onNext) onNext = args[i];
        else if (!onError) onError = args[i];
        else if (!onComplete) onComplete = args[i];
      }
    }

    var isDoc = target && target.__cris === 'doc';
    var stopped = false;
    var lastRaw = null;
    var timer = null;

    function tick() {
      if (stopped) return;
      var p = isDoc ? getDoc(target) : getDocs(target);
      p.then(function (snap) {
        if (stopped) return;
        var raw;
        if (isDoc) {
          raw = JSON.stringify({ exists: snap.exists(), data: snap.exists() ? snap.data() : null });
        } else {
          raw = JSON.stringify(snap.docs.map(function (d) { return { id: d.id, data: d.data() }; }));
        }
        if (raw !== lastRaw) {
          lastRaw = raw;
          if (onNext) onNext(snap);
        }
        schedule();
      }).catch(function (err) {
        if (stopped) return;
        if (onError) onError(err);
        schedule();
      });
    }

    function schedule() {
      if (stopped) return;
      timer = setTimeout(tick, 1000);
    }

    tick();

    return function unsubscribe() {
      stopped = true;
      if (timer) clearTimeout(timer);
    };
  }

  /* ============================== export ============================== */

  CRIS.fs = {
    getFirestore: getFirestore,
    collection: collection,
    doc: doc,
    query: query,
    where: where,
    getDoc: getDoc,
    getDocs: getDocs,
    setDoc: setDoc,
    updateDoc: updateDoc,
    addDoc: addDoc,
    deleteDoc: deleteDoc,
    onSnapshot: onSnapshot,
    serverTimestamp: serverTimestamp,
    arrayUnion: arrayUnion,
    arrayRemove: arrayRemove,
    increment: increment,
    documentId: documentId
  };

  /* ===================== login (substitui signInWithPopup) ===================== */

  CRIS.signInWithPopup = function () {
    return new Promise(function (resolve) {
      var url = '/__cris/login';
      var w = null;
      try {
        w = window.open(url, 'cris-login', 'width=520,height=680,menubar=no,toolbar=no,location=no,status=no');
      } catch (e) { w = null; }
      if (!w) {
        // popup bloqueado: navega na própria janela
        window.location.href = url + '?return=' + encodeURIComponent(window.location.pathname + window.location.search);
        return;
      }
      var timer = setInterval(function () {
        if (w.closed) { clearInterval(timer); resolve(null); }
      }, 500);
    });
  };
})();
