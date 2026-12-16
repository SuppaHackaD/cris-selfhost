import fs from 'node:fs';
import path from 'node:path';
import { config } from './config.mjs';

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.otf': 'font/otf',
  '.mp3': 'audio/mpeg',
  '.ogg': 'audio/ogg',
  '.wav': 'audio/wav',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.txt': 'text/plain; charset=utf-8',
  '.map': 'application/json; charset=utf-8',
};

const PUBLIC = config.publicDir;

function resolveSafe(urlPath) {
  let rel = decodeURIComponent(urlPath.split('?')[0]);
  rel = rel.replace(/\\/g, '/').replace(/^\/+/, '');
  const abs = path.normalize(path.join(PUBLIC, rel));
  if (!abs.startsWith(PUBLIC)) return null;
  return { abs, rel };
}

export function serveStatic(req, res, url) {
  const method = req.method.toUpperCase();
  if (method !== 'GET' && method !== 'HEAD') return false;

  let r = resolveSafe(url.pathname);
  if (!r) return false;

  let file = r.abs;
  let stat = fs.existsSync(file) ? fs.statSync(file) : null;
  if (stat && stat.isDirectory()) {
    file = path.join(file, 'index.html');
    stat = fs.existsSync(file) ? fs.statSync(file) : null;
  }

  // SPA fallback
  if (!stat) {
    // página local sem extensão: /__cris/patente -> /__cris/patente.html
    const htmlPath = file + '.html';
    if (!/\.[a-z0-9]{1,8}$/i.test(url.pathname) && fs.existsSync(htmlPath)) {
      file = htmlPath;
      stat = fs.statSync(file);
    } else {
      const looksLikeAsset = /\.[a-z0-9]{1,8}$/i.test(url.pathname);
      if (looksLikeAsset) return false; // deixa 404 (ex.: chunk inexistente)
      file = path.join(PUBLIC, 'index.html');
      if (!fs.existsSync(file)) return false;
      stat = fs.statSync(file);
    }
  }

  const ext = path.extname(file).toLowerCase();
  const type = MIME[ext] || 'application/octet-stream';
  const etag = `W/"${stat.size.toString(16)}-${Math.floor(stat.mtimeMs).toString(16)}"`;
  // os bundles de /assets/ e os scripts de /__cris/ são modificados no lugar
  // (o hash do Vite não muda), então revalidam pelo ETag em vez de ficar
  // "immutable" no navegador
  const cache = /\/(assets|__cris)\//.test(url.pathname)
    ? 'no-cache'
    : ext === '.html'
      ? 'no-cache'
      : 'public, max-age=3600';

  if (req.headers['if-none-match'] === etag) {
    res.writeHead(304, { ETag: etag, 'Cache-Control': cache });
    res.end();
    return true;
  }

  res.writeHead(200, {
    'Content-Type': type,
    'Content-Length': stat.size,
    'Cache-Control': cache,
    ETag: etag,
  });
  if (method === 'HEAD') { res.end(); return true; }
  fs.createReadStream(file).pipe(res);
  return true;
}
