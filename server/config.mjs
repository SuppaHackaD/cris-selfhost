import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
export const ROOT = path.resolve(HERE, '..');

function loadEnvFile(file) {
  if (!fs.existsSync(file)) return;
  for (const line of fs.readFileSync(file, 'utf8').split(/\r?\n/)) {
    const m = /^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/.exec(line);
    if (!m) continue;
    if (process.env[m[1]] === undefined) process.env[m[1]] = m[2].replace(/^["']|["']$/g, '');
  }
}
loadEnvFile(path.join(ROOT, '.env'));

export const config = {
  port: Number(process.env.PORT || 8080),
  host: process.env.HOST || '0.0.0.0',
  /** URL pública (ex.: https://cris.meudominio.com). Vazio = deduzir do request. */
  publicUrl: (process.env.PUBLIC_URL || '').replace(/\/$/, ''),
  dataDir: process.env.DATA_DIR || path.join(ROOT, 'data'),
  publicDir: path.join(ROOT, 'public'),
  projectId: process.env.FIREBASE_PROJECT_ID || 'cris-ordem-paranormal',
  apiKey: process.env.FIREBASE_API_KEY || 'AIzaSyADXkE6U5j_hlSRxK3nfqyylmPXgUeGWsQ',
  storageBucket: process.env.FIREBASE_STORAGE_BUCKET || 'cris-ordem-paranormal.appspot.com',
  googleClientId: process.env.GOOGLE_CLIENT_ID || '',
  googleClientSecret: process.env.GOOGLE_CLIENT_SECRET || '',
  adminEmails: (process.env.ADMIN_EMAILS || '').split(',').map(s => s.trim().toLowerCase()).filter(Boolean),
  allowOpenRegistration: (process.env.ALLOW_OPEN_REGISTRATION || 'true') !== 'false',
  tokenTtlSeconds: Number(process.env.TOKEN_TTL_SECONDS || 60 * 60 * 24 * 30),
  cookieName: 'cris_session',
};

export function dataPath(...parts) {
  return path.join(config.dataDir, ...parts);
}

export function randomId(prefix = '') {
  return prefix + crypto.randomBytes(12).toString('hex');
}

/** ID no estilo Firestore (20 chars alfanuméricos). */
export function firestoreId() {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  const bytes = crypto.randomBytes(20);
  let out = '';
  for (let i = 0; i < 20; i++) out += chars[bytes[i] % chars.length];
  return out;
}

export function b64url(input) {
  return Buffer.from(input).toString('base64url');
}
