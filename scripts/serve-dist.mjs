#!/usr/bin/env node
/*
 * Serve dist/ strictly static — NO SPA fallback — so you can verify that every
 * route really ships its own prerendered index.html and that unknown paths get
 * a true 404 (like Cloudflare Pages would: 404.html with a 404 status).
 *
 * Usage: node scripts/serve-dist.mjs [port]   (default 4173)
 */
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distDir = path.join(root, 'dist');
const port = Number(process.argv[2] ?? process.env.PORT ?? 4173);

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.map': 'application/json; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
};

const server = http.createServer((request, response) => {
  const urlPath = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
  const relative = urlPath.replace(/^\/+/, '');
  const candidates = [];
  if (relative === '') {
    candidates.push('index.html');
  } else {
    candidates.push(relative);
    if (!path.extname(relative)) {
      candidates.push(path.join(relative, 'index.html'), `${relative}.html`);
    }
  }
  let file = null;
  for (const candidate of candidates) {
    const resolved = path.join(distDir, candidate);
    if (resolved.startsWith(distDir) && fs.existsSync(resolved) && fs.statSync(resolved).isFile()) {
      file = resolved;
      break;
    }
  }
  if (file) {
    console.log(`200 ${urlPath} -> ${path.relative(distDir, file)}`);
    response.writeHead(200, { 'Content-Type': MIME[path.extname(file)] ?? 'application/octet-stream' });
    fs.createReadStream(file).pipe(response);
    return;
  }
  const notFound = path.join(distDir, '404.html');
  console.log(`404 ${urlPath} -> ${fs.existsSync(notFound) ? '404.html' : '(no 404.html)'}`);
  response.writeHead(404, { 'Content-Type': MIME['.html'] });
  response.end(fs.existsSync(notFound) ? fs.readFileSync(notFound) : 'Not found');
});

server.listen(port, '127.0.0.1', () => {
  console.log(`dist/ on http://localhost:${port} (static, no SPA fallback — 404s are real)`);
});
