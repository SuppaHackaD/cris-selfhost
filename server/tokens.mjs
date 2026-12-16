import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { config, dataPath, b64url } from './config.mjs';
import { effectiveEmail } from './store.mjs';

const SECRET_FILE = dataPath('jwt-secret.txt');
let secret = null;

function loadSecret() {
  if (secret) return secret;
  fs.mkdirSync(config.dataDir, { recursive: true });
  if (fs.existsSync(SECRET_FILE)) {
    secret = fs.readFileSync(SECRET_FILE, 'utf8').trim();
  }
  if (!secret) {
    secret = crypto.randomBytes(48).toString('hex');
    fs.writeFileSync(SECRET_FILE, secret, { mode: 0o600 });
  }
  return secret;
}

function sign(input) {
  return crypto.createHmac('sha256', loadSecret()).update(input).digest('base64url');
}

export function createIdToken(account, { expiresIn = config.tokenTtlSeconds } = {}) {
  const now = Math.floor(Date.now() / 1000);
  const header = { alg: 'HS256', typ: 'JWT', kid: 'cris-selfhost' };
  const provider = account.provider === 'google' ? 'google.com' : 'password';
  const payload = {
    iss: `https://securetoken.google.com/${config.projectId}`,
    aud: config.projectId,
    auth_time: now,
    user_id: account.uid,
    sub: account.uid,
    iat: now,
    exp: now + expiresIn,
    email: effectiveEmail(account),
    email_verified: true,
    name: account.displayName || undefined,
    picture: account.photoURL || undefined,
    firebase: {
      identities: {
        email: [effectiveEmail(account)],
        ...(account.provider === 'google' ? { 'google.com': [account.uid] } : {}),
      },
      sign_in_provider: provider,
    },
  };
  const head = b64url(JSON.stringify(header));
  const body = b64url(JSON.stringify(payload));
  return `${head}.${body}.${sign(`${head}.${body}`)}`;
}

export function decodeIdToken(token) {
  if (!token || typeof token !== 'string') return null;
  const parts = token.split('.');
  if (parts.length !== 3) return null;
  try {
    const payload = JSON.parse(Buffer.from(parts[1], 'base64url').toString('utf8'));
    const expected = sign(`${parts[0]}.${parts[1]}`);
    if (expected.length !== parts[2].length) return null;
    if (!crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(parts[2]))) return null;
    return payload;
  } catch {
    return null;
  }
}

export function createRefreshToken(uid) {
  return `${uid || 'anon'}.${crypto.randomBytes(24).toString('hex')}`;
}
