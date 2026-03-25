import {
  clearChallenge,
  clearSession,
  enforceMethod,
  enforceRateLimit,
  getConfig,
  issueChallenge,
  readJsonBody,
  sendJson,
  verifyPassword,
} from './_auth.js';

export default async function handler(req, res) {
  if (!enforceMethod(req, res, 'POST')) {
    return;
  }

  const config = getConfig();

  if (!config.configured) {
    sendJson(res, 500, {
      ok: false,
      message: 'Admin authentication is not configured on the server.',
      missing: config.missing,
    });
    return;
  }

  if (!enforceRateLimit(req, res, 'login')) {
    return;
  }

  try {
    const body = await readJsonBody(req);
    const email = String(body.email ?? '').trim().toLowerCase();
    const password = String(body.password ?? '');

    if (!email || !password) {
      sendJson(res, 400, {
        ok: false,
        message: 'Email and password are required.',
      });
      return;
    }

    const validEmail = email === config.email;
    const validPassword = verifyPassword(password, config.passwordSalt, config.passwordHash);

    if (!validEmail || !validPassword) {
      clearChallenge(res);
      clearSession(res);
      sendJson(res, 401, {
        ok: false,
        message: 'Invalid admin credentials.',
      });
      return;
    }

    clearSession(res);
    issueChallenge(res, config.email, config.sessionSecret);

    sendJson(res, 200, {
      ok: true,
      requiresTwoFactor: true,
      message: 'Primary verification complete. Enter your authenticator code.',
    });
  } catch {
    sendJson(res, 400, {
      ok: false,
      message: 'Invalid request payload.',
    });
  }
}
