import {
  clearChallenge,
  enforceMethod,
  enforceRateLimit,
  getConfig,
  issueSession,
  readChallenge,
  readJsonBody,
  sendJson,
  verifyTotp,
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

  if (!enforceRateLimit(req, res, 'mfa')) {
    return;
  }

  const challenge = readChallenge(req, config.sessionSecret);

  if (!challenge) {
    sendJson(res, 401, {
      ok: false,
      message: 'Your 2-step challenge expired. Sign in again to continue.',
    });
    return;
  }

  try {
    const body = await readJsonBody(req);
    const code = String(body.code ?? '').trim();

    if (!verifyTotp(code, config.totpSecret)) {
      sendJson(res, 401, {
        ok: false,
        message: 'Invalid authenticator code.',
      });
      return;
    }

    clearChallenge(res);
    issueSession(res, challenge.sub, config.sessionSecret);

    sendJson(res, 200, {
      ok: true,
      message: 'Admin access granted.',
    });
  } catch {
    sendJson(res, 400, {
      ok: false,
      message: 'Invalid request payload.',
    });
  }
}
