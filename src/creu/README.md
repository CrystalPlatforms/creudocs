# Creu

> The Creu component library comes from the open-source repository [CrystalPlatforms/creudocs](https://github.com/CrystalPlatforms/creudocs) — the design system that powers [creu.pages.dev](https://creu.pages.dev).

Creu is a React component library of 126 components built on "Creumorphism": light neumorphism on neutral surfaces with a single green accent. It ships plain React components and plain CSS with `--creu-*` design tokens — no runtime dependencies, no CSS-in-JS, no icon package. The dark and light themes switch on a single `data-theme` attribute.

## Requirements

- React 18 or 19 (`react` and `react-dom` are peer dependencies, `>=18 <20`)
- A bundler that handles ES modules and CSS imports (Vite, Next.js, Remix, Astro, …)

## Install

```sh
npm install @crystalplatforms/creu
```

## Setup

Import the stylesheet once, next to your application entry:

```ts
import '@crystalplatforms/creu/creu.css';
```

Then set the theme on `<html>`:

```html
<html data-theme="dark">
```

`dark` is the default; `light` switches to the light theme. If you want a ready-made toggle (light / dark / system, remembered across visits), render the `ThemeSwitcher` component instead of managing the attribute yourself.

Fonts are not bundled. The design is drawn around ABeeZee and IBM Plex Mono; load them in your application (the docs site uses Google Fonts) if you want the intended look. Details in the NOTICE file.

## Usage

```tsx
import { Button } from '@crystalplatforms/creu';

export function SaveButton() {
  return (
    <Button variant="accent" onClick={() => save()}>
      Save changes
    </Button>
  );
}
```

Components take icons as `ReactNode`, so Creu stays independent of any icon set — pass icons from whatever library your project already uses.

## Theming

Colors, shadows, radii, typography and motion are CSS variables prefixed `--creu-*`. Override them on `:root` to adapt Creu to your brand without touching component code. The docs site has a theming guide with the full variable list.

## Documentation

- Docs and live demos: https://creu.pages.dev
- Source and issues: https://github.com/CrystalPlatforms/creudocs

## License

The library is licensed GPL-3.0-or-later — see the LICENSE file. Code examples in the documentation are MIT, so you can copy them into your own project freely. Third-party notices (icon path data, fonts) are in the NOTICE file.
