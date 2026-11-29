# Changelog

All notable changes to the Creu component library and the documentation site.
The package is [@crystalplatforms/creu](https://www.npmjs.com/package/@crystalplatforms/creu).

## 1.0.2 — 2026-11-29

### Changed

- CommandMenu: enter and exit animations (disabled under `prefers-reduced-motion`),
  focus returns to the trigger on close, panel widened to 640 px.
- SplitButton: dropdown menu aligned 1:1 with DropdownMenu — full-width items,
  correct line height (no clipped letter descenders), pressed state, optional
  dividers via a new `divider` option.

## 1.0.1 — 2026-11-29

### Added

- Initial public release: 126 components in `@crystalplatforms/creu` with plain CSS
  tokens, dark and light themes, React 18/19 support and zero runtime dependencies.
- Documentation site at creu.pages.dev: live demos and a copyable code example for
  every component, a command-menu search (⌘K / Ctrl+K), guide pages (Introduction,
  Theming, Changelog, License) and a landing page.
- Self-hosted fonts (ABeeZee, IBM Plex Mono, Source Serif 4), prerendered HTML for
  every route, third-party notices ([NOTICE](src/creu/NOTICE)) and the full
  GPL-3.0 license text ([LICENSE](LICENSE)).
