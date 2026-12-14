import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const siteRoot = path.join(here, 'site');
const entries = JSON.parse(fs.readFileSync(path.join(here, 'manifest.json'), 'utf8')).entries;

function reply(req, res, status, type, body) {
  res.writeHead(status, { 'content-type': type, 'content-length': body.length, 'cache-control': 'no-store', 'x-content-type-options': 'nosniff' });
  res.end(req.method === 'HEAD' ? undefined : body);
}

const server = http.createServer((req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') return reply(req, res, 405, 'text/plain', Buffer.from('Method not allowed'));
  let key;
  try { const u = new URL(req.url, 'http://127.0.0.1'); key = u.pathname + u.search; } catch (e) { return reply(req, res, 400, 'text/plain', Buffer.from('Bad request')); }
  const entry = Object.prototype.hasOwnProperty.call(entries, key) ? entries[key] : null;
  const file = entry ? path.resolve(siteRoot, entry.file) : '';
  if (!entry || !file.startsWith(siteRoot + path.sep)) return reply(req, res, 404, 'text/plain', Buffer.from('Not found'));
  fs.readFile(file, (err, data) => {
    if (err) return reply(req, res, 404, 'text/plain', Buffer.from('Not found'));
    reply(req, res, entry.status || 200, entry.type || 'application/octet-stream', data);
  });
});

const port = process.env.PORT !== undefined ? Number(process.env.PORT) : 8642;
server.listen(port, '127.0.0.1', () => console.log('http://127.0.0.1:' + server.address().port + '/'));
