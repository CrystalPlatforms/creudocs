# Creu

> The Creu component library and this repository come from the open-source project
> [CrystalPlatforms/creudocs](https://github.com/CrystalPlatforms/creudocs) — the home of
> **Creumorphism**, the design system behind [creu.pages.dev](https://creu.pages.dev).

![npm](https://img.shields.io/npm/v/@crystalplatforms/creu)
![License](https://img.shields.io/npm/l/@crystalplatforms/creu)

**Creu** is a React component library of 126 components built on Creumorphism: light
neumorphism on neutral surfaces, a single green accent, and plain CSS design tokens.
No runtime dependencies, no CSS-in-JS, no icon package. Dark and light themes switch
on a single `data-theme` attribute.

## Documentation

Every component has a live demo and a copyable code example:

**https://creu.pages.dev**

## Install

```sh
npm install @crystalplatforms/creu
```

React 18 or 19, any ESM bundler. Import the stylesheet once next to your app entry:

```ts
import '@crystalplatforms/creu/creu.css';
```

Set the theme on `<html>`:

```html
<html data-theme="dark">
```

Use a component:

```tsx
import { Button } from '@crystalplatforms/creu';

<Button variant="accent">Save changes</Button>
```

## Theming

Themes live in CSS variables (`--creu-*`). The dark theme is the default; light
activates via `<html data-theme="light">`. Override any token on `:root` to re-skin
the whole system. The full guide with token tables is on the docs site under
[Theming](https://creu.pages.dev/theming).

## Repository layout

| Path | What it is |
|---|---|
| `src/creu/` | The library: components, `tokens.css`, per-component CSS |
| `src/demo-pages/` | Live demos for the docs (one page per component) |
| `src/docs-pages/` | Guide pages: Introduction, Theming, Changelog, License |
| `src/landing/` | The landing page (lazy-loaded WebGL shader) |
| `scripts/` | Build tooling: prerender, static server, package assembly |

## Development

```sh
npm install
npm run dev           # Vite dev server
npm run build         # production build + prerender of every route
npm run build:js      # fast build without prerender
npm run serve:dist    # serve the static result (real 404s, no SPA fallback)
npm run build:package # assemble the publishable npm package into dist-creu/
npm run typecheck     # tsc --noEmit
```

The prerender uses headless Chrome for Testing (override the binary with `CHROME_PATH`).

## License

- The library and this repository: **GPL-3.0-or-later** (see [LICENSE](LICENSE)).
- Code examples shown on the docs site: **MIT**, so you can copy them freely.
- Third-party: [Tabler Icons](https://github.com/tabler/tabler-icons) (MIT, © Paweł Kuna)
  for parts of the icon path data, and the ABeeZee, IBM Plex Mono and Source Serif 4
  fonts (SIL OFL 1.1). Details in [src/creu/NOTICE](src/creu/NOTICE).

## Feedback

Bugs and ideas: [Issues](https://github.com/CrystalPlatforms/creudocs/issues),
[Discussions](https://github.com/CrystalPlatforms/creudocs/discussions), or email
crystalstudio200@gmail.com. External pull requests are not accepted at this time.
