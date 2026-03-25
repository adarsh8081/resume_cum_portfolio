import { clearChallenge, clearSession, enforceMethod, sendJson } from './_auth.js';

export default function handler(req, res) {
  if (!enforceMethod(req, res, 'POST')) {
    return;
  }

  clearChallenge(res);
  clearSession(res);

  sendJson(res, 200, {
    ok: true,
    message: 'Signed out.',
  });
}
