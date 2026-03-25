import crypto from 'node:crypto';

const CHALLENGE_COOKIE = 'admin_challenge';
const SESSION_COOKIE = 'admin_session';
const CHALLENGE_TTL_SECONDS = 60 * 5;
const SESSION_TTL_SECONDS = 60 * 60 * 8;
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const rateLimitStore = new Map();

function appendCookie(res, value) {
  const current = res.getHeader('Set-Cookie');

  if (!current) {
    res.setHeader('Set-Cookie', [value]);
    return;
  }

  if (Array.isArray(current)) {
    res.setHeader('Set-Cookie', [...current, value]);
    return;
  }

  res.setHeader('Set-Cookie', [current, value]);
}

function serializeCookie(name, value, maxAgeSeconds) {
  const parts = [
    `${name}=${value}`,
    'Path=/',
    'HttpOnly',
    'SameSite=Strict',
    `Max-Age=${maxAgeSeconds}`,
  ];

  if (process.env.NODE_ENV === 'production') {
    parts.push('Secure');
  }

  return parts.join('; ');
}

function base64UrlEncode(value) {
  return Buffer.from(value)
    .toString('base64')
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/g, '');
}

function base64UrlDecode(value) {
  const normalized = value.replace(/-/g, '+').replace(/_/g, '/');
  const padding = normalized.length % 4 === 0 ? '' : '='.repeat(4 - (normalized.length % 4));
  return Buffer.from(`${normalized}${padding}`, 'base64').toString('utf8');
}

function signPayload(payload, secret) {
  const payloadText = base64UrlEncode(JSON.stringify(payload));
  const signature = crypto
    .createHmac('sha256', secret)
    .update(payloadText)
    .digest('base64')
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/g, '');

  return `${payloadText}.${signature}`;
}

function safeEqual(left, right) {
  const leftBuffer = Buffer.from(left);
  const rightBuffer = Buffer.from(right);

  if (leftBuffer.length !== rightBuffer.length) {
    return false;
  }

  return crypto.timingSafeEqual(leftBuffer, rightBuffer);
}

function readCookie(req, cookieName) {
  const rawCookie = req.headers?.cookie;

  if (!rawCookie) {
    return null;
  }

  const cookies = rawCookie.split(';');

  for (const entry of cookies) {
    const [name, ...rest] = entry.trim().split('=');

    if (name === cookieName) {
      return rest.join('=');
    }
  }

  return null;
}

function verifySignedToken(token, secret) {
  if (!token || !secret || !token.includes('.')) {
    return null;
  }

  const [payloadText, signature] = token.split('.');
  const expectedSignature = crypto
    .createHmac('sha256', secret)
    .update(payloadText)
    .digest('base64')
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/g, '');

  if (!safeEqual(signature, expectedSignature)) {
    return null;
  }

  try {
    const payload = JSON.parse(base64UrlDecode(payloadText));

    if (typeof payload.exp !== 'number' || payload.exp < Date.now()) {
      return null;
    }

    return payload;
  } catch {
    return null;
  }
}

function normalizeBase32(value) {
  return value.toUpperCase().replace(/[^A-Z2-7]/g, '');
}

function decodeBase32(value) {
  const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
  let bits = '';
  const bytes = [];

  for (const character of normalizeBase32(value)) {
    const index = alphabet.indexOf(character);

    if (index === -1) {
      continue;
    }

    bits += index.toString(2).padStart(5, '0');
  }

  for (let offset = 0; offset + 8 <= bits.length; offset += 8) {
    bytes.push(Number.parseInt(bits.slice(offset, offset + 8), 2));
  }

  return Buffer.from(bytes);
}

function generateTotp(secretBuffer, timestampMs) {
  const counter = Math.floor(timestampMs / 1000 / 30);
  const counterBuffer = Buffer.alloc(8);
  counterBuffer.writeBigUInt64BE(BigInt(counter));

  const digest = crypto.createHmac('sha1', secretBuffer).update(counterBuffer).digest();
  const offset = digest[digest.length - 1] & 0x0f;
  const code =
    ((digest[offset] & 0x7f) << 24) |
    ((digest[offset + 1] & 0xff) << 16) |
    ((digest[offset + 2] & 0xff) << 8) |
    (digest[offset + 3] & 0xff);

  return String(code % 1000000).padStart(6, '0');
}

function cleanupRateLimitStore() {
  const cutoff = Date.now() - RATE_LIMIT_WINDOW_MS;

  for (const [key, record] of rateLimitStore.entries()) {
    if (record.updatedAt < cutoff) {
      rateLimitStore.delete(key);
    }
  }
}

export function sendJson(res, statusCode, payload) {
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(payload));
}

export async function readJsonBody(req) {
  if (req.body && typeof req.body === 'object') {
    return req.body;
  }

  const chunks = [];

  for await (const chunk of req) {
    chunks.push(chunk);
  }

  if (chunks.length === 0) {
    return {};
  }

  return JSON.parse(Buffer.concat(chunks).toString('utf8'));
}

export function getConfig() {
  const config = {
    email: process.env.ADMIN_EMAIL?.trim().toLowerCase() ?? '',
    passwordHash: process.env.ADMIN_PASSWORD_HASH?.trim() ?? '',
    passwordSalt: process.env.ADMIN_PASSWORD_SALT?.trim() ?? '',
    sessionSecret: process.env.ADMIN_SESSION_SECRET?.trim() ?? '',
    totpSecret: process.env.ADMIN_TOTP_SECRET_BASE32?.trim() ?? '',
  };

  const missing = Object.entries({
    ADMIN_EMAIL: config.email,
    ADMIN_PASSWORD_HASH: config.passwordHash,
    ADMIN_PASSWORD_SALT: config.passwordSalt,
    ADMIN_SESSION_SECRET: config.sessionSecret,
    ADMIN_TOTP_SECRET_BASE32: config.totpSecret,
  })
    .filter(([, value]) => !value)
    .map(([key]) => key);

  return {
    ...config,
    configured: missing.length === 0,
    missing,
  };
}

export function enforceMethod(req, res, allowedMethod) {
  if (req.method === allowedMethod) {
    return true;
  }

  sendJson(res, 405, {
    ok: false,
    message: `Method ${req.method} is not allowed.`,
  });
  return false;
}

export function enforceRateLimit(req, res, scope, maxAttempts = 6) {
  cleanupRateLimitStore();

  const forwardedFor = req.headers['x-forwarded-for'];
  const clientAddress = forwardedFor?.split(',')[0]?.trim() || req.socket?.remoteAddress || 'unknown';
  const key = `${scope}:${clientAddress}`;
  const existing = rateLimitStore.get(key);

  if (!existing) {
    rateLimitStore.set(key, {
      count: 1,
      updatedAt: Date.now(),
    });
    return true;
  }

  existing.count += 1;
  existing.updatedAt = Date.now();
  rateLimitStore.set(key, existing);

  if (existing.count > maxAttempts) {
    sendJson(res, 429, {
      ok: false,
      message: 'Too many attempts. Please wait a few minutes before trying again.',
    });
    return false;
  }

  return true;
}

export function verifyPassword(password, passwordSalt, expectedHash) {
  const derivedKey = crypto.scryptSync(password, passwordSalt, 64).toString('hex');
  return safeEqual(derivedKey, expectedHash);
}

export function verifyTotp(code, secret) {
  const normalizedCode = String(code ?? '').replace(/\s+/g, '');

  if (!/^\d{6}$/.test(normalizedCode)) {
    return false;
  }

  const secretBuffer = decodeBase32(secret);

  for (let offset = -1; offset <= 1; offset += 1) {
    const candidate = generateTotp(secretBuffer, Date.now() + offset * 30000);

    if (safeEqual(candidate, normalizedCode)) {
      return true;
    }
  }

  return false;
}

export function issueChallenge(res, email, secret) {
  const token = signPayload(
    {
      sub: email,
      scope: 'challenge',
      exp: Date.now() + CHALLENGE_TTL_SECONDS * 1000,
    },
    secret,
  );

  appendCookie(res, serializeCookie(CHALLENGE_COOKIE, token, CHALLENGE_TTL_SECONDS));
}

export function clearChallenge(res) {
  appendCookie(res, serializeCookie(CHALLENGE_COOKIE, '', 0));
}

export function readChallenge(req, secret) {
  const payload = verifySignedToken(readCookie(req, CHALLENGE_COOKIE), secret);

  if (!payload || payload.scope !== 'challenge') {
    return null;
  }

  return payload;
}

export function issueSession(res, email, secret) {
  const token = signPayload(
    {
      sub: email,
      scope: 'session',
      exp: Date.now() + SESSION_TTL_SECONDS * 1000,
    },
    secret,
  );

  appendCookie(res, serializeCookie(SESSION_COOKIE, token, SESSION_TTL_SECONDS));
}

export function clearSession(res) {
  appendCookie(res, serializeCookie(SESSION_COOKIE, '', 0));
}

export function readSession(req, secret) {
  const payload = verifySignedToken(readCookie(req, SESSION_COOKIE), secret);

  if (!payload || payload.scope !== 'session') {
    return null;
  }

  return payload;
}
