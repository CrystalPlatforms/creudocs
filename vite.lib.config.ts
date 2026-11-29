// Library build for the Creu component package (@crystalplatforms/creu).
// Builds ONLY src/creu, externalizes react/react-dom, emits ESM and one CSS file.
// The site build (vite.config.js) is untouched.

import { relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const libRoot = fileURLToPath(new URL('./src/creu', import.meta.url));

export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'dist-creu/dist',
    emptyOutDir: true,
    // The site's public/ assets (logo, favicon) must not leak into the package.
    copyPublicDir: false,
    // Bundle is minified by consumer pipelines anyway; keep it readable.
    minify: false,
    sourcemap: false,
    cssCodeSplit: false,
    lib: {
      entry: 'src/creu/index.ts',
      formats: ['es'],
      fileName: 'index',
      cssFileName: 'creu',
    },
    rollupOptions: {
      external: (id) => /^react(-dom)?(\/|$)/.test(id),
      output: {
        // One file per source module. A single bundled chunk would keep every
        // component alive (its forwardRef/memo/createContext initializers are
        // indistinguishable from side effects), so unused components could
        // never be tree-shaken by consumer bundlers.
        preserveModules: true,
        preserveModulesRoot: 'src/creu',
        // Rolldown would name preserved chunks index4.js, index85.js, ...;
        // mirror the source tree so .js and .d.ts sit side by side.
        entryFileNames: (chunk) => {
          if (!chunk.facadeModuleId) return '[name].js';
          return relative(libRoot, chunk.facadeModuleId).replace(/\.tsx?$/, '.js');
        },
      },
    },
  },
});
