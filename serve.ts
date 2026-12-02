// NEON SALVAGE — a tiny static server for local play-testing (Node 22,
// standard library only). `node serve.ts` serves game/ on
// http://localhost:8080 so the game can be played in desktop Chrome with
// no build step. It answers only files under game/, sends the MIME types
// a browser game needs, and is a development convenience, not a server
// for the internet.
import { createReadStream, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, normalize, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(fileURLToPath(new URL('./game', import.meta.url)));
const args = process.argv.slice(2);
const portIndex = args.indexOf('--port');
const wanted = portIndex === -1 ? 8080 : Number(args[portIndex + 1]);
const port = Number.isInteger(wanted) && wanted > 0 && wanted < 65536 ? wanted : 8080;

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
};

createServer((request, response) => {
  const urlPath = decodeURIComponent(new URL(request.url ?? '/', 'http://localhost').pathname);
  const target = resolve(join(root, normalize(urlPath).replace(/^(\.\.[/\\])+/, '')));
  if (!target.startsWith(root + sep) && target !== root) {
    response.writeHead(403);
    response.end('forbidden');
    return;
  }
  const file = target === root ? join(root, 'index.html') : target;
  let info;
  try {
    info = statSync(file);
  } catch {
    response.writeHead(404);
    response.end('not found');
    return;
  }
  if (!info.isFile()) {
    response.writeHead(404);
    response.end('not found');
    return;
  }
  response.writeHead(200, {
    'content-type': MIME[extname(file)] ?? 'application/octet-stream',
    'content-length': info.size,
  });
  createReadStream(file).pipe(response);
}).listen(port, () => {
  console.log(`NEON SALVAGE serving game/ at http://localhost:${port}`);
});
