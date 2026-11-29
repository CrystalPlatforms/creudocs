#!/usr/bin/env node
/*
 * Prerender pipeline for CreuDocs — zero new dependencies.
 *
 * Full pipeline: `npm run build` runs `vite build && node scripts/prerender.mjs`
 * (the JS-only fast build is `npm run build:js`). After the Vite build this
 * script serves dist/ from an in-process node http server and renders every
 * route with one headless Google Chrome for Testing run per route
 * (`--headless=new --dump-dom`). The dumped DOM is already the final DOM, so it
 * is written to disk with no post-processing:
 *
 *   /                     -> dist/index.html   (replaces the Vite shell)
 *   /docs                 -> dist/docs/index.html
 *   /theming              -> dist/theming/index.html
 *   /changelog            -> dist/changelog/index.html
 *   /license              -> dist/license/index.html
 *   /components/<slug>    -> dist/components/<slug>/index.html  (126 routes)
 *   (copy of "/")         -> dist/404.html      (unknown URLs on static hosting)
 *
 * Why there is no public/_redirects rule: every real route ships a real
 * index.html, so a static host needs no SPA rewrite. Cloudflare Pages serves
 * dist/404.html automatically for unmatched paths — which is exactly what the
 * SPA itself renders for unknown paths (the landing). The file public/_redirects
 * documents this decision in comments only; public/_headers carries caching.
 *
 * Chrome is located via the CHROME_PATH env var or the pinned Chrome for
 * Testing path used by the chrome-devtools MCP config on this machine.
 */
import { spawn, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distDir = path.join(root, 'dist');
const catalogFile = path.join(root, 'src', 'data', 'catalog.ts');
const PINNED_CHROME = '/Applications/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing';
const VIRTUAL_TIME_BUDGET_MS = 5000;
const CHROME_TIMEOUT_MS = 60000;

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

const slugify = (label) =>
  label
    .replaceAll('/', ' ')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

// The catalog is the single source of truth for component routes; this regex
// walk keeps the prerender in sync with src/data/catalog.ts without a TS runner.
function readCatalog() {
  const source = fs.readFileSync(catalogFile, 'utf8');
  const entries = [];
  const seen = new Set();
  for (const block of source.matchAll(/components:\s*\[([^\]]*)\]/g)) {
    for (const labelMatch of block[1].matchAll(/['"]([^'"]+)['"]/g)) {
      const label = labelMatch[1];
      const slug = slugify(label);
      if (seen.has(slug)) continue;
      seen.add(slug);
      entries.push({ slug, label });
    }
  }
  if (entries.length < 50) {
    throw new Error(`Catalog parse found only ${entries.length} components — catalog.ts format changed?`);
  }
  return entries;
}

function findChrome() {
  const candidates = [
    process.env.CHROME_PATH,
    PINNED_CHROME,
  ].filter(Boolean);
  for (const candidate of candidates) {
    const probe = spawnSync(candidate, ['--version'], { encoding: 'utf8', timeout: 15000 });
    if (probe.status === 0) {
      return { bin: candidate, version: probe.stdout.trim() };
    }
  }
  // No local Chrome (e.g. a CI machine like Cloudflare Pages): download the
  // small headless shell instead. Cached per machine, one download total.
  console.log('Local Chrome not found — downloading chrome-headless-shell…');
  const cacheDir = path.join(process.cwd(), 'node_modules', '.cache', 'chrome-headless-shell');
  const install = spawnSync(
    'npx',
    ['-y', '@puppeteer/browsers', 'install', 'chrome-headless-shell@stable', '--path', cacheDir],
    { encoding: 'utf8', timeout: 300000, stdio: ['ignore', 'pipe', 'inherit'] },
  );
  if (install.status !== 0) {
    throw new Error(
      'chrome-headless-shell download failed. Install Google Chrome for Testing locally '
      + `or point CHROME_PATH at a binary:\n  CHROME_PATH="${PINNED_CHROME}" npm run prerender`,
    );
  }
  const match = install.stdout.match(/chrome-headless-shell@[\d.]+ ([^\s]+)/);
  const bin = match
    ? match[1]
    : findFileSync(cacheDir, 'chrome-headless-shell');
  const probe = spawnSync(bin, ['--version'], { encoding: 'utf8', timeout: 15000 });
  if (!bin || probe.status !== 0) {
    throw new Error('chrome-headless-shell downloaded, but the binary did not respond to --version.');
  }
  return { bin, version: probe.stdout.trim() };
}

/** Recursive filename search (no glob dependency) — first hit wins. */
function findFileSync(rootDir, filename) {
  const stack = [rootDir];
  while (stack.length > 0) {
    const dir = stack.pop();
    let names;
    try {
      names = fs.readdirSync(dir, { withFileTypes: true });
    } catch {
      continue;
    }
    for (const entry of names) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        stack.push(full);
      } else if (entry.name === filename) {
        try {
          fs.accessSync(full, fs.constants.X_OK);
          return full;
        } catch {
          return full;
        }
      }
    }
  }
  return null;
}

// Static server over dist/. During prerender, paths without a file yet fall
// back to the Vite shell (index.html) — that is the point: Chrome boots the
// SPA and the URL decides which route renders.
function startServer() {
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
    if (!file) {
      file = path.join(distDir, 'index.html'); // SPA fallback for the prerender run
    }
    response.writeHead(200, { 'Content-Type': MIME[path.extname(file)] ?? 'application/octet-stream' });
    fs.createReadStream(file).pipe(response);
  });
  return new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', () => resolve(server));
  });
}

function dumpDom(chromeBin, profileDir, url) {
  // Async spawn on purpose: spawnSync would freeze the event loop and with it
  // the in-process dist/ server, deadlocking every dump at the 60s timeout.
  const args = [
    '--headless=new',
    '--disable-gpu',
    '--mute-audio',
    '--no-first-run',
    '--no-default-browser-check',
    // Without this the landing shader's rAF loop burns the whole virtual-time
    // budget in software WebGL (~60s per dump); motion state is CSS-driven, so
    // the serialized DOM is identical.
    '--force-prefers-reduced-motion',
    `--user-data-dir=${profileDir}`,
    `--virtual-time-budget=${VIRTUAL_TIME_BUDGET_MS}`,
    '--dump-dom',
    url,
  ];
  return new Promise((resolve) => {
    const child = spawn(chromeBin, args, { stdio: ['ignore', 'pipe', 'ignore'] });
    let html = '';
    child.stdout.on('data', (chunk) => { html += chunk; });
    const timer = setTimeout(() => child.kill('SIGKILL'), CHROME_TIMEOUT_MS);
    child.on('error', () => {
      clearTimeout(timer);
      resolve({ html: '', ok: false });
    });
    child.on('close', (code) => {
      clearTimeout(timer);
      resolve({ html, ok: code === 0 && html.includes('<html') });
    });
  });
}

// A dump only counts when the route really rendered: the landing needs its
// hero, the docs shell the intro logo, a component page its <h1> + label
// (the Suspense fallback renders neither).
function looksRendered(route, html, label) {
  if (!html || html.length < 2000) return false;
  if (route === '/') return html.includes('landing-hero__title') && html.includes('Creumorphism Design System');
  if (route === '/docs') return html.includes('introduction-logo');
  return html.includes('<h1') && html.includes(label);
}

async function main() {
  const t0 = Date.now();
  const shellIndex = path.join(distDir, 'index.html');
  if (!fs.existsSync(shellIndex)) {
    throw new Error(`dist/index.html not found — run the site build first (npm run build).`);
  }

  const components = readCatalog();
  const SITE = 'https://creu.pages.dev';
  const routes = [
    { path: '/', out: ['index.html', '404.html'], marker: null, title: 'Creu — Creumorphism Design System' },
    { path: '/docs', out: ['docs/index.html'], marker: null, title: 'Introduction — Creu Docs' },
    // Guide pages — marker is their <h1> text (the docs shell itself has no h1).
    { path: '/theming', out: ['theming/index.html'], marker: 'Theming', title: 'Theming — Creu Docs' },
    { path: '/changelog', out: ['changelog/index.html'], marker: 'Changelog', title: 'Changelog — Creu Docs' },
    { path: '/license', out: ['license/index.html'], marker: 'License', title: 'License — Creu Docs' },
    ...components.map(({ slug, label }) => ({
      path: `/components/${slug}`,
      out: [path.join('components', slug, 'index.html')],
      marker: label,
      title: `${label} — Creu Docs`,
    })),
  ];

  const { bin: chromeBin, version } = findChrome();
  console.log(`Chrome: ${chromeBin}${version ? ` (${version})` : ''}`);
  console.log(`Routes: ${routes.length} (landing, /docs + 3 guide pages, ${components.length} components)`);

  const server = await startServer();
  const port = server.address().port;
  const origin = `http://localhost:${port}`;
  const profileDir = fs.mkdtempSync(path.join(os.tmpdir(), 'creudocs-prerender-'));

  const rendered = new Map();
  const failed = [];
  try {
    for (const route of routes) {
      let html = null;
      for (let attempt = 1; attempt <= 2 && !html; attempt += 1) {
        const dump = await dumpDom(chromeBin, profileDir, `${origin}${route.path}`);
        if (looksRendered(route.path, dump.html, route.marker)) {
          html = dump.html;
        } else if (attempt < 2) {
          console.warn(`  retry ${route.path} (dump did not render)`);
        }
      }
      if (html) {
        // The one bit of post-processing that is needed: Vite's runtime preload
        // helper injects <link rel="modulepreload"> with ABSOLUTE hrefs resolved
        // against the temporary prerender origin — and on a rerun the server
        // hands Chrome the previous run's prerendered HTML, which carries that
        // run's absolute links too. Normalize every localhost origin away so
        // the pages reference assets relatively.
        html = html.replace(/http:\/\/localhost:\d+/g, '');
        // Per-route embed tags: every route gets its own og/twitter title,
        // og:url and canonical (Cloudflare serves directory routes with a
        // trailing slash, so the canonical carries it).
        const pageTitle = String(route.title || 'Creu — Creumorphism Design System')
          .replace(/&/g, '&amp;').replace(/"/g, '&quot;');
        const routeUrl = SITE + (route.path === '/' ? '/' : route.path + '/');
        html = html.replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${pageTitle}$2`);
        html = html.replace(/(<meta name="twitter:title" content=")[^"]*(")/, `$1${pageTitle}$2`);
        html = html.replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${routeUrl}$2`);
        html = html.replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${routeUrl}$2`);
        rendered.set(route.path, html);
        process.stdout.write(`  ok ${route.path}\n`);
      } else {
        failed.push(route.path);
        console.error(`  FAILED ${route.path}`);
      }
    }
  } finally {
    server.close();
    fs.rmSync(profileDir, { recursive: true, force: true });
  }

  if (failed.length > 0) {
    throw new Error(`${failed.length} route(s) failed to render: ${failed.join(', ')}`);
  }

  for (const route of routes) {
    const html = rendered.get(route.path);
    for (const out of route.out) {
      const target = path.join(distDir, out);
      fs.mkdirSync(path.dirname(target), { recursive: true });
      fs.writeFileSync(target, `${html}\n`);
    }
  }

  const elapsed = ((Date.now() - t0) / 1000).toFixed(1);
  console.log(`\nPrerendered ${rendered.size} routes in ${elapsed}s:`);
  let total = 0;
  const groups = [
    ['/', 'index.html + 404.html'],
    ['/docs', 'docs/index.html'],
    ['/theming', 'theming/index.html'],
    ['/changelog', 'changelog/index.html'],
    ['/license', 'license/index.html'],
  ];
  for (const [routePath, label] of groups) {
    const size = Buffer.byteLength(rendered.get(routePath), 'utf8');
    total += size * (routePath === '/' ? 2 : 1);
    console.log(`  ${routePath.padEnd(24)} -> ${label}  ${(size / 1024).toFixed(1)} kB${routePath === '/' ? ' (x2)' : ''}`);
  }
  const componentSizes = components.map(({ slug }) =>
    Buffer.byteLength(rendered.get(`/components/${slug}`), 'utf8'));
  const componentBytes = componentSizes.reduce((sum, size) => sum + size, 0);
  total += componentBytes;
  console.log(`  ${'/components/<slug>'.padEnd(24)} -> ${components.length} files  avg ${(componentBytes / components.length / 1024).toFixed(1)} kB, total ${(componentBytes / 1024).toFixed(0)} kB`);
  console.log(`  total prerendered HTML: ${(total / 1024).toFixed(0)} kB`);
}

main().catch((error) => {
  console.error(`prerender failed: ${error.message}`);
  process.exitCode = 1;
});
