# DESIGN.md — the Creumorphism language

Creumorphism is a light neumorphic design language on neutral surfaces with a single
green accent. This document describes the rules; the implementation is
`src/creu/tokens.css`, where every value lives as a `--creu-*` CSS variable.

## Surfaces and depth

- Neutral surfaces only: `--creu-bg`, `--creu-surface`, `--creu-surface-raised`,
  `--creu-surface-inset`. No tinted panels.
- Depth is soft and rare. Resting components carry no shadow; inset shadows
  (`--creu-inset*`) mark wells and pressed states, like a key sitting lower than
  the plate around it.

## Component states

Every control follows the same state pattern (Button came first, the rest copy it):

1. **Rest** — flat, no shadow.
2. **Hover** — a border appears (`--creu-border-strong`); nothing lifts.
3. **Press** — the element presses INTO the surface (`--creu-inset-soft`).

## Accent

One green accent carries the whole system: `#167c51` on the dark theme and
`#2bc585` on light (`--creu-accent`). Semantic colors (success, warning,
destructive) exist but stay quiet — the accent is the only expressive color.

## Themes

Dark is the default; light activates via `<html data-theme="light">`. Every visual
decision is a token, so a third theme is a matter of overriding variables on
`:root`. The docs [Theming](https://creu.pages.dev/theming) page shows the token
tables with dark and light values side by side.

## Typography

- Sans: **ABeeZee** (UI and headings, weight 400 only — headings are not bolded).
- Mono: **IBM Plex Mono** 400/500 (code, labels, numbers).
- Serif: **Source Serif 4** 400 (long-form accents).
- All three are self-hosted as woff2 with `font-display: swap`.

## Shape and motion

- Radii: a small scale `--creu-radius-sm` / `-md` / `-lg` (16 px at `lg`) plus a
  pill radius for pills and switches.
- Motion: 160 ms base duration with a standard ease (`--creu-duration`,
  `--creu-ease`). Entrances and exits always pair with a
  `prefers-reduced-motion: reduce` fallback that turns them off.

## Icons and images

Icons are never bundled: components accept them as `ReactNode` props, so every app
brings its own set. The docs examples use
[Tabler Icons](https://github.com/tabler/tabler-icons) (MIT).
