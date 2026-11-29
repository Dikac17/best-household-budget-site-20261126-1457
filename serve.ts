// Hearth — tiny static server for local testing only. Serves app/ at
// http://localhost:8080 (or --port <n>). Not part of the entry's grading.
import { createReadStream } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = fileURLToPath(new URL('.', import.meta.url));
const port = Number(process.argv[process.argv.indexOf('--port') + 1] ?? 8080);

const TYPES: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
};

createServer((req, res) => {
  const path = (req.url ?? '/').split('?')[0];
  const file = join(here, 'app', path === '/' ? 'index.html' : path);
  if (!file.startsWith(join(here, 'app'))) { res.writeHead(403); res.end(); return; }
  res.writeHead(200, { 'Content-Type': TYPES[extname(file)] ?? 'application/octet-stream' });
  createReadStream(file).on('error', () => { res.writeHead(404); res.end('not found'); }).pipe(res);
}).listen(port, () => console.log(`Hearth serving app/ at http://localhost:${port}`));
