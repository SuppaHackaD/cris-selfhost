#!/usr/bin/env node
/**
 * Aplica o "bridge" self-host no bundle da aplicação.
 *
 * O que faz:
 *  1. acrescenta um bloco de código no final de `assets/index-*.js` que troca
 *     as funções do Firestore (doc, collection, getDocs, onSnapshot, ...) pela
 *     implementação local (public/__cris/fs-client.js) e o signInWithPopup
 *     por um popup de login local;
 *  2. ajusta o chunk do Firebase Storage para usar o próprio host em vez de
 *     firebasestorage.googleapis.com;
 *  3. injeta os scripts do shim no index.html.
 *
 * É idempotente: pode ser executado mais de uma vez.
 *
 * Uso: node tools/patch-bundle.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PUBLIC = path.join(ROOT, 'public');
const ASSETS = path.join(PUBLIC, 'assets');

const MARKER = '/* cris-selfhost:bridge */';
const MARKER_END = '/* cris-selfhost:bridge-end */';

/* --------------------------- descoberta de nomes --------------------------- */

// padrões para localizar (no bundle minificado) as funções do SDK do Firestore
const DETECTORS = {
  getFirestore: /function (\w+)\(t,e\)\{const n=typeof t=="object"\?t:\w*\(\),i=typeof t=="string"\?t:e\|\|"\(default\)",s=\w+\("firestore"\)\.getImmediate\(/,
  collection: /function (\w+)\(t,e,\.\.\.n\)\{if\(t=st\(t\),Gw\("collection","path",e\)/,
  doc: /function (\w+)\(t,e,\.\.\.n\)\{if\(t=st\(t\),arguments\.length===1&&\(e=\w+\.R\(\)\),Gw\("doc","path",e\)/,
  where: /function (\w+)\(t,e,n\)\{const i=e,s=nf\("where",t\);return new \w+\(s,i,n\)\}/,
  query: /function (\w+)\(t,\.\.\.e\)\{for\(const n of e\)t=n\._apply\(t\);return t\}/,
  getDoc: /function (\w+)\(t\)\{t=Dt\(t,\w+\);const e=Dt\(t\.firestore,\w+\);return \w+\(\w+\(e\),t\._key\)\.then\(/,
  getDocs: /function (\w+)\(t\)\{t=Dt\(t,\w+\);const e=Dt\(t\.firestore,\w+\),\w+=\w+\(e\),i=new \w+\(e\);return \w+\(t\._query\),\w+\(\w+,t\._query\)\.then\(/,
  setDoc: /function (\w+)\(t,e,n\)\{t=Dt\(t,kt\);const i=Dt\(t\.firestore,\w+\),\w+=\w+\(t\.converter,e,n\);return \w+\(i,\[\w+\(\w+\(i\),"setDoc",t\._key,/,
  updateDoc: /function (\w+)\(t,e,n,\.\.\.i\)\{t=Dt\(t,kt\);const s=Dt\(t\.firestore,\w+\),\w+=\w+\(s\);let o;return o=typeof\(e=st\(e\)\)=="string"\|\|e instanceof \w+\?\w+\(\w+,"updateDoc",t\._key,e,n,i\):\w+\(\w+,"updateDoc",t\._key,e\)/,
  addDoc: /function (\w+)\(t,e\)\{const n=Dt\(t\.firestore,\w+\),i=\w+\(t\),s=\w+\(t\.converter,e\);return \w+\(n,\[\w+\(\w+\(t\.firestore\),"addDoc",i\._key,/,
  deleteDoc: /function (\w+)\(t\)\{return \w+\(Dt\(t\.firestore,\w+\),\[new \w+\(t\._key,\w+\.none\(\)\)\]\)\}/,
  onSnapshot: /function (\w+)\(t,\.\.\.e\)\{var n,i,s;t=st\(t\);let r=\{includeMetadataChanges:!1\},o=0;/,
  serverTimestamp: /function (\w+)\(\)\{return new \w+\("serverTimestamp"\)\}/,
  arrayUnion: /function (\w+)\(\.\.\.t\)\{return new \w+\("arrayUnion",t\)\}/,
  arrayRemove: /function (\w+)\(\.\.\.t\)\{return new \w+\("arrayRemove",t\)\}/,
  increment: /function (\w+)\(t\)\{return new \w+\("increment",t\)\}/,
  documentId: /function (\w+)\(\)\{return new \w+\("__name__"\)\}/,
  signInWithPopup: /function (\w+)\(t,e,n\)\{const i=\w+\(t\);\w+\(t,e,\w+\);const s=\w+\(i,n\);return new \w+\(i,"signInViaPopup",e,s\)\.executeNotNull\(\)\}/,
  signOut: /function (\w+)\(t\)\{return st\(t\)\.signOut\(\)\}/,
};

// nomes conhecidos do build "FKYNTR2V" (fallback quando o regex não casa)
const KNOWN = {
  getFirestore: 'Wn', collection: 'Dq', doc: 'Tt', where: 'rR', query: 'iR',
  getDoc: 'cb', getDocs: 'cR', setDoc: 'yo', updateDoc: 'rf', addDoc: 'lM',
  deleteDoc: 'aM', onSnapshot: 'of', serverTimestamp: 'cM', arrayUnion: 'hb',
  arrayRemove: 'uM', increment: 'hl', documentId: 'oM', signInWithPopup: 'ro',
  signOut: 'My',
};

function findMainBundle() {
  const html = fs.readFileSync(path.join(PUBLIC, 'index.html'), 'utf8');
  const m = /src="\/assets\/(index-[A-Za-z0-9_-]+\.js)(?:\?[^"]*)?"/.exec(html);
  if (!m) throw new Error('bundle principal não encontrado no index.html');
  return m[1];
}

function findStorageChunk() {
  const files = fs.readdirSync(ASSETS);
  const f = files.find(n => /^index\.esm2017-.*\.js$/.test(n));
  if (f) return f;
  return files.find(n => {
    const t = fs.readFileSync(path.join(ASSETS, n), 'utf8');
    return t.includes('firebasestorage.googleapis.com');
  });
}

function detectNames(bundle) {
  const names = {};
  const report = [];
  for (const [key, re] of Object.entries(DETECTORS)) {
    const m = re.exec(bundle);
    if (m) names[key] = m[1];
    else if (KNOWN[key]) names[key] = KNOWN[key];
    report.push(`${key}=${names[key] || '??'}${m ? '' : ' (fallback)'}`);
  }
  console.log('  nomes:', report.join(', '));
  return names;
}

/* ------------------------------ bridge ---------------------------------- */

function bridgeCode(n) {
  return `
${MARKER}
;(function () {
  try {
    var fs = window.CRIS && window.CRIS.fs;
    if (!fs) { console.warn('[cris-selfhost] fs-client.js não carregado'); return; }
${n.getFirestore ? `    ${n.getFirestore} = fs.getFirestore;` : ''}
${n.collection ? `    ${n.collection} = fs.collection;` : ''}
${n.doc ? `    ${n.doc} = fs.doc;` : ''}
${n.where ? `    ${n.where} = fs.where;` : ''}
${n.query ? `    ${n.query} = fs.query;` : ''}
${n.getDoc ? `    ${n.getDoc} = fs.getDoc;` : ''}
${n.getDocs ? `    ${n.getDocs} = fs.getDocs;` : ''}
${n.setDoc ? `    ${n.setDoc} = fs.setDoc;` : ''}
${n.updateDoc ? `    ${n.updateDoc} = fs.updateDoc;` : ''}
${n.addDoc ? `    ${n.addDoc} = fs.addDoc;` : ''}
${n.deleteDoc ? `    ${n.deleteDoc} = fs.deleteDoc;` : ''}
${n.onSnapshot ? `    ${n.onSnapshot} = fs.onSnapshot;` : ''}
${n.serverTimestamp ? `    ${n.serverTimestamp} = fs.serverTimestamp;` : ''}
${n.arrayUnion ? `    ${n.arrayUnion} = fs.arrayUnion;` : ''}
${n.arrayRemove ? `    ${n.arrayRemove} = fs.arrayRemove;` : ''}
${n.increment ? `    ${n.increment} = fs.increment;` : ''}
${n.documentId ? `    ${n.documentId} = fs.documentId;` : ''}
${n.signInWithPopup ? `    ${n.signInWithPopup} = function () { return window.CRIS.signInWithPopup(); };` : ''}
${n.signOut ? `    var __crisSignOut = ${n.signOut};
    ${n.signOut} = function (auth) {
      return fetch('/api/auth/logout', { method: 'POST', credentials: 'same-origin' }).catch(function () {}).then(function () { return __crisSignOut(auth); });
    };` : ''}
    window.__crisBridge = true;
  } catch (e) { console.error('[cris-selfhost] bridge error:', e); }
})();
${MARKER_END}
`;
}

/* ------------------------------ storage ---------------------------------- */

function patchStorage() {
  const file = findStorageChunk();
  if (!file) { console.warn('  chunk do Storage não encontrado'); return; }
  const full = path.join(ASSETS, file);
  let src = fs.readFileSync(full, 'utf8');
  let changed = false;
  if (src.includes('"firebasestorage.googleapis.com"') && !src.includes('?window.location.host:"firebasestorage.googleapis.com"')) {
    src = src.replace('"firebasestorage.googleapis.com"', '(typeof window!=="undefined"&&window.location?window.location.host:"firebasestorage.googleapis.com")');
    changed = true;
  }
  if (src.includes('this._protocol="https"')) {
    src = src.replace('this._protocol="https"', 'this._protocol=(typeof window!=="undefined"&&window.location?window.location.protocol.replace(":",""):"https")');
    changed = true;
  }
  if (changed) fs.writeFileSync(full, src);
  console.log(`  storage: ${file} ${changed ? 'ajustado' : '(já ajustado)'}`);
}

/* ------------------------- mesa virtual (VTT) --------------------------- */

// O C.R.I.S. original só liberava a Mesa Virtual quando algum jogador da
// campanha tinha a patente "Agente Especial" ou superior (tier >= 4), comprada
// na época em que o site tinha assinaturas. No self-host não há mais como
// comprar, então o VTT fica liberado para todo mundo (e links diretos para
// /mesa-virtual/:id também param de cair em /campanhas).
const VTT_GATES = [
  // VirtualTablePage:  x.data().tier>=4 && (Ve.value=!0)
  [/([A-Za-z_$][\w$]*)\.data\(\)\.tier>=4/g, '!0'],
  // CampaignPage:      x.tier>=4 && (W.value=!0)
  [/([A-Za-z_$][\w$]*)\.tier>=4/g, '!0'],
  // CampaignPage:       click no botão "Mesa Virtual" (W.value ? push vtt : modal)
  [/([A-Za-z_$][\w$]*\.value)\?(?=[A-Za-z_$][\w$]*\.push\(\{name:"vtt"|window\.open\()/g, '!0?'],
  // guard do router:   includes("mesa-virtual") && e.path==="/"
  [/includes\("mesa-virtual"\)&&[A-Za-z_$][\w$]*\.path==="\/"/g, 'includes("mesa-virtual")&&!1'],
];

function patchVtt() {
  let changed = [];
  for (const name of fs.readdirSync(ASSETS)) {
    if (!name.endsWith('.js')) continue;
    const full = path.join(ASSETS, name);
    const before = fs.readFileSync(full, 'utf8');
    let src = before;
    for (const [re, rep] of VTT_GATES) src = src.replace(re, rep);
    if (src !== before) {
      fs.writeFileSync(full, src);
      changed.push(name);
    }
  }
  console.log('  vtt: ' + (changed.length ? 'liberado em ' + changed.join(', ') : '(já liberado)'));
}

/* ------------------------------- patente --------------------------------- */

// No C.R.I.S. oficial a patente era comprada por assinatura no Catarse, e cada
// nível dava um benefício (ver tabela em public/__cris/patente.html). Agora que
// o site está saindo do ar não há mais como assinar, então no self-host:
//  - todo mundo fica com a patente máxima (7, "Equipe"): fichas, campanhas e
//    homebrews ilimitados, Mesa Virtual liberada e anúncios desligados;
//  - os links "Patente" / "Adicionar Patente" abrem uma página local
//    (/__cris/patente) em vez do Catarse;
//  - links de compartilhamento, portrait do OBS e da campanha usam o host local
//    em vez de crisordemparanormal.com.
const SELFHOST_TIER = 7;

const PATENTE_RULES = [
  // Catarse -> página local da patente
  [/https:\/\/www\.catarse\.me\/crisordemparanormal/g, '/__cris/patente'],
  // patente padrão de contas novas (guard do router + template default)
  [/tier:0,donationAmount:0\}/g, `tier:${SELFHOST_TIER},donationAmount:0}`],
  // guard do router: normaliza o doc do usuário -> sobe a patente para a máxima
  [
    /([A-Za-z_$][\w$]*)\.tier===void 0&&\(\1\.tier=0,([A-Za-z_$][\w$]*)=!0\)/g,
    `$1.tier!==${SELFHOST_TIER}&&($1.tier=${SELFHOST_TIER},$2=!0)`,
  ],
  // botão do perfil
  [/ Adicionar Patente /g, ' Ver patentes '],
  // carrossel da home que chamava para o Catarse
  [
    /Considere apoiar em nosso Catarse\./g,
    'Nesta cópia, todos os benefícios das patentes estão liberados.',
  ],
  [/ Quero Apoiar o C\.R\.I\.S\. /g, ' Ver patentes '],
  // links que apontavam para o domínio original
  [
    /"https:\/\/crisordemparanormal\.com\/agente\/stream\/"/g,
    '(window.location.origin+"/agente/stream/")',
  ],
  [
    /"https:\/\/crisordemparanormal\.com\/agente\/"/g,
    '(window.location.origin+"/agente/")',
  ],
  [/"https:\/\/crisordemparanormal\.com\/"/g, '(window.location.origin+"/")'],
];

function patchPatente() {
  let changed = [];
  for (const name of fs.readdirSync(ASSETS)) {
    if (!name.endsWith('.js')) continue;
    const full = path.join(ASSETS, name);
    const before = fs.readFileSync(full, 'utf8');
    let src = before;
    for (const [re, rep] of PATENTE_RULES) src = src.replace(re, rep);
    if (src !== before) {
      fs.writeFileSync(full, src);
      changed.push(name);
    }
  }
  console.log('  patente: ' + (changed.length ? 'ajustada em ' + changed.join(', ') : '(já ajustada)'));
}

/* ------------------------------ index.html ------------------------------ */

function patchHtml() {
  const file = path.join(PUBLIC, 'index.html');
  let html = fs.readFileSync(file, 'utf8');
  // remove o typekit (fonte agora é local)
  html = html.replace(/[ \t]*<link[^>]*use\.typekit\.net[^>]*>\s*\n?/g, '');
  // injeta os scripts do self-host antes do módulo principal
  if (!html.includes('/__cris/shim.js')) {
    const inject = `    <script src="/__cris/shim.js"></script>\n    <script src="/__cris/fs-client.js"></script>\n`;
    html = html.replace(/([ \t]*<script type="module")/, inject + '$1');
  }
  fs.writeFileSync(file, html);
  console.log('  index.html: shim injetado');
}

/* --------------------- cache-bust das URLs de assets -------------------- */

// Os bundles são patchados no lugar (o hash do Vite não muda) e os navegadores
// que já visitaram o site guardam /assets/* como "immutable" por um ano. Para
// que um simples reload pegue os arquivos novos (em vez de ficar preso no JS
// antigo), toda referência a .js de /assets/ ganha um "?v=<hash>".
// (Só .js: o helper do Vite decide se a dependência é CSS testando
// dep.endsWith('.css'), então query string em .css quebraria o preload.)
const ASSET_REF_REL = /(["'])((?:\.\/|assets\/)[\w.\-]+\.js)(\?v=[a-z0-9]{6,})?\1/g;
const ASSET_REF_ABS = /(["'])(\/assets\/[\w.\-]+\.js)(\?v=[a-z0-9]{6,})?\1/g;

function contentToken() {
  const hash = crypto.createHash('sha1');
  const files = fs.readdirSync(ASSETS).filter(n => /\.(js|css)$/.test(n)).sort();
  for (const name of files) {
    const body = fs.readFileSync(path.join(ASSETS, name), 'utf8').replace(/\?v=[a-z0-9]{6,}/g, '');
    hash.update(name).update('\0').update(body).update('\0');
  }
  return hash.digest('hex').slice(0, 8);
}

function bumpAssetUrls() {
  const token = contentToken();
  const files = fs.readdirSync(ASSETS).filter(n => /\.(js|css)$/.test(n)).map(n => path.join(ASSETS, n));
  files.push(path.join(PUBLIC, 'index.html'));
  let changed = 0;
  for (const file of files) {
    const before = fs.readFileSync(file, 'utf8');
    const isHtml = file.endsWith('.html');
    const re = isHtml ? ASSET_REF_ABS : ASSET_REF_REL;
    // limpa tokens em .css (de versões anteriores deste patch) e aplica o atual nos .js
    let src = before.replace(/(\.css)\?v=[a-z0-9]{6,}/g, '$1');
    src = src.replace(re, (m, q, p) => `${q}${p}?v=${token}${q}`);
    if (src !== before) {
      fs.writeFileSync(file, src);
      changed++;
    }
  }
  console.log('  cache-bust: ?v=' + token + (changed ? ` (${changed} arquivo(s))` : ' (já aplicado)'));
}

/* --------------------------------- main --------------------------------- */

function main() {
  const bundleName = findMainBundle();
  const bundleFile = path.join(ASSETS, bundleName);
  let src = fs.readFileSync(bundleFile, 'utf8');

  console.log('Bundle:', bundleName);
  const names = detectNames(src);

  const startIdx = src.indexOf(MARKER);
  const endIdx = src.indexOf(MARKER_END);
  if (startIdx >= 0 && endIdx > startIdx) {
    // remove o bloco e as quebras de linha em volta (senão elas se acumulam)
    let a = startIdx;
    while (a > 0 && src[a - 1] === '\n') a--;
    let b = endIdx + MARKER_END.length;
    while (b < src.length && src[b] === '\n') b++;
    src = src.slice(0, a) + src.slice(b);
    console.log('  bridge anterior removido');
  }
  if (!src.includes(MARKER)) {
    const mountMatch = /\.mount\(\s*["'`]#app["'`]\s*\)/.exec(src);
    if (mountMatch) {
      // insere ANTES do app.mount("#app") — o setup dos componentes roda aí
      const pos = src.lastIndexOf(';', mountMatch.index) + 1;
      src = src.slice(0, pos) + '\n' + bridgeCode(names) + src.slice(pos);
      console.log('  bridge adicionado (antes de app.mount)');
    } else {
      src = src + bridgeCode(names);
      console.log('  bridge adicionado (final do arquivo)');
    }
  }
  fs.writeFileSync(bundleFile, src);

  patchStorage();
  patchVtt();
  patchPatente();
  patchHtml();
  bumpAssetUrls();
  console.log('OK');
}

main();
