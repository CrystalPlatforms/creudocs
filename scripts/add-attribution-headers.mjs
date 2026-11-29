/* Adds the GPL attribution header to every library source file under src/creu/.
   Idempotent: files that already carry the header are left untouched.
   Run: node scripts/add-attribution-headers.mjs */

import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const rootDir = join(fileURLToPath(import.meta.url), '..', '..', 'src', 'creu');

const MARKER = 'CrystalPlatforms/creudocs';
const HEADERS = {
  '.ts': `// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs
`,
  '.tsx': `// Creu - part of the open-source project CrystalPlatforms/creudocs.
// License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs
`,
  '.css': `/* Creu - part of the open-source project CrystalPlatforms/creudocs.
   License: GPL-3.0-or-later. https://github.com/CrystalPlatforms/creudocs */
`,
};

function* walk(dir) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) yield* walk(full);
    else yield full;
  }
}

let added = 0;
let skipped = 0;
for (const file of walk(rootDir)) {
  const ext = file.slice(file.lastIndexOf('.'));
  const header = HEADERS[ext];
  if (!header) continue;
  const source = readFileSync(file, 'utf8');
  if (source.slice(0, 400).includes(MARKER)) {
    skipped++;
    continue;
  }
  writeFileSync(file, header + '\n' + source);
  added++;
}
console.log(`Attribution headers: added ${added}, already present ${skipped}.`);
