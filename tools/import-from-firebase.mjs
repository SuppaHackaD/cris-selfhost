#!/usr/bin/env node
/**
 * C.R.I.S. — importador de dados do Firestore original para o banco local
 * ===========================================================================
 * O C.R.I.S. original (crisordemparanormal.com, encerrado em 23/12/2026) guardava
 * tudo no Firebase Firestore e o banco era legível publicamente com a API key
 * que vem no bundle do site. Este script consulta a API REST do Firestore
 * (HTTP puro, sem SDK) e grava os documentos em `data/db.json`, no mesmo
 * formato usado pelo servidor local — assim as fichas/campanhas/homebrew
 * continuam abrindo no C.R.I.S. self-hosted.
 *
 * É modular: você escolhe importar TUDO ou só alguns tipos de conteúdo, pode
 * filtrar por usuário (uid ou link da ficha), limitar a quantidade e/ou
 * importar apenas fichas públicas.
 *
 * Uso rápido:
 *   node tools/import-from-firebase.mjs                  → menu interativo
 *   node tools/import-from-firebase.mjs --help           → todas as opções
 *
 * Exemplos:
 *   node tools/import-from-firebase.mjs --all --limit 200
 *   node tools/import-from-firebase.mjs --only agents
 *   node tools/import-from-firebase.mjs --only campaigns,homebrew --limit 500
 *   node tools/import-from-firebase.mjs --user https://crisordemparanormal.com/agente/AbC123
 *   node tools/import-from-firebase.mjs --only characters --public-only --limit 1000 --dry-run
 *   node tools/import-from-firebase.mjs --snapshot backup.json      → salva o bruto p/ depois
 *   node tools/import-from-firebase.mjs --from backup.json --only homebrew
 *
 * Requer Node 18+ (fetch nativo). Nenhuma dependência externa.
 */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import readline from 'node:readline/promises';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..');

/* ------------------------------------------------------------------ */
/* configuração / catálogo                                             */
/* ------------------------------------------------------------------ */

const DEFAULTS = {
  project: process.env.CRIS_FIREBASE_PROJECT || 'cris-ordem-paranormal',
  apiKey: process.env.CRIS_FIREBASE_API_KEY || 'AIzaSyADXkE6U5j_hlSRxK3nfqyylmPXgUeGWsQ',
  out: path.join(ROOT, 'data', 'db.json'),
  maxMB: 250,
  pageSize: 300,
};

/** Coleções do C.R.I.S. original e como elas se agrupam. */
const COLLECTIONS = {
  characters:       { group: 'agents',    label: 'Fichas de agente',        owner: 'uid' },
  campaigns:        { group: 'campaigns', label: 'Campanhas',               owner: 'uid' },
  campaignLogs:     { group: 'campaigns', label: 'Logs de campanha',        owner: 'uid' },
  homebrewCreatures:{ group: 'homebrew',  label: 'Homebrew · ameaças',      owner: 'uid' },
  homebrewItems:    { group: 'homebrew',  label: 'Homebrew · itens',        owner: 'uid' },
  homebrewPowers:   { group: 'homebrew',  label: 'Homebrew · habilidades',  owner: 'uid' },
  homebrewRituals:  { group: 'homebrew',  label: 'Homebrew · rituais',      owner: 'uid' },
  users:            { group: 'users',     label: 'Usuários (contas)',       owner: null },
};

/** Atalhos para --only / menu. */
const GROUPS = {
  all: Object.keys(COLLECTIONS),
  agents: ['characters'],
  characters: ['characters'],
  campaigns: ['campaigns', 'campaignLogs'],
  homebrew: ['homebrewCreatures', 'homebrewItems', 'homebrewPowers', 'homebrewRituals'],
  users: ['users'],
};

const HELP = `
C.R.I.S. — importador de dados do Firestore original

USO
  node tools/import-from-firebase.mjs [opções]

SELEÇÃO DE CONTEÚDO (pode combinar)
  --all                 importa todas as coleções (padrão no modo interativo)
  --only <lista>        só os grupos/coleções listados. Aceita grupos
                        (agents, campaigns, homebrew, users, all) e nomes
                        individuais de coleção, separados por vírgula.
  --user <valor>        importa só o conteúdo de um usuário:
                          uid (ex.: Ej7kQm2Xv9Lp3Rt5Yb8N)
                          link do perfil (/perfil/<uid>)
                          ou link da ficha (/agente/<id>) → descobre o uid
                          (inclui campanhas/logs de outros mestres citados
                          pelas fichas, para a ficha abrir certinho)
  --public-only         ignora fichas marcadas como privadas (private: true)
  --limit <n>           máximo de documentos por coleção
  --no-accounts         não cria contas locais a partir da coleção users

DESTINO
  --out <arquivo>       banco de destino (padrão: data/db.json)
  --replace             substitui o db.json inteiro em vez de mesclar
  --dry-run             só mostra contagem/estimativa, não grava nada
  --max-mb <n>          teto de tamanho estimado antes de baixar (padrão: 250)
  --force               ignora o teto de tamanho

SNAPSHOT (exportar uma vez e importar depois, offline)
  --snapshot <arquivo>  salva os documentos crus (sem tocar no banco)
  --from <arquivo>      usa um snapshot salvo como fonte (não acessa o Firestore)

AVANÇADO
  --project <id>        projeto do Firestore (padrão: ${DEFAULTS.project})
  --api-key <chave>     API key (padrão: a do próprio C.R.I.S.)
  --page-size <n>       página por requisição (padrão: ${DEFAULTS.pageSize})
  --no-images           não baixa as fotos/imagens do Firebase Storage
  --quiet               menos saída
  --help                esta ajuda

EXEMPLOS
  node tools/import-from-firebase.mjs                          # menu interativo
  node tools/import-from-firebase.mjs --all --limit 300        # amostra de tudo
  node tools/import-from-firebase.mjs --only agents            # todas as fichas
  node tools/import-from-firebase.mjs --only homebrew --limit 2000
  node tools/import-from-firebase.mjs --user https://crisordemparanormal.com/agente/AbC123
  node tools/import-from-firebase.mjs --only characters --public-only --dry-run
  node tools/import-from-firebase.mjs --snapshot snapshot.json --all --limit 100
  node tools/import-from-firebase.mjs --from snapshot.json --only agents

AVISO SOBRE TAMANHO
  O banco original é enorme (≈2,2 milhões de fichas, ~42 KB cada). Importar
  "tudo" de verdade são dezenas de GB e não cabe no db.json local. Por isso
  use --limit/--user/--only: cada ficha importada funciona normalmente no app.
`;

/* ------------------------------------------------------------------ */
/* utilidades de terminal                                              */
/* ------------------------------------------------------------------ */

let rl = null;
function getRl() {
  if (!rl) rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  return rl;
}
async function ask(question) {
  return (await getRl().question(question)).trim();
}
function closeRl() { if (rl) { rl.close(); rl = null; } }

function fmtBytes(n) {
  if (!Number.isFinite(n)) return '?';
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
  if (n < 1024 * 1024 * 1024) return `${(n / 1024 / 1024).toFixed(1)} MB`;
  return `${(n / 1024 / 1024 / 1024).toFixed(2)} GB`;
}
function fmtNum(n) {
  return n === null || n === undefined ? '?' : String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}
function fail(msg) {
  console.error(`\n  ⚠  ${msg}\n`);
  process.exit(1);
}

/* ------------------------------------------------------------------ */
/* argumentos                                                          */
/* ------------------------------------------------------------------ */

function parseArgs(argv) {
  const o = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    const next = (name) => {
      const v = argv[++i];
      if (v === undefined) fail(`falta o valor para ${name}`);
      return v;
    };
    switch (a) {
      case '--all': o.all = true; break;
      case '--only': case '-o': o.only = next(a); break;
      case '--user': case '-u': o.user = next(a); break;
      case '--limit': case '-l': o.limit = Number(next(a)); break;
      case '--max-mb': o.maxMB = Number(next(a)); break;
      case '--page-size': o.pageSize = Number(next(a)); break;
      case '--project': o.project = next(a); break;
      case '--api-key': o.apiKey = next(a); break;
      case '--out': o.out = path.resolve(process.cwd(), next(a)); break;
      case '--snapshot': o.snapshot = path.resolve(process.cwd(), next(a)); break;
      case '--from': o.from = path.resolve(process.cwd(), next(a)); break;
      case '--public-only': o.publicOnly = true; break;
      case '--no-accounts': o.noAccounts = true; break;
      case '--no-images': o.noImages = true; break;
      case '--replace': o.replace = true; break;
      case '--force': o.force = true; break;
      case '--dry-run': o.dryRun = true; break;
      case '--quiet': case '-q': o.quiet = true; break;
      case '--help': case '-h': o.help = true; break;
      default:
        if (a.startsWith('-')) fail(`opção desconhecida: ${a} (use --help)`);
        o._.push(a);
    }
  }
  return o;
}

/* ------------------------------------------------------------------ */
/* conversão Firestore (typed values) → JSON simples                   */
/* ------------------------------------------------------------------ */

function timestampToPlain(iso) {
  // Esquema do Firestore: "2026-08-05T18:18:33.633222Z"
  const m = /^(\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2})(?:\.(\d+))?Z$/.exec(String(iso || ''));
  if (!m) return null;
  const seconds = Math.floor(Date.parse(m[1] + 'Z') / 1000);
  const frac = (m[2] || '').padEnd(9, '0').slice(0, 9);
  return { seconds, nanoseconds: Number(frac) };
}

function fsValueToJs(v) {
  if (!v || typeof v !== 'object') return null;
  const type = Object.keys(v)[0];
  const raw = v[type];
  switch (type) {
    case 'stringValue': return raw;
    case 'integerValue': return Number(raw);
    case 'doubleValue': return Number(raw);
    case 'booleanValue': return raw === true;
    case 'nullValue': return null;
    case 'timestampValue': return timestampToPlain(raw);
    case 'arrayValue': {
      const values = (raw && raw.values) || [];
      return values.map(fsValueToJs);
    }
    case 'mapValue': return fsFieldsToJs(raw && raw.fields);
    case 'referenceValue': {
      // guardamos o caminho curto ("coleção/id"); o app não usa referências
      // nativas nas coleções principais, mas evitamos perder o dado.
      const s = String(raw || '');
      const i = s.indexOf('/documents/');
      return i >= 0 ? s.slice(i + '/documents/'.length) : s;
    }
    case 'geoPointValue': return { latitude: raw?.latitude ?? 0, longitude: raw?.longitude ?? 0 };
    case 'bytesValue': return raw;
    default: return raw;
  }
}

function fsFieldsToJs(fields) {
  const out = {};
  for (const [k, v] of Object.entries(fields || {})) out[k] = fsValueToJs(v);
  return out;
}

/** Documento REST do Firestore → { id, createTime, updateTime, data }. */
function fsDocToItem(doc) {
  const name = String(doc.name || '');
  return {
    id: name.slice(name.lastIndexOf('/') + 1),
    name,
    createTime: doc.createTime || null,
    updateTime: doc.updateTime || null,
    data: fsFieldsToJs(doc.fields),
  };
}

/* ------------------------------------------------------------------ */
/* fonte: Firestore REST                                               */
/* ------------------------------------------------------------------ */

function buildWhere(uidField, uid) {
  if (!uid || !uidField) return undefined;
  return { fieldFilter: { field: { fieldPath: uidField }, op: 'EQUAL', value: { stringValue: uid } } };
}

function makeFirestoreSource({ project, apiKey, pageSize }) {
  const base = `https://firestore.googleapis.com/v1/projects/${project}/databases/(default)/documents`;

  async function request(url, { method = 'GET', body } = {}) {
    let res;
    for (let attempt = 1; attempt <= 3; attempt++) {
      try {
        res = await fetch(url, {
          method,
          headers: body ? { 'Content-Type': 'application/json' } : undefined,
          body: body ? JSON.stringify(body) : undefined,
        });
        break;
      } catch (e) {
        if (attempt === 3) throw new Error(`falha de rede: ${e.message}`);
        await new Promise(r => setTimeout(r, 800 * attempt));
      }
    }
    const text = await res.text();
    let json = null;
    try { json = text ? JSON.parse(text) : null; } catch { /* resposta não-JSON */ }
    if (!res.ok) {
      const msg = json?.error?.message || text.slice(0, 300) || res.statusText;
      if (res.status === 404) return { notFound: true };
      throw new Error(`Firestore ${res.status}: ${msg}`);
    }
    return { json };
  }

  function structuredQuery(collectionId, { uid, uidField, limit, cursor }) {
    const q = { from: [{ collectionId }] };
    const where = buildWhere(uidField, uid);
    if (where) q.where = where;
    q.orderBy = [{ field: { fieldPath: '__name__' }, direction: 'ASCENDING' }];
    if (cursor) q.startAt = { values: [{ referenceValue: cursor }] };
    if (limit) q.limit = limit;
    return q;
  }

  return {
    kind: 'firestore',
    label: `Firestore ${project} (online)`,

    async count(collectionId, { uid } = {}) {
      // users/<uid> é um documento único: quando filtrado por usuário, conta 1
      if (collectionId === 'users' && uid) {
        const d = await this.getDoc('users', uid).catch(() => null);
        return d ? 1 : 0;
      }
      const where = buildWhere(COLLECTIONS[collectionId]?.owner, uid);
      const sq = { from: [{ collectionId }] };
      if (where) sq.where = where;
      const { json } = await request(`${base}:runAggregationQuery?key=${apiKey}`, {
        method: 'POST',
        body: { structuredAggregationQuery: { structuredQuery: sq, aggregations: [{ alias: 'c', count: {} }] } },
      });
      const row = Array.isArray(json) ? json[0] : json;
      const v = row?.result?.aggregateFields?.c?.integerValue;
      return v === undefined ? null : Number(v);
    },

    async *iterate(collectionId, { uid, limit } = {}) {
      // users/<uid> é um documento único: quando filtrado por usuário, devolve só ele
      if (collectionId === 'users' && uid) {
        const d = await this.getDoc('users', uid).catch(() => null);
        if (d) yield d;
        return;
      }
      const uidField = uid ? COLLECTIONS[collectionId]?.owner : null;
      const seen = new Set();
      let cursor = null;
      let yielded = 0;
      for (;;) {
        const want = limit ? Math.min(pageSize, limit - yielded) : pageSize;
        if (want <= 0) break;
        const { json } = await request(`${base}:runQuery?key=${apiKey}`, {
          method: 'POST',
          body: { structuredQuery: structuredQuery(collectionId, { uid, uidField, limit: want, cursor }) },
        });
        const rows = Array.isArray(json) ? json : [];
        const errRow = rows.find(r => r && r.error);
        if (errRow) throw new Error(`Firestore: ${errRow.error.message || JSON.stringify(errRow.error)}`);
        let got = 0;
        for (const row of rows) {
          if (!row || !row.document) continue;
          const item = fsDocToItem(row.document);
          cursor = item.name;
          got++;
          if (seen.has(item.id)) continue;
          seen.add(item.id);
          yield item;
          yielded++;
          if (limit && yielded >= limit) break;
        }
        if (limit && yielded >= limit) break;
        if (got === 0 || got < want) break;
      }
    },

    async getDoc(collectionId, id) {
      const { json, notFound } = await request(`${base}/${collectionId}/${encodeURIComponent(id)}?key=${apiKey}`);
      if (notFound || !json) return null;
      return fsDocToItem(json);
    },
  };
}

/* ------------------------------------------------------------------ */
/* fonte: snapshot salvo em disco                                      */
/* ------------------------------------------------------------------ */

function makeSnapshotSource(file) {
  const raw = JSON.parse(fs.readFileSync(file, 'utf8'));
  const cols = raw.collections || raw;
  if (!cols || typeof cols !== 'object') fail(`snapshot inválido: ${file}`);
  return {
    kind: 'snapshot',
    label: `snapshot ${path.basename(file)}`,
    async count(collectionId, { uid } = {}) {
      const list = cols[collectionId];
      if (!list) return 0;
      if (collectionId === 'users' && uid) return list.filter(d => d.id === uid).length;
      const owner = COLLECTIONS[collectionId]?.owner;
      return uid && owner ? list.filter(d => d.data && d.data[owner] === uid).length : list.length;
    },
    async *iterate(collectionId, { uid, limit } = {}) {
      const list = cols[collectionId] || [];
      const owner = COLLECTIONS[collectionId]?.owner;
      let n = 0;
      for (const item of list) {
        if (uid) {
          if (collectionId === 'users' ? item.id !== uid : (owner && item.data && item.data[owner] !== uid)) continue;
        }
        yield item;
        n++;
        if (limit && n >= limit) break;
      }
    },
    async getDoc(collectionId, id) {
      return (cols[collectionId] || []).find(d => d.id === id) || null;
    },
  };
}

function writeSnapshot(file, collections, meta) {
  const payload = {
    format: 'cris-snapshot/1',
    exportedAt: new Date().toISOString(),
    source: meta.source,
    project: meta.project,
    collections,
  };
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, JSON.stringify(payload));
}

/* ------------------------------------------------------------------ */
/* banco local (data/db.json)                                          */
/* ------------------------------------------------------------------ */

function loadDb(file) {
  if (!fs.existsSync(file)) return { docs: {}, accounts: {}, sessions: {}, files: {} };
  try {
    const parsed = JSON.parse(fs.readFileSync(file, 'utf8'));
    return {
      docs: parsed.docs || {},
      accounts: parsed.accounts || {},
      sessions: parsed.sessions || {},
      files: parsed.files || {},
    };
  } catch (e) {
    console.warn(`  ⚠  db.json existente ilegível (${e.message}); será recriado.`);
    return { docs: {}, accounts: {}, sessions: {}, files: {} };
  }
}

function saveDb(file, db) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  let text;
  try {
    text = JSON.stringify(db);
  } catch (e) {
    fail(`não foi possível serializar o banco (${e.message}).\n     Tente importar menos conteúdo (--limit / --user).`);
  }
  if (text.length > 500 * 1024 * 1024) {
    console.warn('\n  ⚠  db.json passou de 500 MB: o servidor pode não conseguir carregá-lo de uma vez (limite de string do V8).\n     Considere importar menos conteúdo ou aumentar a RAM.');
  }
  const tmp = file + '.tmp';
  fs.writeFileSync(tmp, text);
  fs.renameSync(tmp, file);
  return text.length;
}

function recordFromItem(item) {
  const createdAt = item.createTime ? Date.parse(item.createTime) || Date.now() : Date.now();
  const updatedAt = item.updateTime ? Date.parse(item.updateTime) || createdAt : createdAt;
  return { data: item.data || {}, createdAt, updatedAt };
}

function accountFromUser(uid, data) {
  return {
    uid,
    email: data.email || '',
    displayName: data.name || data.email || 'Agente importado',
    photoURL: data.pictureURL || '',
    provider: 'cris-import',
    createdAt: Date.now(),
    lastLoginAt: 0,
  };
}

/* ------------------------------------------------------------------ */
/* seleção de coleções                                                 */
/* ------------------------------------------------------------------ */

function expandSelection(list) {
  const out = [];
  for (const raw of String(list).split(',').map(s => s.trim()).filter(Boolean)) {
    const key = raw.toLowerCase();
    const cols = GROUPS[key] || (COLLECTIONS[raw] ? [raw] : COLLECTIONS[key] ? [key] : null);
    if (!cols) {
      const opts = [...new Set([...Object.keys(GROUPS), ...Object.keys(COLLECTIONS)])].join(', ');
      fail(`seleção inválida: "${raw}".\n     Use: ${opts}`);
    }
    for (const c of cols) if (!out.includes(c)) out.push(c);
  }
  return out;
}

function resolveUserArg(value) {
  // já resolvido (ex.: escolhido no menu interativo) -> devolve como está
  if (value && typeof value === 'object' && value.mechanism) return value;
  const v = String(value).trim();
  // link de ficha: .../agente/<id>  ou  .../agente/<id>/...
  const m = /\/agente\/([A-Za-z0-9_-]+)/.exec(v);
  if (m) return { mechanism: 'sheetId', sheetId: m[1], raw: v };
  const p = /\/perfil\/([A-Za-z0-9_-]+)/.exec(v);
  if (p) return { mechanism: 'uid', uid: p[1], raw: v };
  return { mechanism: 'uid', uid: v, raw: v };
}

/* ------------------------------------------------------------------ */
/* estimativa                                                          */
/* ------------------------------------------------------------------ */

async function estimate(source, selection, opts) {
  const rows = [];
  for (const col of selection) {
    const count = await source.count(col, { uid: opts.userUid }).catch(() => null);
    let avgBytes = 0;
    let sampled = 0;
    try {
      for await (const item of source.iterate(col, { uid: opts.userUid, limit: 20 })) {
        avgBytes += Buffer.byteLength(JSON.stringify({ data: item.data }));
        sampled++;
      }
    } catch { /* sem amostra */ }
    avgBytes = sampled ? avgBytes / sampled : 0;
    const effective = opts.limit && count !== null ? Math.min(count, opts.limit) : count;
    rows.push({ col, count, sampled, avgBytes, effective, bytes: effective !== null && avgBytes ? effective * avgBytes : null });
  }
  return rows;
}

function printEstimate(rows, opts) {
  console.log(`\n  Origem: ${opts.sourceLabel}`);
  if (opts.userUid) console.log(`  Usuário: ${opts.userUid}`);
  console.log('');
  console.log('  ' + 'conteúdo'.padEnd(28) + 'documentos'.padStart(12) + '  ' + 'tam. mé dio'.padStart(12) + '  ' + 'estimativa'.padStart(12));
  console.log('  ' + '-'.repeat(70));
  let totalBytes = 0;
  let totalDocs = 0;
  for (const r of rows) {
    const label = (COLLECTIONS[r.col]?.label || r.col).slice(0, 27).padEnd(28);
    const count = r.effective !== null && r.effective !== undefined ? fmtNum(r.effective) : '?';
    const avg = r.avgBytes ? fmtBytes(r.avgBytes) : '—';
    const est = r.bytes !== null ? fmtBytes(r.bytes) : '—';
    if (r.bytes) totalBytes += r.bytes;
    if (r.effective) totalDocs += r.effective;
    console.log('  ' + label + String(count).padStart(12) + '  ' + String(avg).padStart(12) + '  ' + String(est).padStart(12));
  }
  console.log('  ' + '-'.repeat(70));
  console.log('  ' + 'total estimado'.padEnd(28) + String(fmtNum(totalDocs)).padStart(12) + '  ' + ''.padStart(12) + '  ' + fmtBytes(totalBytes).padStart(12));
  console.log('');
  return { totalBytes, totalDocs };
}

/* ------------------------------------------------------------------ */
/* vínculos de campanha                                                */
/* ------------------------------------------------------------------ */

// Quando um usuário é jogador numa campanha de outra pessoa, o filtro `uid ==`
// não traz a campanha (o dono do doc é o mestre). Mas a ficha referencia
// `campaignDocId` e a tela da ficha só termina de carregar se o doc da
// campanha (e o log dela) existir. Então aqui buscamos esses docs pelo id.
async function importReferencedCampaigns(source, db, opts) {
  const out = { campaigns: 0, logs: 0 };
  const campaignIds = new Set();
  for (const [key, rec] of Object.entries(db.docs)) {
    if (!key.startsWith('characters/')) continue;
    if (opts.userUid && rec?.data?.uid !== opts.userUid) continue;
    const cid = rec?.data?.campaignDocId;
    if (cid && !db.docs[`campaigns/${cid}`]) campaignIds.add(cid);
  }
  for (const cid of campaignIds) {
    let doc = null;
    try { doc = await source.getDoc('campaigns', cid); } catch { /* ignora */ }
    if (doc) {
      db.docs[`campaigns/${cid}`] = recordFromItem(doc);
      out.campaigns++;
    }
  }
  const logIds = new Set();
  for (const [key, rec] of Object.entries(db.docs)) {
    if (!key.startsWith('campaigns/')) continue;
    const own = !opts.userUid || rec?.data?.uid === opts.userUid;
    if (!own && !campaignIds.has(key.split('/')[1])) continue;
    const lid = rec?.data?.campaignLogId;
    if (lid && !db.docs[`campaignLogs/${lid}`]) logIds.add(lid);
  }
  for (const lid of logIds) {
    let doc = null;
    try { doc = await source.getDoc('campaignLogs', lid); } catch { /* ignora */ }
    if (doc) {
      db.docs[`campaignLogs/${lid}`] = recordFromItem(doc);
      out.logs++;
    }
  }
  return out;
}

/* ------------------------------------------------------------------ */
/* imagens do Firebase Storage                                         */
/* ------------------------------------------------------------------ */

// Fotos de perfil, de campanha e de ameaças ficam no Firebase Storage e os
// documentos só guardam a URL (https://firebasestorage.googleapis.com/...).
// Aqui elas são baixadas para data/uploads/ (mesmo lugar que o servidor local
// usa) — o fs-client reescreve a URL para o host local na hora de ler.
const STORAGE_URL_RE = /^https:\/\/firebasestorage\.googleapis\.com\/v0\/b\/([^/]+)\/o\/([^?#]+)(?:\?([^#]*))?$/;

function collectStorageUrls(docs) {
  const urls = new Map();
  const walk = (v) => {
    if (typeof v === 'string') {
      const m = STORAGE_URL_RE.exec(v);
      if (m) {
        urls.set(v, {
          bucket: decodeURIComponent(m[1]),
          objectPath: decodeURIComponent(m[2]),
          query: m[3] || '',
        });
      }
    } else if (Array.isArray(v)) {
      for (const x of v) walk(x);
    } else if (v && typeof v === 'object') {
      for (const k in v) walk(v[k]);
    }
  };
  for (const rec of Object.values(docs)) walk(rec.data);
  return urls;
}

async function downloadStorageImages(db, opts) {
  const urls = collectStorageUrls(db.docs);
  const out = { found: urls.size, downloaded: 0, skipped: 0, failed: 0, bytes: 0 };
  if (!urls.size) return out;

  const uploadsRoot = path.join(path.dirname(opts.out), 'uploads');
  const safeBucket = (b) => b.replace(/[^A-Za-z0-9._-]/g, '_');
  let i = 0;
  process.stdout.write(`\r  [imagens] ${urls.size} imagem(ns) referenciada(s) no Storage`);
  for (const [url, info] of urls) {
    i++;
    const key = `${info.bucket}/${info.objectPath}`;
    const rel = info.objectPath.split('/').filter(s => s && s !== '.' && s !== '..').join('/');
    const abs = path.join(uploadsRoot, safeBucket(info.bucket), rel);
    if (db.files[key] && fs.existsSync(abs)) { out.skipped++; continue; }
    try {
      const resp = await fetch(url);
      if (!resp.ok) throw new Error('HTTP ' + resp.status);
      const buf = Buffer.from(await resp.arrayBuffer());
      fs.mkdirSync(path.dirname(abs), { recursive: true });
      fs.writeFileSync(abs, buf);
      const now = new Date().toISOString();
      db.files[key] = {
        contentType: (resp.headers.get('content-type') || 'application/octet-stream').split(';')[0],
        size: buf.length,
        md5Hash: crypto.createHash('md5').update(buf).digest('base64'),
        generation: String(Date.now()),
        timeCreated: now,
        updated: now,
        token: new URLSearchParams(info.query).get('token') || crypto.randomUUID(),
      };
      out.downloaded++;
      out.bytes += buf.length;
    } catch (e) {
      out.failed++;
    }
    if (!opts.quiet && i % 10 === 0) process.stdout.write(`\r  [imagens] ${i}/${urls.size} (${fmtBytes(out.bytes)})      `);
  }
  if (!opts.quiet) process.stdout.write('\r  [imagens] ' + fmtNum(urls.size) + ' referência(s) — ' + fmtNum(out.downloaded) + ' baixada(s)' + (out.failed ? ', ' + out.failed + ' falhou(aram)' : '') + '          \n');
  return out;
}

/* ------------------------------------------------------------------ */
/* importação                                                          */
/* ------------------------------------------------------------------ */

async function importCollections(source, selection, opts) {
  const db = opts.replace
    ? { docs: {}, accounts: {}, sessions: {}, files: {} }
    : loadDb(opts.out);

  const stats = {};
  let accountsCreated = 0;
  let bytes = 0;

  for (const col of selection) {
    const owner = COLLECTIONS[col]?.owner;
    let n = 0;
    let colBytes = 0;
    process.stdout.write(`\n  [${col}] importando...`);
    for await (const item of source.iterate(col, { uid: opts.userUid, limit: opts.limit })) {
      if (opts.publicOnly && item.data && item.data.private === true) continue;
      const key = `${col}/${item.id}`;
      db.docs[key] = recordFromItem(item);
      n++;
      colBytes += Buffer.byteLength(JSON.stringify(item.data || {}));
      if (!opts.quiet && n % 100 === 0) {
        process.stdout.write(`\r  [${col}] ${fmtNum(n)} docs (${fmtBytes(colBytes)})      `);
      }
      if (col === 'users' && !opts.noAccounts) {
        const acc = accountFromUser(item.id, item.data || {});
        if (!db.accounts[acc.uid]) accountsCreated++;
        db.accounts[acc.uid] = { ...(db.accounts[acc.uid] || {}), ...acc };
      }
    }
    stats[col] = { docs: n, bytes: colBytes };
    bytes += colBytes;
    process.stdout.write(`\r  [${col}] ${fmtNum(n)} docs (${fmtBytes(colBytes)}) — ok          \n`);
  }

  // Campanhas/logs referenciados pelas fichas (inclui campanhas de outros mestres)
  let linked = null;
  if (selection.includes('characters')) {
    linked = await importReferencedCampaigns(source, db, opts);
    if (linked.campaigns || linked.logs) {
      console.log(`  [vínculos] +${linked.campaigns} campanha(s) e +${linked.logs} log(s) referenciados pelas fichas`);
    }
  }

  // Limpa sobras de uma versão anterior do importador (conta criada com uid
  // "[object Object]" quando o link do perfil não era reconhecido)
  if (opts.userUid) {
    delete db.accounts['[object Object]'];
    delete db.docs['users/[object Object]'];
  }

  // Garante uma conta local para o usuário filtrado, mesmo sem importar users
  if (opts.userUid && !opts.noAccounts) {
    const uid = opts.userUid;
    if (!db.accounts[uid]) {
      let userDoc = null;
      try { userDoc = await source.getDoc('users', uid); } catch { /* ignora */ }
      db.accounts[uid] = accountFromUser(uid, userDoc?.data || {});
      accountsCreated++;
    }
  }

  // imagens referenciadas no Storage
  db.files = db.files || {};
  const images = opts.noImages
    ? { found: 0, downloaded: 0, skipped: 0, failed: 0, bytes: 0 }
    : await downloadStorageImages(db, opts);

  const dbText = saveDb(opts.out, db);
  return { stats, bytes, accountsCreated, images, linked, dbBytes: dbText, docsTotal: Object.keys(db.docs).length };
}

/* ------------------------------------------------------------------ */
/* modo interativo                                                     */
/* ------------------------------------------------------------------ */

async function interactive(opts, source) {
  console.log(`
  ┌──────────────────────────────────────────────────────────────┐
  │  C.R.I.S. — importar dados do Firebase original             │
  │  Origem: ${String(opts.sourceLabel).padEnd(50)}│
  └──────────────────────────────────────────────────────────────┘

  O que você quer transferir?

    1) Tudo (todas as coleções: fichas, campanhas, homebrew, usuários)
    2) Fichas de agente (characters)
    3) Campanhas e logs de campanha
    4) Homebrew (ameaças, itens, habilidades, rituais)
    5) Usuários / contas
    6) Escolher coleções manualmente
    7) Só o conteúdo de um usuário (uid ou link da ficha)
    0) Sair
`);

  const opt = await ask('  Opção: ');
  let selection = null;
  switch (opt) {
    case '1': selection = GROUPS.all; break;
    case '2': selection = GROUPS.agents; break;
    case '3': selection = GROUPS.campaigns; break;
    case '4': selection = GROUPS.homebrew; break;
    case '5': selection = GROUPS.users; break;
    case '6': {
      console.log('');
      const keys = Object.keys(COLLECTIONS);
      keys.forEach((k, i) => console.log(`    ${String(i + 1).padStart(2)}) ${COLLECTIONS[k].label}  (${k})`));
      const ans = await ask('\n  Números separados por vírgula (ex.: 1,3,5): ');
      selection = [];
      for (const n of ans.split(',').map(s => Number(s.trim())).filter(Boolean)) {
        const k = keys[n - 1];
        if (k && !selection.includes(k)) selection.push(k);
      }
      if (!selection.length) fail('nenhuma coleção escolhida.');
      break;
    }
    case '7': {
      const v = await ask('  uid ou link (https://crisordemparanormal.com/agente/<id> ou /perfil/<uid>): ');
      const u = resolveUserArg(v);
      opts.userArg = u;
      selection = GROUPS.all.slice();
      break;
    }
    case '0': case '': closeRl(); process.exit(0); break;
    default: fail('opção inválida.');
  }

  // filtros opcionais
  const lim = await ask('\n  Limite de documentos por coleção (Enter = sem limite): ');
  if (lim && Number(lim) > 0) opts.limit = Number(lim);

  if (selection.includes('characters')) {
    const pub = await ask('  Importar somente fichas públicas (ignore as marcadas como privadas)? [s/N]: ');
    if (/^s/i.test(pub)) opts.publicOnly = true;
  }

  return selection;
}

/* ------------------------------------------------------------------ */
/* main                                                                */
/* ------------------------------------------------------------------ */

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  if (opts.help) { console.log(HELP); return; }

  opts.project = opts.project || DEFAULTS.project;
  opts.apiKey = opts.apiKey || DEFAULTS.apiKey;
  opts.pageSize = opts.pageSize || DEFAULTS.pageSize;
  opts.out = opts.out || DEFAULTS.out;
  opts.maxMB = Number.isFinite(opts.maxMB) ? opts.maxMB : DEFAULTS.maxMB;

  /* ---------- fonte ---------- */
  const source = opts.from
    ? makeSnapshotSource(opts.from)
    : makeFirestoreSource({ project: opts.project, apiKey: opts.apiKey, pageSize: opts.pageSize });
  opts.sourceLabel = source.label;

  /* ---------- resolução do usuário ---------- */
  let userInfo = null;
  if (opts.user) {
    userInfo = resolveUserArg(opts.user);
    if (userInfo.mechanism === 'sheetId') {
      const doc = await source.getDoc('characters', userInfo.sheetId);
      if (!doc) fail(`ficha não encontrada: ${userInfo.sheetId}`);
      if (!doc.data || !doc.data.uid) fail('a ficha não tem campo uid; não dá para descobrir o dono.');
      userInfo.uid = doc.data.uid;
      console.log(`\n  Ficha ${userInfo.sheetId} pertence ao usuário ${userInfo.uid}`);
    }
  }

  /* ---------- seleção ---------- */
  const hasSelection = Boolean(opts.only || opts.all || opts.user);
  let selection = null;

  if (opts.only) selection = expandSelection(opts.only);
  else if (hasSelection) selection = GROUPS.all.slice();

  if (!selection) {
    if (process.stdin.isTTY && !opts.dryRun) {
      selection = await interactive(opts, source);
    } else if (opts.from) {
      selection = GROUPS.all.slice();
    } else {
      console.log(HELP);
      return;
    }
  }
  if (opts.userArg) {
    const u = resolveUserArg(opts.userArg);
    if (u.mechanism === 'sheetId') {
      const doc = await source.getDoc('characters', u.sheetId);
      if (!doc) fail(`ficha não encontrada: ${u.sheetId}`);
      u.uid = doc.data?.uid;
    }
    userInfo = u;
  }
  if (userInfo) opts.userUid = userInfo.uid;

  /* ---------- estimativa ---------- */
  console.log(`\n  Consultando ${source.label} ...`);
  let rows;
  try {
    rows = await estimate(source, selection, opts);
  } catch (e) {
    fail(`não foi possível consultar a fonte: ${e.message}`);
  }
  const { totalBytes, totalDocs } = printEstimate(rows, opts);

  if (opts.dryRun) {
    console.log('  (dry-run: nada foi gravado)\n');
    closeRl();
    return;
  }

  /* ---------- teto de tamanho ---------- */
  const capBytes = opts.maxMB * 1024 * 1024;
  if (!opts.force && totalBytes > capBytes) {
    console.log(`  ⚠  A importação estimada (${fmtBytes(totalBytes)}) passa do teto de ${opts.maxMB} MB.`);
    console.log('     Opções: usar --limit <n>, --user <uid>, --only <grupo>, aumentar --max-mb ou usar --force.\n');
    if (process.stdin.isTTY) {
      const ans = await ask('  Continuar mesmo assim? [s/N]: ');
      if (!/^s/i.test(ans)) { closeRl(); return; }
    } else {
      closeRl();
      process.exit(2);
    }
  }

  /* ---------- snapshot (exporta o bruto) ---------- */
  if (opts.snapshot) {
    const cols = {};
    let bytes = 0;
    for (const col of selection) {
      cols[col] = [];
      process.stdout.write(`\n  [${col}] exportando para snapshot...`);
      for await (const item of source.iterate(col, { uid: opts.userUid, limit: opts.limit })) {
        if (opts.publicOnly && item.data && item.data.private === true) continue;
        cols[col].push({ id: item.id, createTime: item.createTime, updateTime: item.updateTime, data: item.data });
        bytes += Buffer.byteLength(JSON.stringify(item.data || {}));
        if (!opts.quiet && cols[col].length % 100 === 0) {
          process.stdout.write(`\r  [${col}] ${fmtNum(cols[col].length)} docs (${fmtBytes(bytes)})      `);
        }
      }
      process.stdout.write(`\r  [${col}] ${fmtNum(cols[col].length)} docs — ok          \n`);
    }
    writeSnapshot(opts.snapshot, cols, { source: source.label, project: opts.project });
    console.log(`\n  Snapshot salvo em ${opts.snapshot} (${fmtBytes(fs.statSync(opts.snapshot).size)})\n`);
    console.log('  Para importar depois (offline):');
    console.log(`    node tools/import-from-firebase.mjs --from "${path.relative(process.cwd(), opts.snapshot)}"\n`);
    closeRl();
    return;
  }

  /* ---------- importação ---------- */
  let result;
  try {
    result = await importCollections(source, selection, opts);
  } catch (e) {
    fail(`erro durante a importação: ${e.message}`);
  }

  console.log('\n  ── resultado ─────────────────────────────────────────────');
  for (const [col, s] of Object.entries(result.stats)) {
    console.log(`    ${(COLLECTIONS[col]?.label || col).padEnd(26)} ${String(fmtNum(s.docs)).padStart(10)} docs  ${fmtBytes(s.bytes).padStart(10)}`);
  }
  console.log('  ──────────────────────────────────────────────────────────');
  console.log(`    arquivo: ${opts.out} (${fmtBytes(result.dbBytes)}, ${fmtNum(result.docsTotal)} docs no total)`);
  if (result.accountsCreated) console.log(`    contas locais criadas: ${result.accountsCreated}`);
  if (result.linked && (result.linked.campaigns || result.linked.logs)) {
    console.log(`    vínculos: ${result.linked.campaigns} campanha(s) e ${result.linked.logs} log(s) referenciados pelas fichas importadas`);
  }
  if (result.images && result.images.found) {
    console.log(`    imagens: ${result.images.downloaded} baixada(s)${result.images.skipped ? `, ${result.images.skipped} já tinha(m)` : ''}${result.images.failed ? `, ${result.images.failed} falhou(aram)` : ''}  ${fmtBytes(result.images.bytes)}`);
  }
  if (opts.userUid) {
    const acc = loadDb(opts.out).accounts[opts.userUid];
    console.log(`\n  Entre no app com a conta: ${acc ? (acc.displayName || '(sem nome)') + (acc.email ? ` <${acc.email}>` : '') : opts.userUid}`);
  }
  console.log('\n  Próximos passos:');
  console.log('    1) pare e reinicie o servidor (npm start) para ele recarregar o banco');
  console.log('    2) abra http://localhost:8080 e faça login pela página local\n');
  closeRl();
}

main().catch((e) => {
  closeRl();
  console.error('\n  ✘ erro inesperado:', e && e.stack ? e.stack : e);
  process.exit(1);
});
