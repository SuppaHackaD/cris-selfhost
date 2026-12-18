/**
 * Emulação mínima do Firebase Storage (REST) usada pelo C.R.I.S. para
 * armazenar fotos de perfil (imagens de personagem vão em base64 no Firestore).
 *
 *   POST   /v0/b/:bucket/o?name=<caminho>       (uploadType=multipart)
 *   GET    /v0/b/:bucket/o/:path                (metadados)
 *   GET    /v0/b/:bucket/o/:path?alt=media      (download)
 *   DELETE /v0/b/:bucket/o/:path
 */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { config, dataPath } from './config.mjs';
import { getDb, save } from './store.mjs';
import { currentUid } from './api.mjs';
import { readBody, sendJson, sendBuffer } from './http-util.mjs';

function uploadsDir(bucket) {
  return dataPath('uploads', bucket.replace(/[^A-Za-z0-9._-]/g, '_'));
}

function safeRel(p) {
  const clean = String(p || '').replace(/\\/g, '/').replace(/^\/+/, '');
  const parts = clean.split('/').filter(s => s && s !== '.' && s !== '..');
  return parts.join('/');
}

function filePath(bucket, objectPath) {
  return path.join(uploadsDir(bucket), safeRel(objectPath));
}

function metadataFor(bucket, objectPath) {
  const db = getDb();
  const key = `${bucket}/${objectPath}`;
  const rec = db.files[key];
  const abs = filePath(bucket, objectPath);
  if (!rec || !fs.existsSync(abs)) return null;
  const stat = fs.statSync(abs);
  return {
    name: objectPath,
    bucket,
    generation: rec.generation || '1',
    metageneration: '1',
    contentType: rec.contentType || 'application/octet-stream',
    timeCreated: rec.timeCreated,
    updated: rec.updated || rec.timeCreated,
    storageClass: 'STANDARD',
    size: String(stat.size),
    md5Hash: rec.md5Hash || '',
    downloadTokens: rec.token,
    fullPath: objectPath,
  };
}

function parseMultipart(buf, boundary) {
  const delim = Buffer.from('--' + boundary);
  const parts = [];
  let start = buf.indexOf(delim);
  while (start >= 0) {
    const from = start + delim.length;
    const next = buf.indexOf(delim, from);
    if (next < 0) break;
    parts.push(buf.slice(from, next));
    start = next;
  }
  // remove CRLF inicial/final e separa cabeçalhos do corpo
  return parts.map(part => {
    let p = part;
    if (p.slice(0, 2).toString() === '\r\n') p = p.slice(2);
    if (p.slice(-2).toString() === '\r\n') p = p.slice(0, -2);
    const sep = p.indexOf('\r\n\r\n');
    if (sep < 0) return { headers: {}, body: p };
    const headersRaw = p.slice(0, sep).toString('utf8');
    const headers = {};
    for (const line of headersRaw.split('\r\n')) {
      const i = line.indexOf(':');
      if (i > 0) headers[line.slice(0, i).trim().toLowerCase()] = line.slice(i + 1).trim();
    }
    return { headers, body: p.slice(sep + 4) };
  });
}

export async function handleStorage(req, res, url) {
  const m = /^\/v0\/b\/([^/]+)\/o(?:\/(.+))?$/.exec(url.pathname);
  if (!m) return false;
  const bucket = decodeURIComponent(m[1]);
  const objectPath = m[2] ? decodeURIComponent(m[2]) : '';
  const method = req.method.toUpperCase();

  /* -------------------------------- upload -------------------------------- */
  if (method === 'POST' && objectPath === '') {
    if (!currentUid(req)) return sendJson(res, 401, { error: { code: 401, message: 'unauthorized' } });
    const name = url.searchParams.get('name') || '';
    const target = safeRel(name);
    if (!target) return sendJson(res, 400, { error: { code: 400, message: 'name obrigatório' } });
    const buf = await readBody(req);
    const contentTypeHeader = req.headers['content-type'] || '';
    let dataBuf = buf;
    let meta = {};
    if (contentTypeHeader.startsWith('multipart/')) {
      const boundary = /boundary=(?:"([^"]+)"|([^;]+))/.exec(contentTypeHeader);
      const b = boundary ? (boundary[1] || boundary[2]) : null;
      if (b) {
        const parts = parseMultipart(buf, b);
        const jsonPart = parts.find(p => (p.headers['content-type'] || '').includes('application/json'));
        const mediaPart = parts.find(p => p !== jsonPart);
        if (jsonPart) {
          try { meta = JSON.parse(jsonPart.body.toString('utf8')); } catch { meta = {}; }
        }
        if (mediaPart) dataBuf = mediaPart.body;
      }
    }

    const abs = filePath(bucket, target);
    fs.mkdirSync(path.dirname(abs), { recursive: true });
    fs.writeFileSync(abs, dataBuf);

    const db = getDb();
    const now = new Date().toISOString();
    const token = crypto.randomUUID();
    db.files[`${bucket}/${target}`] = {
      contentType: meta.contentType || contentTypeHeader.split(';')[0] || 'application/octet-stream',
      size: dataBuf.length,
      md5Hash: crypto.createHash('md5').update(dataBuf).digest('base64'),
      generation: String(Date.now()),
      timeCreated: now,
      updated: now,
      token,
    };
    save();
    return sendJson(res, 200, metadataFor(bucket, target));
  }

  /* ------------------------------ metadados ------------------------------ */
  if (method === 'GET' && url.searchParams.get('alt') === 'media') {
    const abs = filePath(bucket, objectPath);
    if (!fs.existsSync(abs)) return sendJson(res, 404, { error: { code: 404, message: 'Not Found' } });
    const meta = metadataFor(bucket, objectPath) || {};
    const data = fs.readFileSync(abs);
    return sendBuffer(res, 200, data, meta.contentType || 'application/octet-stream', {
      'Cache-Control': 'public, max-age=31536000, immutable',
    });
  }

  if (method === 'GET') {
    const meta = metadataFor(bucket, objectPath);
    if (!meta) return sendJson(res, 404, { error: { code: 404, message: 'Not Found' } });
    return sendJson(res, 200, meta);
  }

  /* ------------------------------- delete -------------------------------- */
  if (method === 'DELETE') {
    if (!currentUid(req)) return sendJson(res, 401, { error: { code: 401, message: 'unauthorized' } });
    const abs = filePath(bucket, objectPath);
    const db = getDb();
    delete db.files[`${bucket}/${objectPath}`];
    save();
    if (fs.existsSync(abs)) fs.unlinkSync(abs);
    return sendJson(res, 200, {});
  }

  return false;
}
