import http from 'node:http';
import loginHandler from './api/admin/login.js';
import sessionHandler from './api/admin/session.js';
import verify2faHandler from './api/admin/verify-2fa.js';
import logoutHandler from './api/admin/logout.js';
import { URL } from 'node:url';
import fs from 'node:fs';

try {
  const envFile = fs.readFileSync('.env', 'utf-8');
  for (const line of envFile.split('\n')) {
    if (line.trim() && !line.startsWith('#')) {
      const [key, ...rest] = line.split('=');
      process.env[key.trim()] = rest.join('=').trim();
    }
  }
} catch (e) {
  console.log('No .env file found');
}

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, `http://${req.headers.host}`);
    console.log(`[REQ] ${req.method} ${url.pathname}`);
    if (url.pathname === '/api/admin/login') return await loginHandler(req, res);
    if (url.pathname === '/api/admin/session') return await sessionHandler(req, res);
    if (url.pathname === '/api/admin/verify-2fa') return await verify2faHandler(req, res);
    if (url.pathname === '/api/admin/logout') return await logoutHandler(req, res);
    
    res.statusCode = 404;
    res.end('Not found');
  } catch (err) {
    console.error('Server error:', err);
    res.statusCode = 500;
    res.end('Server error');
  }
});

server.listen(3001, () => console.log('API running on 3001'));
