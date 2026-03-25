import { enforceMethod, getConfig, readSession, sendJson } from './_auth.js';

export default function handler(req, res) {
  if (!enforceMethod(req, res, 'GET')) {
    return;
  }

  const config = getConfig();

  if (!config.configured) {
    sendJson(res, 200, {
      ok: true,
      configured: false,
      authenticated: false,
      email: null,
      missing: config.missing,
    });
    return;
  }

  const session = readSession(req, config.sessionSecret);

  sendJson(res, 200, {
    ok: true,
    configured: true,
    authenticated: Boolean(session),
    email: session?.sub ?? null,
  });
}
