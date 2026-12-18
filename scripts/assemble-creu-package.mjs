/* Assembles the publishable npm package folder dist-creu/ after the Vite lib
   build and the tsc declaration emit. Run via `npm run build:package`:
     1. vite build --config vite.lib.config.ts   -> dist-creu/dist/index.js + CSS
     2. tsc -p tsconfig.lib.json                 -> dist-creu/dist d.ts files
     3. this script                              -> manifest, README, LICENSE, NOTICE */

import { cpSync, existsSync, readFileSync, readdirSync, renameSync, statSync, unlinkSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const repoRoot = join(fileURLToPath(import.meta.url), '..', '..');
const pkgDir = join(repoRoot, 'dist-creu');
const distDir = join(pkgDir, 'dist');

if (!existsSync(join(distDir, 'index.js'))) {
  console.error('dist-creu/dist/index.js not found — run the lib build first.');
  process.exit(1);
}

// The single collected stylesheet moves from dist/ to the package root as creu.css.
let cssMoved = false;
for (const entry of readdirSync(distDir)) {
  const full = join(distDir, entry);
  if (statSync(full).isFile() && entry.endsWith('.css')) {
    if (cssMoved) {
      console.error(`Unexpected extra stylesheet in dist/: ${entry}`);
      process.exit(1);
    }
    const target = join(pkgDir, 'creu.css');
    if (existsSync(target)) unlinkSync(target);
    renameSync(full, target);
    cssMoved = true;
  }
}
if (!cssMoved) {
  console.error('No stylesheet found in dist/ — the lib build emitted no CSS.');
  process.exit(1);
}

// tsc keeps side-effect imports in declaration files, so every emitted .d.ts
// still references its component stylesheet. The stylesheet ships once as
// creu.css; the dangling relative imports would break consumer type-checking.
// While in there, relative import specifiers gain a .js extension, so the
// declarations resolve under node16 as well as bundler module resolution.
const cssImport = /^import\s+['"][^'"]+\.css['"]\s*;?\s*$/;
const relativeFrom = /(from\s+['"])(\.[^'"]*)(['"])/g;
const stripAndRewrite = (source) => {
  let strippedCount = 0;
  const lines = [];
  for (const line of source.split('\n')) {
    if (cssImport.test(line.trim())) {
      strippedCount++;
      continue;
    }
    lines.push(line.replace(relativeFrom, (all, pre, spec, post) =>
      /\.(js|mjs|cjs|css|json)$/.test(spec) ? all : pre + spec + '.js' + post));
  }
  return { text: lines.join('\n'), strippedCount };
};
let stripped = 0;
function transformDeclarations(dir) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) transformDeclarations(full);
    else if (entry.endsWith('.d.ts')) {
      const { text, strippedCount } = stripAndRewrite(readFileSync(full, 'utf8'));
      writeFileSync(full, text);
      stripped += strippedCount;
    }
  }
}
transformDeclarations(distDir);
console.log(`Declarations: stripped ${stripped} CSS import(s), added .js to relative imports.`);

// The package may only ship JS and type declarations in dist/.
const allowed = /\.(js|d\.ts)$/;
const stray = [];
function scan(dir) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) scan(full);
    else if (!allowed.test(entry)) stray.push(full);
  }
}
scan(distDir);
if (stray.length > 0) {
  console.error('Stray files in dist/ (only .js and .d.ts are allowed):');
  for (const file of stray) console.error('  ' + file);
  process.exit(1);
}

cpSync(join(repoRoot, 'src', 'creu', 'README.md'), join(pkgDir, 'README.md'));
cpSync(join(repoRoot, 'LICENSE'), join(pkgDir, 'LICENSE'));
cpSync(join(repoRoot, 'src', 'creu', 'NOTICE'), join(pkgDir, 'NOTICE'));

// Package version mirrors the repo's package.json — one release number for
// the site and the library alike, so they can never drift apart again.
const version = JSON.parse(readFileSync(join(repoRoot, 'package.json'), 'utf8')).version;

const manifest = {
  name: '@crystalplatforms/creu',
  version,
  description:
    'Creumorphism React component library — 126 light-neumorphic components with dark and light themes, plain CSS design tokens and zero runtime dependencies.',
  license: 'GPL-3.0-or-later',
  author: 'MrCrystal2',
  type: 'module',
  main: './dist/index.js',
  types: './dist/index.d.ts',
  exports: {
    '.': {
      types: './dist/index.d.ts',
      import: './dist/index.js',
      default: './dist/index.js',
    },
    './creu.css': './creu.css',
    './package.json': './package.json',
  },
  files: ['dist', 'creu.css', 'NOTICE'],
  sideEffects: ['*.css'],
  repository: {
    type: 'git',
    url: 'git+https://github.com/CrystalPlatforms/creudocs.git',
  },
  homepage: 'https://creu.pages.dev',
  bugs: {
    url: 'https://github.com/CrystalPlatforms/creudocs/issues',
  },
  keywords: ['react', 'component-library', 'design-system', 'neumorphism', 'creumorphism', 'ui'],
  peerDependencies: {
    react: '>=18 <20',
    'react-dom': '>=18 <20',
  },
  publishConfig: {
    access: 'public',
  },
};

writeFileSync(join(pkgDir, 'package.json'), JSON.stringify(manifest, null, 2) + '\n');

console.log('dist-creu/ assembled: manifest, README.md, LICENSE, NOTICE, creu.css, dist/.');
